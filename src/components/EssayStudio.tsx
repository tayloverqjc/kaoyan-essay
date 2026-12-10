import React from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
  Scissors,
} from 'lucide-react';
import { CourseDataset, EssayItem, MasteryLevel, MemoryMode, UserState } from '../types';
import {
  DictationResult,
  addChunkMarkers,
  alignParagraphSentences,
  extractEssayTrapWords,
  gradeDictation,
  parseBoldSegments,
  stripBold,
  toFirstLetterMask,
  tokenizeText,
} from '../utils/textParser';
import { PromptVisual } from './PromptVisual';
import { PrintWorksheet } from './PrintWorksheet';
import {
  DEFAULT_TEMPLATE_SELECTION,
  TemplateSelectionState,
  resolveTemplateView,
} from '../utils/templateResolver';

interface EssayStudioProps {
  dataset: CourseDataset;
  state: UserState;
  selectedEssayId: string;
  memoryMode: MemoryMode;
  onSelectEssay: (id: string) => void;
  onChangeMode: (mode: MemoryMode) => void;
  onRateMastery: (essayId: string, level: MasteryLevel) => void;
  onToggleStep: (essayId: string, step: number) => void;
  onRecordScore: (essayId: string, score: number) => void;
  onToggleWeak: (id: string, sourceLabel: string, en: string, zh: string) => void;
  onToggleSpelledWord: (word: string) => void;
}

const MODES: { id: MemoryMode; label: string; tip: string }[] = [
  {
    id: 'study',
    label: '精读对照',
    tip: '蓝色高亮为石雷鹏标注的万能功能句。点击任意英文句子即可单独遮盖抽背，再次点击展开核对。',
  },
  {
    id: 'skeleton',
    label: '骨架透视',
    tip: '已弱化话题替换词，只保留可跨题复用的万能功能句骨架（悬停非骨架词可还原，点击任意句子可单独遮盖）。',
  },
  {
    id: 'cloze',
    label: '功能挖空',
    tip: '已把全部加粗功能句挖空。先在脑中回想英文表达，再点击空白处核对答案。',
  },
  {
    id: 'first-letter',
    label: '首字母梯',
    tip: '只保留每个单词首字母与长度提示（蓝色下划线为功能句）。点击任意单词即可偷看 1 次。',
  },
  {
    id: 'recall',
    label: '中译反推',
    tip: '只看中文译文与段落逻辑，直接手打英文默写并逐词校对，消灭考场隐形拼写错误。',
  },
];

export const EssayStudio: React.FC<EssayStudioProps> = ({
  dataset,
  state,
  selectedEssayId,
  memoryMode,
  onSelectEssay,
  onChangeMode,
  onRateMastery,
  onToggleStep,
  onRecordScore,
  onToggleWeak,
  onToggleSpelledWord,
}) => {
  const [filter, setFilter] = React.useState<'all' | 'template' | 'small' | 'big' | 'new'>('all');
  const [search, setSearch] = React.useState('');
  const [showPrompt, setShowPrompt] = React.useState(true);
  const [showScaffold, setShowScaffold] = React.useState(true);
  const [showZh, setShowZh] = React.useState(true);

  // Cognitive reading aids (Option A upgrades)
  const [showChunks, setShowChunks] = React.useState(false);
  const [showTraps, setShowTraps] = React.useState(false);
  const [maskVocabZh, setMaskVocabZh] = React.useState(false);
  const [peekedVocab, setPeekedVocab] = React.useState<Record<number, boolean>>({});
  const [maskedSentences, setMaskedSentences] = React.useState<Record<string, boolean>>({});
  const [showPrintModal, setShowPrintModal] = React.useState(false);

  // Interactive cloze & first-letter reveal states (reset on essay switch)
  const [revealedCloze, setRevealedCloze] = React.useState<Record<string, boolean>>({});
  const [peekedWords, setPeekedWords] = React.useState<Record<string, boolean>>({});
  const [revealedRecallParas, setRevealedRecallParas] = React.useState<Record<number, boolean>>({});
  const [dictationDrafts, setDictationDrafts] = React.useState<Record<number, string>>({});
  const [dictationResults, setDictationResults] = React.useState<Record<number, DictationResult>>({});
  const [tplSel, setTplSel] = React.useState<TemplateSelectionState>(DEFAULT_TEMPLATE_SELECTION);

  const essay: EssayItem = React.useMemo(
    () => dataset.essays.find((e) => e.id === selectedEssayId) || dataset.essays[0],
    [dataset.essays, selectedEssayId]
  );

  const resolvedView = React.useMemo(() => resolveTemplateView(essay, tplSel), [essay, tplSel]);
  const effectiveEssayBody = resolvedView.essayBody;
  const effectivePromptMaterial = resolvedView.promptMaterial;
  const effectiveOutline = resolvedView.outline;
  const effectiveDirections = essay.directions;
  const effectiveEssayForPrint: EssayItem = React.useMemo(
    () =>
      resolvedView.summaryLabel
        ? {
            ...essay,
            title: `${essay.title} · ${resolvedView.summaryLabel}`,
            outline: effectiveOutline,
            essay: effectiveEssayBody,
          }
        : essay,
    [essay, resolvedView.summaryLabel, effectiveOutline, effectiveEssayBody]
  );

  const resetParagraphStates = React.useCallback((paraIndices: number[]) => {
    const idxSet = new Set(paraIndices);
    const filterPrefixMap = (prev: Record<string, boolean>, getPi: (k: string) => number) => {
      const next: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!idxSet.has(getPi(k))) next[k] = v;
      }
      return next;
    };
    setRevealedCloze((prev) => filterPrefixMap(prev, (k) => Number(k.split('-')[0])));
    setPeekedWords((prev) => filterPrefixMap(prev, (k) => Number(k.split('-')[0])));
    setMaskedSentences((prev) => filterPrefixMap(prev, (k) => Number(k.split('-')[1])));
    setRevealedRecallParas((prev) => {
      const next = { ...prev };
      paraIndices.forEach((pi) => delete next[pi]);
      return next;
    });
    setDictationDrafts((prev) => {
      const next = { ...prev };
      paraIndices.forEach((pi) => delete next[pi]);
      return next;
    });
    setDictationResults((prev) => {
      const next = { ...prev };
      paraIndices.forEach((pi) => delete next[pi]);
      return next;
    });
  }, []);

  React.useEffect(() => {
    setTplSel(DEFAULT_TEMPLATE_SELECTION);
    setRevealedCloze({});
    setPeekedWords({});
    setRevealedRecallParas({});
    setDictationDrafts({});
    setDictationResults({});
    setMaskedSentences({});
    setPeekedVocab({});
  }, [essay.id]);

  const filteredEssays = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return dataset.essays.filter((item) => {
      if (filter === 'template' && item.category !== 'template') return false;
      if (filter === 'small' && item.category !== 'small') return false;
      if (filter === 'big' && item.category !== 'big') return false;
      if (filter === 'new' && !item.isNewSyllabus) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtype.toLowerCase().includes(q) ||
        item.functions.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [dataset.essays, filter, search]);

  const vocabWordSet = React.useMemo(() => {
    const set = new Set<string>();
    for (const v of essay.vocab) {
      const words = v.term.toLowerCase().match(/[a-z]+/g) || [];
      words.forEach((w) => set.add(w));
    }
    return set;
  }, [essay.vocab]);

  const trapWords = React.useMemo(
    () => extractEssayTrapWords(effectiveEssayBody.paragraphs, essay.vocab),
    [effectiveEssayBody.paragraphs, essay.vocab]
  );

  const progress = state.essayProgress[essay.id] || {
    level: 'unseen',
    reviewCount: 0,
    completedSteps: [],
  };

  const handleCheckDictation = (paraIdx: number, targetEn: string) => {
    const draft = dictationDrafts[paraIdx] || '';
    if (!draft.trim()) return;
    const result = gradeDictation(draft, targetEn);
    setDictationResults((prev) => ({ ...prev, [paraIdx]: result }));
    onRecordScore(essay.id, result.functionalAccuracy);
  };

  const resetCurrentMasking = () => {
    if (memoryMode === 'cloze') {
      setRevealedCloze({});
    } else if (memoryMode === 'first-letter') {
      setPeekedWords({});
    } else if (memoryMode === 'recall') {
      setRevealedRecallParas({});
    } else {
      setMaskedSentences({});
    }
  };

  const toggleMaskWholeParagraph = (pi: number, sentCount: number) => {
    const keys = Array.from({ length: sentCount }, (_, si) => `sent-${pi}-${si}`);
    const allMasked = keys.every((k) => maskedSentences[k]);
    setMaskedSentences((prev) => {
      const next = { ...prev };
      keys.forEach((k) => {
        next[k] = !allMasked;
      });
      return next;
    });
  };

  const currentIndex = dataset.essays.findIndex((e) => e.id === essay.id);
  const nextEssay = dataset.essays[(currentIndex + 1) % dataset.essays.length];
  const activeModeObj = MODES.find((m) => m.id === memoryMode) || MODES[0];

  const isTemplate = essay.category === 'template';
  const isSmallType =
    essay.category === 'small' || essay.id === 'tpl-small' || essay.id.startsWith('tpl-small-');

  const categoryText =
    essay.category === 'template'
      ? `独属唯一模板 ${String(essay.number).padStart(2, '0')}`
      : essay.category === 'small'
      ? `小作文 ${String(essay.number).padStart(2, '0')}`
      : essay.category === 'big'
      ? `大作文 ${String(essay.number).padStart(2, '0')}`
      : '2027 新大纲样题';

  const renderInnerFragment = (rawText: string, keyPrefix: string) => {
    const parts = rawText.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*|\/|[^A-Za-z0-9/]+/g) || [];
    return parts.map((part, idx) => {
      if (showChunks && part === '/') {
        return (
          <span key={`${keyPrefix}-${idx}`} className="chunk-slash" aria-hidden="true">
            /
          </span>
        );
      }
      const isWord = /[A-Za-z]/.test(part);
      const isTrapHighlighted =
        showTraps &&
        isWord &&
        !state.spelledWords[part.toLowerCase()] &&
        trapWords.some((tw) => tw.word === part.toLowerCase());

      if (isTrapHighlighted) {
        return (
          <span key={`${keyPrefix}-${idx}`} className="trap-word-mark">
            {part}
          </span>
        );
      }
      return <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>;
    });
  };

  const renderStyledTokens = (textWithBold: string) => {
    const formatted = showChunks ? addChunkMarkers(textWithBold) : textWithBold;
    const segs = parseBoldSegments(formatted);

    return segs.map((seg, si) =>
      seg.isFunctional ? (
        <strong key={si} className="func-highlight">
          {renderInnerFragment(seg.text, `f-${si}`)}
        </strong>
      ) : (
        <span key={si} className="prose-filler">
          {renderInnerFragment(seg.text, `p-${si}`)}
        </span>
      )
    );
  };

  const renderParagraphInteractive = (en: string, zh: string, pi: number) => {
    if (memoryMode === 'study' || memoryMode === 'skeleton') {
      const aligned = alignParagraphSentences(en, zh);
      return (
        <p className={`essay-prose ${memoryMode === 'skeleton' ? 'mode-skeleton' : ''}`}>
          {aligned.map((sent, si) => {
            const sentKey = `sent-${pi}-${si}`;
            const isMasked = Boolean(maskedSentences[sentKey]);

            if (isMasked) {
              return (
                <React.Fragment key={sentKey}>
                  <button
                    type="button"
                    className="sent-masked-pill"
                    onClick={() =>
                      setMaskedSentences((prev) => ({ ...prev, [sentKey]: false }))
                    }
                    title="点击展开核对原句"
                  >
                    <Eye size={14} style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{sent.zh}</span>
                  </button>{' '}
                </React.Fragment>
              );
            }

            return (
              <React.Fragment key={sentKey}>
                <span
                  className="sent-span"
                  onClick={() =>
                    setMaskedSentences((prev) => ({ ...prev, [sentKey]: true }))
                  }
                  title="点击单独遮盖本句进行脱稿回忆"
                  style={{ cursor: 'pointer' }}
                >
                  {renderStyledTokens(sent.en)}
                </span>{' '}
              </React.Fragment>
            );
          })}
        </p>
      );
    }

    if (memoryMode === 'cloze') {
      const segs = parseBoldSegments(en);
      return (
        <p className="essay-prose">
          {segs.map((seg, si) => {
            if (!seg.isFunctional) {
              return <React.Fragment key={si}>{seg.text}</React.Fragment>;
            }
            const key = `${pi}-${si}`;
            const isRevealed = Boolean(revealedCloze[key]);
            const wordCount = seg.text.trim().split(/\s+/).filter(Boolean).length;
            const firstLetter = seg.text.trim().slice(0, 1);
            return (
              <button
                key={si}
                type="button"
                className={`cloze-blank ${isRevealed ? 'revealed' : ''}`}
                onClick={() =>
                  setRevealedCloze((prev) => ({ ...prev, [key]: !prev[key] }))
                }
                title={isRevealed ? '点击重新遮盖' : '点击揭示功能句'}
              >
                {isRevealed ? seg.text : `${firstLetter}…（${wordCount}词）`}
              </button>
            );
          })}
        </p>
      );
    }

    if (memoryMode === 'first-letter') {
      const tokens = tokenizeText(en);
      return (
        <p className="essay-prose">
          {tokens.map((tok) => {
            if (!tok.isWord) return <React.Fragment key={tok.index}>{tok.raw}</React.Fragment>;
            const key = `${pi}-${tok.index}`;
            const isPeeked = Boolean(peekedWords[key]);
            return (
              <button
                key={tok.index}
                type="button"
                className={`fl-word ${tok.isFunctional ? 'is-func' : ''} ${isPeeked ? 'peeked' : ''}`}
                onClick={() =>
                  setPeekedWords((prev) => ({ ...prev, [key]: !prev[key] }))
                }
              >
                {isPeeked ? tok.raw : toFirstLetterMask(tok.raw)}
              </button>
            );
          })}
        </p>
      );
    }

    // memoryMode === 'recall' (Blind Recall & Word-Level Dictation Grading)
    const isRevealed = Boolean(revealedRecallParas[pi]);
    const result = dictationResults[pi];
    const draft = dictationDrafts[pi] || '';

    return (
      <div className="recall-box">
        <p className="recall-zh-cue">{zh}</p>
        <textarea
          className="dictation-textarea"
          placeholder="看着上面的中文大意，尝试盲打本段英文（重点拼准加粗功能句）..."
          value={draft}
          onChange={(e) =>
            setDictationDrafts((prev) => ({ ...prev, [pi]: e.target.value }))
          }
          spellCheck={false}
        />
        <div className="recall-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => handleCheckDictation(pi, en)}
          >
            批改本段默写
          </button>
          <button
            type="button"
            className="btn-subtle"
            onClick={() =>
              setRevealedRecallParas((prev) => ({ ...prev, [pi]: !prev[pi] }))
            }
          >
            {isRevealed ? <EyeOff size={15} /> : <Eye size={15} />}
            {isRevealed ? '隐藏参考原文' : '对照参考原文'}
          </button>
          {draft && (
            <button
              type="button"
              className="text-link-btn"
              onClick={() => {
                setDictationDrafts((prev) => ({ ...prev, [pi]: '' }));
                setDictationResults((prev) => {
                  const copy = { ...prev };
                  delete copy[pi];
                  return copy;
                });
              }}
            >
              清空重写
            </button>
          )}
        </div>

        {result && (
          <div className="diff-panel">
            <div className="diff-scores tabular-nums">
              <span style={{ color: result.functionalAccuracy >= 85 ? 'var(--ok)' : 'var(--warn)' }}>
                功能句骨架准确率：{result.functionalAccuracy}%
              </span>
              <span style={{ color: 'var(--ink-secondary)' }}>
                全段还原度：{result.accuracy}%（{result.correctCount}/{result.totalExpected} 词）
              </span>
              {result.synonymCount > 0 && (
                <span style={{ color: 'var(--accent)', fontWeight: 500 }}>
                  含 {result.synonymCount} 处等价同义替换（已计满分）
                </span>
              )}
            </div>
            {result.usedContraction && !isSmallType && (
              <p className="mission-meta" style={{ margin: '0 0 8px' }}>
                已自动识别标准缩写（如 I&apos;m = I am）并计满分；考场写大作文议论文时建议尽量展开为完整形式更显正式。
              </p>
            )}
            <div className="diff-tokens">
              {result.tokens.map((tok, ti) => (
                <span
                  key={ti}
                  className={`diff-tok ${tok.status}`}
                  title={
                    tok.status === 'synonym'
                      ? `等价同义替换（满分），原文为：${tok.expected}`
                      : tok.status === 'close'
                      ? `拼写接近，应为：${tok.expected}`
                      : tok.status === 'missing'
                      ? '遗漏词'
                      : tok.status === 'extra'
                      ? '补充词（原文未出现，不扣骨架分）'
                      : '准确'
                  }
                >
                  {tok.status === 'synonym'
                    ? `${tok.word}≈${tok.expected}`
                    : tok.status === 'close'
                    ? `${tok.word}→${tok.expected}`
                    : tok.word}
                </span>
              ))}
            </div>
          </div>
        )}

        {isRevealed && (
          <p className="essay-prose" style={{ marginTop: 14, paddingTop: 14, borderTop: '1px dashed var(--border)' }}>
            {parseBoldSegments(en).map((seg, gi) =>
              seg.isFunctional ? (
                <strong key={gi} className="func-highlight">
                  {seg.text}
                </strong>
              ) : (
                <React.Fragment key={gi}>{seg.text}</React.Fragment>
              )
            )}
          </p>
        )}
      </div>
    );
  };

  const remainingTrapCount = trapWords.filter((t) => !state.spelledWords[t.word]).length;

  return (
    <div className="studio-layout">
      {/* Desktop Sidebar */}
      <aside className="essay-sidebar no-print" aria-label="20篇范文目录">
        <div className="sidebar-top">
          <div className="segmented" style={{ width: '100%' }}>
            {(
              [
                ['all', '全部'],
                ['template', '通用'],
                ['small', '小作'],
                ['big', '大作'],
                ['new', '新纲'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                className={`segmented-item ${filter === val ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center', padding: '6px 4px', fontSize: '0.8125rem' }}
                onClick={() => setFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>
          <input
            type="search"
            className="search-input"
            placeholder="搜索话题、题型或关键词..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sidebar-list">
          {(['template', 'small', 'big', 'appendix'] as const).map((cat) => {
            const list = filteredEssays.filter((e) => e.category === cat);
            if (!list.length) return null;
            const label =
              cat === 'template'
                ? `★ 唯一通用模板（仅 ${list.length} 篇：大+小）`
                : cat === 'small'
                ? '第一章 · 小作文（10 篇）'
                : cat === 'big'
                ? '第二章 · 大作文（10 篇）'
                : '附录 · 2027 新大纲样题';
            return (
              <div key={cat}>
                <div className={`sidebar-group-label ${cat === 'template' ? 'is-template' : ''}`}>
                  {label}
                </div>
                {list.map((item) => {
                  const lvl = state.essayProgress[item.id]?.level || 'unseen';
                  const prefix =
                    item.category === 'template'
                      ? `通${String(item.number).padStart(2, '0')}`
                      : String(item.number).padStart(2, '0');
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`sidebar-item ${item.id === essay.id ? 'active' : ''}`}
                      onClick={() => onSelectEssay(item.id)}
                    >
                      <span className={`status-dot sidebar-item-dot ${lvl}`} />
                      <span className="sidebar-item-text">
                        <span className="sidebar-item-title">
                          {prefix} {item.title}
                        </span>
                        <span className="sidebar-item-sub tabular-nums">
                          {item.subtype} · {item.essay.wordCount || 150} 词
                          {item.isNewSyllabus ? ' · 新大纲' : ''}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Academic Workbench */}
      <div>
        {/* Mobile Essay Switcher */}
        <div className="mobile-essay-select no-print">
          <select
            aria-label="选择背诵范文或通用模板"
            value={essay.id}
            onChange={(e) => onSelectEssay(e.target.value)}
          >
            <optgroup label="★ 考前9天 · 独属通用模板">
              {dataset.essays
                .filter((i) => i.category === 'template')
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    通{String(item.number).padStart(2, '0')} · {item.title}
                  </option>
                ))}
            </optgroup>
            <optgroup label="原书 20 篇与附录样题">
              {dataset.essays
                .filter((i) => i.category !== 'template')
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.category === 'small'
                      ? `小作文 ${String(item.number).padStart(2, '0')}`
                      : item.category === 'big'
                      ? `大作文 ${String(item.number).padStart(2, '0')}`
                      : '附录样题'}{' '}
                    · {item.title}
                  </option>
                ))}
            </optgroup>
          </select>
        </div>

        <article className="study-sheet">
          <header className="study-header">
            <div>
              {isTemplate && (
                <span className="template-badge">考前9天 · 唯一通用默写模板（全题型 1 篇通杀）</span>
              )}
              <h1 className="study-title">{essay.title}</h1>
              <p className="study-meta-line tabular-nums">
                {categoryText} · {essay.subtype} · {effectiveEssayBody.wordCount || 150} 词
                {essay.bookPageStart ? ` · 原书第 ${essay.bookPageStart} 页` : ''}
                {essay.isNewSyllabus ? ' · 2027 考纲重点题型' : ''}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {progress.bestDictationScore !== undefined && (
                <span className="study-meta-line tabular-nums" style={{ margin: 0, color: 'var(--ok)', fontWeight: 600 }}>
                  最高骨架默写 {progress.bestDictationScore}%
                </span>
              )}
              <button
                type="button"
                className="btn-subtle"
                onClick={() => setShowPrintModal(true)}
                title="生成可打印或另存 PDF 的 A4 挖空/全盲默写纸"
              >
                <Printer size={15} />
                A4 默写纸
              </button>
            </div>
          </header>

          {/* 3-Step Method Checklist */}
          <div className="three-step-bar" aria-label="范文背诵三步法打卡">
            {(isTemplate
              ? [
                  { n: 1, text: '第一步：分清固定万能骨架与随题槽位' },
                  { n: 2, text: '第二步：骨架透视与挖空脱稿' },
                  { n: 3, text: '第三步：中译反推95%+默写验收' },
                ]
              : [
                  { n: 1, text: '第一步：审题与生词预习' },
                  { n: 2, text: '第二步：熟读与骨架背诵' },
                  { n: 3, text: '第三步：功能句默写验收' },
                ]
            ).map((step) => {
              const checked = progress.completedSteps.includes(step.n);
              return (
                <button
                  key={step.n}
                  type="button"
                  className={`step-check-btn ${checked ? 'checked' : ''}`}
                  onClick={() => onToggleStep(essay.id, step.n)}
                >
                  <span className="step-check-box">{checked && <Check size={12} strokeWidth={3} />}</span>
                  {step.text}
                </button>
              );
            })}
          </div>

          {/* Prompt & Visuals */}
          <section className="prompt-section">
            <div className="section-toggle-row">
              <h2 className="subsection-heading">审题指令与题干材料</h2>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setShowPrompt((v) => !v)}
              >
                {showPrompt ? '收起题干' : '展开题干'}
                {showPrompt ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            </div>
            {showPrompt && (
              <>
                <p className="directions-text">{effectiveDirections}</p>
                <PromptVisual
                  material={effectivePromptMaterial}
                  essayId={`${essay.id}-${resolvedView.keySuffix}`}
                />
                {essay.topicAnalysis && (
                  <div style={{ marginTop: 16 }}>
                    <h3 style={{ margin: '0 0 6px', fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
                      {isTemplate ? '通用模板使用法则与跨题替换指南' : '石雷鹏题目解读'}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 'var(--text-sm)',
                        color: 'var(--ink-secondary)',
                        whiteSpace: 'pre-line',
                        maxWidth: '68ch',
                      }}
                    >
                      {essay.topicAnalysis}
                    </p>
                  </div>
                )}
              </>
            )}
          </section>

          {/* Cognitive Scaffold: Outline + Vocab Preview */}
          {(effectiveOutline.length > 0 || essay.vocab.length > 0) && (
            <section className="prompt-section">
              <div className="section-toggle-row">
                <h2 className="subsection-heading">快速构思与词汇预习</h2>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => setShowScaffold((v) => !v)}
                >
                  {showScaffold ? '收起预习区' : '展开预习区'}
                  {showScaffold ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
              </div>
              {showScaffold && (
                <div className="scaffold-grid" style={{ padding: '6px 0 0', borderBottom: 'none' }}>
                  {effectiveOutline.length > 0 && (
                    <div>
                      <h3 style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                        段落逻辑块（背诵锚点）
                      </h3>
                      <div className="outline-list">
                        {effectiveOutline.map((sec) => (
                          <div key={sec.section} className="outline-row">
                            <span className="outline-sec">
                              {sec.section}
                              {sec.sentenceHint ? ` (${sec.sentenceHint})` : ''}
                            </span>
                            <span className="outline-steps">{sec.steps.join(' → ')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {essay.vocab.length > 0 && (
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <h3 style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                          词汇预习（扫清生词障碍）
                        </h3>
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={() => {
                            setMaskVocabZh((v) => !v);
                            setPeekedVocab({});
                          }}
                        >
                          {maskVocabZh ? '显示全部释义' : '遮中文自测'}
                        </button>
                      </div>
                      <div className="vocab-preview-grid">
                        {essay.vocab.map((v, vi) => {
                          const hidden = maskVocabZh && !peekedVocab[vi];
                          return (
                            <div
                              key={`${v.term}-${vi}`}
                              className="vocab-preview-item"
                              style={{ cursor: maskVocabZh ? 'pointer' : 'default' }}
                              onClick={() => {
                                if (maskVocabZh) {
                                  setPeekedVocab((p) => ({ ...p, [vi]: !p[vi] }));
                                }
                              }}
                            >
                              <div>
                                <span className="vocab-term">{v.term}</span>
                                {v.pos && <span className="vocab-pos">{v.pos}</span>}
                                <span className={`vocab-meaning ${hidden ? 'vocab-masked' : ''}`}>
                                  {v.meaning}
                                </span>
                              </div>
                              {v.derivatives && v.derivatives.length > 0 && (
                                <div
                                  className={hidden ? 'vocab-masked' : ''}
                                  style={{ fontSize: '0.8125rem', color: 'var(--ink-muted)' }}
                                >
                                  派：{v.derivatives.join('；')}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Sticky 5-Stage Active Recall Toolbar */}
          <div className="memory-toolbar">
            <div className="segmented" role="tablist" aria-label="记忆训练模式">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={memoryMode === m.id}
                  className={`segmented-item ${memoryMode === m.id ? 'active' : ''}`}
                  onClick={() => onChangeMode(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="audio-controls">
              {(memoryMode === 'study' || memoryMode === 'skeleton') && (
                <>
                  <button
                    type="button"
                    className={`btn-subtle ${showChunks ? 'btn-toggle-on' : ''}`}
                    onClick={() => setShowChunks((v) => !v)}
                    title="按从句与功能句边界切出 / 视觉节奏块"
                  >
                    <Scissors size={14} />
                    意群断句
                  </button>
                  <button
                    type="button"
                    className={`btn-subtle ${showTraps ? 'btn-toggle-on' : ''}`}
                    onClick={() => setShowTraps((v) => !v)}
                    title="标出本篇考研写作易拼错长词并显示音节拆解"
                  >
                    <AlertTriangle size={14} />
                    易错拼写（{remainingTrapCount}）
                  </button>
                </>
              )}

              {memoryMode !== 'recall' && (
                <button
                  type="button"
                  className="btn-subtle"
                  onClick={() => setShowZh((v) => !v)}
                >
                  {showZh ? '隐藏译文' : '显示译文'}
                </button>
              )}

              <button
                type="button"
                className="btn-subtle"
                onClick={resetCurrentMasking}
                title="重置本篇所有单句遮盖或挖空状态"
              >
                <RotateCcw size={14} />
                重置遮盖
              </button>
            </div>
          </div>

          {isTemplate && (
            <div className="template-quick-bar no-print">
              <span>
                <strong>默写法则：</strong>蓝色高亮 = 考场原封不动直接默写的闭环骨架（二三段高达 90% 固定词焊死），普通黑字 = 随题填的 4 个短名词槽位。直接在下方段落旁切换开头/格式即可！
              </span>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => onChangeMode('skeleton')}
                >
                  透视万能骨架
                </button>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => onChangeMode('recall')}
                >
                  直接盲打默写
                </button>
              </div>
            </div>
          )}

          <p className="mode-tip">{activeModeObj.tip}</p>

          {/* Spelling-Trap Radar Drawer (shown when 易错拼写 is toggled on) */}
          {showTraps && trapWords.length > 0 && (memoryMode === 'study' || memoryMode === 'skeleton') && (
            <div className="trap-drawer">
              <div className="trap-drawer-head">
                <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--ink)' }}>
                  本篇易错拼写词雷达（按音节记拼写，点击已会拼的词划掉）
                </span>
                <span className="mission-meta tabular-nums" style={{ margin: 0 }}>
                  待攻克 {remainingTrapCount} / {trapWords.length} 词
                </span>
              </div>
              <div className="trap-word-list">
                {trapWords.map((tw) => {
                  const done = Boolean(state.spelledWords[tw.word]);
                  return (
                    <button
                      key={tw.word}
                      type="button"
                      className={`trap-word-btn ${done ? 'done' : ''}`}
                      onClick={() => onToggleSpelledWord(tw.word)}
                      title={done ? '点击取消标记' : '点击标记已会拼'}
                    >
                      <span className="trap-word-syllables">{tw.syllables}</span>
                      {tw.meaning && <span className="trap-word-zh">{tw.meaning}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Essay Reading & Memorization Canvas */}
          <div className="essay-canvas">
            {/* Inline Format Shell Switcher right at the document header for Small Essay */}
            {essay.templateConfig?.kind === 'small' && essay.templateConfig.formatOptions && (
              <div className="inline-slot-bar format-shell no-print" aria-label="小作文格式外壳局部切换">
                <div className="inline-slot-row">
                  <span className="inline-slot-tag">格式外壳：</span>
                  <div className="inline-slot-pills" role="tablist">
                    {essay.templateConfig.formatOptions.map((fmt) => {
                      const active = tplSel.smallFormatId === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`inline-slot-pill ${active ? 'active' : ''}`}
                          onClick={() => {
                            if (active) return;
                            const involvesMinutes =
                              tplSel.smallFormatId === 'minutes' || fmt.id === 'minutes';
                            const p2StaysSame =
                              !involvesMinutes && tplSel.smallBlockId === 'activity';
                            setTplSel((prev) => ({ ...prev, smallFormatId: fmt.id }));
                            resetParagraphStates(p2StaysSame ? [0, 2] : [0, 1, 2]);
                          }}
                        >
                          <span>{fmt.label}</span>
                          {fmt.badge && <span className="inline-slot-badge">{fmt.badge}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="inline-slot-hint">
                  {essay.templateConfig.formatOptions.find((f) => f.id === tplSel.smallFormatId)?.hint}
                </p>
              </div>
            )}

            {effectiveEssayBody.title && <div className="essay-doc-title">{effectiveEssayBody.title}</div>}
            {effectiveEssayBody.date && <div className="essay-doc-date">{effectiveEssayBody.date}</div>}
            {effectiveEssayBody.salutation && (
              <div className="essay-doc-salutation">{effectiveEssayBody.salutation}</div>
            )}
            {effectiveEssayBody.metaLines && effectiveEssayBody.metaLines.length > 0 && (
              <div className="essay-meta-lines">
                {effectiveEssayBody.metaLines.map((line, idx) => (
                  <p key={idx}>{line.en}</p>
                ))}
              </div>
            )}

            {effectiveEssayBody.paragraphs.map((para, pi) => {
              const outlineMatch = effectiveOutline[pi];
              const weakId = `${essay.id}-${resolvedView.keySuffix}-p${pi}`;
              const isWeak = state.weakSentences.some((w) => w.id === weakId);
              const sentCount = alignParagraphSentences(para.en, para.zh).length;
              const allParaMasked =
                sentCount > 0 &&
                Array.from({ length: sentCount }, (_, si) => `sent-${pi}-${si}`).every(
                  (k) => maskedSentences[k]
                );

              const bigCfg = essay.templateConfig?.kind === 'big' ? essay.templateConfig : null;
              const smallCfg = essay.templateConfig?.kind === 'small' ? essay.templateConfig : null;
              const activeBigP1 = bigCfg?.p1Options?.find((o) => o.id === tplSel.bigP1Id);
              const activeBigPol = bigCfg?.polarityOptions?.find((o) => o.id === tplSel.bigPolarityId);
              const activeSmallBlk = smallCfg?.bodyBlockOptions?.find(
                (b) => b.id === tplSel.smallBlockId
              );

              return (
                <div key={pi} className="para-block">
                  <div className="para-header">
                    <span className="para-label">
                      第 {pi + 1} 段
                      {outlineMatch ? ` · ${outlineMatch.section}：${outlineMatch.steps.join(' → ')}` : ''}
                    </span>
                    <div className="para-actions">
                      {(memoryMode === 'study' || memoryMode === 'skeleton') && (
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={() => toggleMaskWholeParagraph(pi, sentCount)}
                        >
                          {allParaMasked ? <Eye size={14} /> : <EyeOff size={14} />}
                          {allParaMasked ? '展开本段' : '逐句遮盖本段'}
                        </button>
                      )}
                      <button
                        type="button"
                        className="text-link-btn"
                        style={{ color: isWeak ? 'var(--ok)' : 'var(--ink-muted)' }}
                        onClick={() =>
                          onToggleWeak(
                            weakId,
                            `${categoryText}${resolvedView.summaryLabel ? ` (${resolvedView.summaryLabel})` : ''} 第 ${pi + 1} 段 · ${essay.title}`,
                            para.en,
                            para.zh
                          )
                        }
                      >
                        {isWeak ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
                        {isWeak ? '已在错句本' : '收入错句本'}
                      </button>
                    </div>
                  </div>

                  {/* Inline Paragraph 1 Switcher for Big Essay (P2 & P3 stay 100% locked!) */}
                  {pi === 0 && bigCfg?.p1Options && (
                    <div className="inline-slot-bar no-print" aria-label="首段题型局部切换">
                      <div className="inline-slot-row">
                        <span className="inline-slot-tag">首段切换（二三段不动）：</span>
                        <div className="inline-slot-pills" role="tablist">
                          {bigCfg.p1Options.map((opt) => {
                            const active = tplSel.bigP1Id === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                className={`inline-slot-pill ${active ? 'active' : ''}`}
                                onClick={() => {
                                  if (active) return;
                                  setTplSel((prev) => ({ ...prev, bigP1Id: opt.id }));
                                  resetParagraphStates([0]);
                                }}
                              >
                                <span>{opt.label}</span>
                                {opt.badge && <span className="inline-slot-badge">{opt.badge}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      {activeBigP1?.hint && <p className="inline-slot-hint">{activeBigP1.hint}</p>}
                    </div>
                  )}

                  {/* Inline Paragraph 2 Polarity Micro-Toggle for Big Essay */}
                  {pi === 1 && bigCfg?.polarityOptions && (
                    <div className="inline-slot-bar subtle no-print" aria-label="二三段话题极性微调">
                      <div className="inline-slot-row">
                        <span className="inline-slot-tag">话题极性：</span>
                        <div className="inline-slot-pills" role="tablist">
                          {bigCfg.polarityOptions.map((pol) => {
                            const active = tplSel.bigPolarityId === pol.id;
                            return (
                              <button
                                key={pol.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                className={`inline-slot-pill ${active ? 'active' : ''}`}
                                onClick={() => {
                                  if (active) return;
                                  setTplSel((prev) => ({ ...prev, bigPolarityId: pol.id }));
                                  resetParagraphStates([1, 2]);
                                }}
                              >
                                <span>{pol.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      {activeBigPol?.id === 'negative' && (
                        <p className="inline-slot-hint">{activeBigPol.hint}</p>
                      )}
                    </div>
                  )}

                  {/* Inline Paragraph 2 Directive Block Switcher for Small Essay (Letter mode) */}
                  {pi === 1 && smallCfg?.bodyBlockOptions && tplSel.smallFormatId === 'letter' && (
                    <div className="inline-slot-bar no-print" aria-label="小作文二段指令局部切换">
                      <div className="inline-slot-row">
                        <span className="inline-slot-tag">二段指令切换（尾段与排比锁定）：</span>
                        <div className="inline-slot-pills" role="tablist">
                          {smallCfg.bodyBlockOptions.map((blk) => {
                            const active = tplSel.smallBlockId === blk.id;
                            return (
                              <button
                                key={blk.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                className={`inline-slot-pill ${active ? 'active' : ''}`}
                                onClick={() => {
                                  if (active) return;
                                  setTplSel((prev) => ({ ...prev, smallBlockId: blk.id }));
                                  resetParagraphStates([0, 1]);
                                }}
                              >
                                <span>{blk.label}</span>
                                {blk.badge && <span className="inline-slot-badge">{blk.badge}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      {activeSmallBlk?.hint && (
                        <p className="inline-slot-hint">{activeSmallBlk.hint}</p>
                      )}
                    </div>
                  )}

                  {renderParagraphInteractive(para.en, para.zh, pi)}

                  {showZh && memoryMode !== 'recall' && (
                    <p className="para-zh">{para.zh}</p>
                  )}
                </div>
              );
            })}

            {effectiveEssayBody.closing && <div className="essay-doc-closing">{effectiveEssayBody.closing}</div>}
            {effectiveEssayBody.signature && (
              <div className="essay-doc-signature">{effectiveEssayBody.signature}</div>
            )}
          </div>

          {/* Spaced Repetition Self-Rating Footer */}
          <div className="mastery-bar">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
              <span className="mastery-prompt">本篇掌握程度（自动排入抗遗忘复习）：</span>
              <div className="segmented" role="group" aria-label="本篇掌握程度">
                {(
                  [
                    ['hard', '陌生 · 明天再见'],
                    ['fuzzy', '模糊 · 2天后巩固'],
                    ['mastered', '滚瓜烂熟 · 5天后抽查'],
                  ] as const
                ).map(([lvl, label]) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`segmented-item ${progress.level === lvl ? 'active' : ''}`}
                    onClick={() => onRateMastery(essay.id, lvl)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => onSelectEssay(nextEssay.id)}
            >
              下一篇：{nextEssay.title.slice(0, 12)}
              {nextEssay.title.length > 12 ? '…' : ''}
            </button>
          </div>

          {/* Bonus: 相关表达积累 + 好句积累 */}
          {essay.extraExpressions.length > 0 && (
            <section className="bonus-section">
              <h2 className="subsection-heading">
                {isTemplate ? '跨题替换槽位 & 真题瞪眼套写速查' : '同话题相关表达积累'}
              </h2>
              {essay.extraExpressionsIntro && (
                <p style={{ margin: '8px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', maxWidth: '66ch' }}>
                  {essay.extraExpressionsIntro}
                </p>
              )}
              <ul className="expr-list">
                {essay.extraExpressions.map((ex, idx) => (
                  <li key={idx} className="expr-item">
                    <span className="expr-en">{ex.en}</span>
                    <span className="expr-zh">{ex.zh}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {essay.goodSentences.length > 0 && (
            <section className="bonus-section">
              <h2 className="subsection-heading">
                {isTemplate ? '负面开关 / 解释大法 / 兜底变形句' : '高分好句积累'}
              </h2>
              <div className="good-sent-list">
                {essay.goodSentences.map((gs, idx) => {
                  const gsWeakId = `${essay.id}-gs${idx}`;
                  const isWeak = state.weakSentences.some((w) => w.id === gsWeakId);
                  return (
                    <div key={idx} className="good-sent-item">
                      <p className="good-sent-en">{stripBold(gs.en)}</p>
                      <p className="good-sent-zh">{gs.zh}</p>
                      <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
                        <button
                          type="button"
                          className="text-link-btn"
                          style={{ color: isWeak ? 'var(--ok)' : 'var(--ink-muted)' }}
                          onClick={() =>
                            onToggleWeak(gsWeakId, `${categoryText} 好句 · ${essay.title}`, gs.en, gs.zh)
                          }
                        >
                          {isWeak ? '已在错句本' : '收入错句本'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </article>
      </div>

      {/* A4 Print Worksheet Modal */}
      {showPrintModal && (
        <PrintWorksheet
          essay={effectiveEssayForPrint}
          trapWords={trapWords}
          onClose={() => setShowPrintModal(false)}
        />
      )}
    </div>
  );
};
