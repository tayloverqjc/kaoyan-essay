import React from 'react';
import {
  BookmarkPlus,
  BookmarkCheck,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { CourseDataset, EssayItem, MasteryLevel, MemoryMode, UserState } from '../types';
import {
  DictationResult,
  alignParagraphSentences,
  gradeDictation,
  parseBoldSegments,
  stripBold,
  toFirstLetterMask,
  tokenizeText,
} from '../utils/textParser';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/speech';
import { PromptVisual } from './PromptVisual';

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
  onChangeSpeechRate: (rate: number) => void;
}

const MODES: { id: MemoryMode; label: string; tip: string }[] = [
  {
    id: 'study',
    label: '精读对照',
    tip: '蓝色高亮为石雷鹏标注的万能功能句。点击任意英文句子即可单独跟读发音。',
  },
  {
    id: 'skeleton',
    label: '骨架透视',
    tip: '已弱化话题替换词，只保留整篇可迁移的万能功能句骨架（鼠标悬停可还原非骨架词）。',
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
  onChangeSpeechRate,
}) => {
  const [filter, setFilter] = React.useState<'all' | 'small' | 'big' | 'new'>('all');
  const [search, setSearch] = React.useState('');
  const [showPrompt, setShowPrompt] = React.useState(true);
  const [showScaffold, setShowScaffold] = React.useState(true);
  const [showZh, setShowZh] = React.useState(true);

  // Interactive cloze & first-letter reveal states (reset on essay switch)
  const [revealedCloze, setRevealedCloze] = React.useState<Record<string, boolean>>({});
  const [peekedWords, setPeekedWords] = React.useState<Record<string, boolean>>({});
  const [revealedRecallParas, setRevealedRecallParas] = React.useState<Record<number, boolean>>({});
  const [dictationDrafts, setDictationDrafts] = React.useState<Record<number, string>>({});
  const [dictationResults, setDictationResults] = React.useState<Record<number, DictationResult>>({});

  // Speech state
  const [speakingKey, setSpeakingKey] = React.useState<string | null>(null);
  const playQueueCancelRef = React.useRef<boolean>(false);

  const essay: EssayItem = React.useMemo(
    () => dataset.essays.find((e) => e.id === selectedEssayId) || dataset.essays[0],
    [dataset.essays, selectedEssayId]
  );

  React.useEffect(() => {
    setRevealedCloze({});
    setPeekedWords({});
    setRevealedRecallParas({});
    setDictationDrafts({});
    setDictationResults({});
    playQueueCancelRef.current = true;
    stopSpeaking();
    setSpeakingKey(null);
  }, [essay.id]);

  React.useEffect(() => {
    return () => {
      playQueueCancelRef.current = true;
      stopSpeaking();
    };
  }, []);

  const filteredEssays = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return dataset.essays.filter((item) => {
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

  const progress = state.essayProgress[essay.id] || {
    level: 'unseen',
    reviewCount: 0,
    completedSteps: [],
  };

  const handleSpeakSingle = (key: string, text: string) => {
    if (speakingKey === key) {
      playQueueCancelRef.current = true;
      stopSpeaking();
      setSpeakingKey(null);
      return;
    }
    playQueueCancelRef.current = true;
    setSpeakingKey(key);
    speakText(text, {
      rate: state.speechRate,
      onEnd: () => setSpeakingKey((curr) => (curr === key ? null : curr)),
      onError: () => setSpeakingKey(null),
    });
  };

  const handlePlayFullEssay = () => {
    if (speakingKey === 'full-essay' || speakingKey?.startsWith('queue-')) {
      playQueueCancelRef.current = true;
      stopSpeaking();
      setSpeakingKey(null);
      return;
    }
    playQueueCancelRef.current = false;
    const queue: { key: string; text: string }[] = [];
    essay.essay.paragraphs.forEach((p, pi) => {
      const sents = alignParagraphSentences(p.en, p.zh);
      sents.forEach((s, si) => {
        queue.push({ key: `queue-${pi}-${si}`, text: s.en });
      });
    });

    const playNext = (idx: number) => {
      if (playQueueCancelRef.current || idx >= queue.length) {
        setSpeakingKey(null);
        return;
      }
      const item = queue[idx];
      setSpeakingKey(item.key);
      speakText(item.text, {
        rate: state.speechRate,
        onEnd: () => playNext(idx + 1),
        onError: () => setSpeakingKey(null),
      });
    };
    playNext(0);
  };

  const handleCheckDictation = (paraIdx: number, targetEn: string) => {
    const draft = dictationDrafts[paraIdx] || '';
    if (!draft.trim()) return;
    const result = gradeDictation(draft, targetEn);
    setDictationResults((prev) => ({ ...prev, [paraIdx]: result }));
    onRecordScore(essay.id, result.functionalAccuracy);
  };

  const revealAllCurrentMode = (reveal: boolean) => {
    if (memoryMode === 'cloze') {
      if (!reveal) {
        setRevealedCloze({});
        return;
      }
      const next: Record<string, boolean> = {};
      essay.essay.paragraphs.forEach((p, pi) => {
        parseBoldSegments(p.en).forEach((seg, si) => {
          if (seg.isFunctional) next[`${pi}-${si}`] = true;
        });
      });
      setRevealedCloze(next);
    } else if (memoryMode === 'first-letter') {
      if (!reveal) {
        setPeekedWords({});
        return;
      }
      const next: Record<string, boolean> = {};
      essay.essay.paragraphs.forEach((p, pi) => {
        tokenizeText(p.en).forEach((tok) => {
          if (tok.isWord) next[`${pi}-${tok.index}`] = true;
        });
      });
      setPeekedWords(next);
    } else if (memoryMode === 'recall') {
      if (!reveal) {
        setRevealedRecallParas({});
        return;
      }
      const next: Record<number, boolean> = {};
      essay.essay.paragraphs.forEach((_, pi) => {
        next[pi] = true;
      });
      setRevealedRecallParas(next);
    }
  };

  const currentIndex = dataset.essays.findIndex((e) => e.id === essay.id);
  const nextEssay = dataset.essays[(currentIndex + 1) % dataset.essays.length];
  const activeModeObj = MODES.find((m) => m.id === memoryMode) || MODES[0];
  const isPlayingFull = Boolean(speakingKey && speakingKey.startsWith('queue-'));

  const categoryText =
    essay.category === 'small'
      ? `小作文 ${String(essay.number).padStart(2, '0')}`
      : essay.category === 'big'
      ? `大作文 ${String(essay.number).padStart(2, '0')}`
      : '2027 新大纲样题';

  const renderParagraphInteractive = (en: string, zh: string, pi: number) => {
    if (memoryMode === 'study' || memoryMode === 'skeleton') {
      const aligned = alignParagraphSentences(en, zh);
      return (
        <p className={`essay-prose ${memoryMode === 'skeleton' ? 'mode-skeleton' : ''}`}>
          {aligned.map((sent, si) => {
            const sentKey = `sent-${pi}-${si}`;
            const queueKey = `queue-${pi}-${si}`;
            const isSpeaking = speakingKey === sentKey || speakingKey === queueKey;
            const segs = parseBoldSegments(sent.en);
            return (
              <React.Fragment key={sentKey}>
                <span
                  className={`sent-span ${isSpeaking ? 'speaking' : ''}`}
                  onClick={() => handleSpeakSingle(sentKey, sent.en)}
                  title="点击跟读本句"
                  style={{ cursor: 'pointer' }}
                >
                  {segs.map((seg, gi) =>
                    seg.isFunctional ? (
                      <strong key={gi} className="func-highlight">
                        {seg.text}
                      </strong>
                    ) : (
                      <span key={gi} className="prose-filler">
                        {seg.text}
                      </span>
                    )
                  )}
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
            </div>
            <div className="diff-tokens">
              {result.tokens.map((tok, ti) => (
                <span
                  key={ti}
                  className={`diff-tok ${tok.status}`}
                  title={
                    tok.status === 'close'
                      ? `拼写接近，应为：${tok.expected}`
                      : tok.status === 'missing'
                      ? '遗漏词'
                      : tok.status === 'extra'
                      ? '多余词'
                      : '准确'
                  }
                >
                  {tok.status === 'close' ? `${tok.word}→${tok.expected}` : tok.word}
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

  return (
    <div className="studio-layout">
      {/* Desktop Sidebar */}
      <aside className="essay-sidebar" aria-label="20篇范文目录">
        <div className="sidebar-top">
          <div className="segmented" style={{ width: '100%' }}>
            {(
              [
                ['all', '全部'],
                ['small', '小作文'],
                ['big', '大作文'],
                ['new', '新大纲'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                className={`segmented-item ${filter === val ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center', padding: '6px 8px' }}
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
          {(['small', 'big', 'appendix'] as const).map((cat) => {
            const list = filteredEssays.filter((e) => e.category === cat);
            if (!list.length) return null;
            const label =
              cat === 'small'
                ? '第一章 · 小作文（10 篇）'
                : cat === 'big'
                ? '第二章 · 大作文（10 篇）'
                : '附录 · 2027 新大纲样题';
            return (
              <div key={cat}>
                <div className="sidebar-group-label">{label}</div>
                {list.map((item) => {
                  const lvl = state.essayProgress[item.id]?.level || 'unseen';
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
                          {String(item.number).padStart(2, '0')} {item.title}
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
        <div className="mobile-essay-select">
          <select
            aria-label="选择背诵范文"
            value={essay.id}
            onChange={(e) => onSelectEssay(e.target.value)}
          >
            {dataset.essays.map((item) => (
              <option key={item.id} value={item.id}>
                {item.category === 'small'
                  ? `小作文 ${String(item.number).padStart(2, '0')}`
                  : item.category === 'big'
                  ? `大作文 ${String(item.number).padStart(2, '0')}`
                  : '附录样题'}{' '}
                · {item.title}
              </option>
            ))}
          </select>
        </div>

        <article className="study-sheet">
          <header className="study-header">
            <div>
              <h1 className="study-title">{essay.title}</h1>
              <p className="study-meta-line tabular-nums">
                {categoryText} · {essay.subtype} · {essay.essay.wordCount || 150} 词
                {essay.bookPageStart ? ` · 原书第 ${essay.bookPageStart} 页` : ''}
                {essay.isNewSyllabus ? ' · 2027 考纲重点题型' : ''}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {progress.bestDictationScore !== undefined && (
                <span className="study-meta-line tabular-nums" style={{ margin: 0, color: 'var(--ok)', fontWeight: 600 }}>
                  最高骨架默写 {progress.bestDictationScore}%
                </span>
              )}
            </div>
          </header>

          {/* 3-Step Method Checklist */}
          <div className="three-step-bar" aria-label="范文背诵三步法打卡">
            {[
              { n: 1, text: '第一步：审题与生词预习' },
              { n: 2, text: '第二步：熟读与骨架背诵' },
              { n: 3, text: '第三步：功能句默写验收' },
            ].map((step) => {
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
                <p className="directions-text">{essay.directions}</p>
                <PromptVisual material={essay.promptMaterial} essayId={essay.id} />
                {essay.topicAnalysis && (
                  <div style={{ marginTop: 16 }}>
                    <h3 style={{ margin: '0 0 6px', fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
                      石雷鹏题目解读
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
          {(essay.outline.length > 0 || essay.vocab.length > 0) && (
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
                  {essay.outline.length > 0 && (
                    <div>
                      <h3 style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                        段落逻辑块（背诵锚点）
                      </h3>
                      <div className="outline-list">
                        {essay.outline.map((sec) => (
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
                      <h3 style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                        扫清生词（点击单词听发音）
                      </h3>
                      <div className="vocab-preview-grid">
                        {essay.vocab.map((v, vi) => (
                          <div key={`${v.term}-${vi}`} className="vocab-preview-item">
                            <button
                              type="button"
                              style={{ border: 'none', background: 'none', padding: 0, textAlign: 'left' }}
                              onClick={() => handleSpeakSingle(`vocab-${vi}`, v.term)}
                            >
                              <span className="vocab-term">{v.term}</span>
                              {v.pos && <span className="vocab-pos">{v.pos}</span>}
                              <span className="vocab-meaning">{v.meaning}</span>
                            </button>
                            {v.derivatives && v.derivatives.length > 0 && (
                              <div style={{ fontSize: '0.8125rem', color: 'var(--ink-muted)' }}>
                                派：{v.derivatives.join('；')}
                              </div>
                            )}
                          </div>
                        ))}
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
              {isSpeechSupported() && (
                <>
                  <button
                    type="button"
                    className="btn-subtle"
                    onClick={handlePlayFullEssay}
                  >
                    {isPlayingFull ? <Square size={14} /> : <Volume2 size={15} />}
                    {isPlayingFull ? '停止朗读' : '朗读全文'}
                  </button>
                  <select
                    aria-label="朗读语速"
                    className="btn-subtle"
                    value={state.speechRate}
                    onChange={(e) => onChangeSpeechRate(Number(e.target.value))}
                  >
                    <option value={0.75}>0.75x 慢速</option>
                    <option value={0.9}>0.9x 跟读</option>
                    <option value={0.95}>0.95x 标准</option>
                    <option value={1.1}>1.1x 冲刺</option>
                  </select>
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

              {(memoryMode === 'cloze' || memoryMode === 'first-letter' || memoryMode === 'recall') && (
                <button
                  type="button"
                  className="btn-subtle"
                  onClick={() => revealAllCurrentMode(false)}
                  title="重新遮盖本篇全部提示"
                >
                  <RotateCcw size={14} />
                  重置遮盖
                </button>
              )}
            </div>
          </div>

          <p className="mode-tip">{activeModeObj.tip}</p>

          {/* Essay Reading & Memorization Canvas */}
          <div className="essay-canvas">
            {essay.essay.title && <div className="essay-doc-title">{essay.essay.title}</div>}
            {essay.essay.date && <div className="essay-doc-date">{essay.essay.date}</div>}
            {essay.essay.salutation && (
              <div className="essay-doc-salutation">{essay.essay.salutation}</div>
            )}
            {essay.essay.metaLines && essay.essay.metaLines.length > 0 && (
              <div className="essay-meta-lines">
                {essay.essay.metaLines.map((line, idx) => (
                  <p key={idx}>{line.en}</p>
                ))}
              </div>
            )}

            {essay.essay.paragraphs.map((para, pi) => {
              const outlineMatch = essay.outline[pi];
              const weakId = `${essay.id}-p${pi}`;
              const isWeak = state.weakSentences.some((w) => w.id === weakId);
              const paraSpeakKey = `para-${pi}`;
              return (
                <div key={pi} className="para-block">
                  <div className="para-header">
                    <span className="para-label">
                      第 {pi + 1} 段
                      {outlineMatch ? ` · ${outlineMatch.section}：${outlineMatch.steps.join(' → ')}` : ''}
                    </span>
                    <div className="para-actions">
                      {isSpeechSupported() && (
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={() => handleSpeakSingle(paraSpeakKey, para.en)}
                        >
                          {speakingKey === paraSpeakKey ? <Square size={13} /> : <Volume2 size={14} />}
                          {speakingKey === paraSpeakKey ? '停止' : '听本段'}
                        </button>
                      )}
                      <button
                        type="button"
                        className="text-link-btn"
                        style={{ color: isWeak ? 'var(--ok)' : 'var(--ink-muted)' }}
                        onClick={() =>
                          onToggleWeak(
                            weakId,
                            `${categoryText} 第 ${pi + 1} 段 · ${essay.title}`,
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

                  {renderParagraphInteractive(para.en, para.zh, pi)}

                  {showZh && memoryMode !== 'recall' && (
                    <p className="para-zh">{para.zh}</p>
                  )}
                </div>
              );
            })}

            {essay.essay.closing && <div className="essay-doc-closing">{essay.essay.closing}</div>}
            {essay.essay.signature && (
              <div className="essay-doc-signature">{essay.essay.signature}</div>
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
              <h2 className="subsection-heading">同话题相关表达积累</h2>
              {essay.extraExpressionsIntro && (
                <p style={{ margin: '8px 0 0', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', maxWidth: '66ch' }}>
                  {essay.extraExpressionsIntro}
                </p>
              )}
              <ul className="expr-list">
                {essay.extraExpressions.map((ex, idx) => (
                  <li key={idx} className="expr-item">
                    <span
                      className="expr-en"
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleSpeakSingle(`expr-${idx}`, ex.en)}
                      title="点击发音"
                    >
                      {ex.en}
                    </span>
                    <span className="expr-zh">{ex.zh}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {essay.goodSentences.length > 0 && (
            <section className="bonus-section">
              <h2 className="subsection-heading">高分好句积累</h2>
              <div className="good-sent-list">
                {essay.goodSentences.map((gs, idx) => {
                  const gsWeakId = `${essay.id}-gs${idx}`;
                  const isWeak = state.weakSentences.some((w) => w.id === gsWeakId);
                  return (
                    <div key={idx} className="good-sent-item">
                      <p
                        className="good-sent-en"
                        style={{ cursor: 'pointer' }}
                        onClick={() => handleSpeakSingle(`gs-${idx}`, gs.en)}
                      >
                        {stripBold(gs.en)}
                      </p>
                      <p className="good-sent-zh">{gs.zh}</p>
                      <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={() => handleSpeakSingle(`gs-${idx}`, gs.en)}
                        >
                          <Volume2 size={13} />
                          听发音
                        </button>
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
    </div>
  );
};
