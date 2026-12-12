import React from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Shuffle, Trash2 } from 'lucide-react';
import { CourseDataset, EssayItem, UserState } from '../types';
import { DictationResult, gradeDictation, parseBoldSegments, stripBold } from '../utils/textParser';
import { REAL_PAST_EXAMS, RealExamPrompt } from '../data/boosterPack';
import { PromptVisual } from './PromptVisual';
import {
  DEFAULT_TEMPLATE_SELECTION,
  TemplateSelectionState,
  resolveTemplateView,
} from '../utils/templateResolver';

interface ExamSimViewProps {
  dataset: CourseDataset;
  state: UserState;
  onRecordScore: (essayId: string, score: number) => void;
  onRemoveWeak: (id: string) => void;
}

const SKELETON_PATTERNS = [
  { label: '图表/表格/材料引入', re: /\b(given is|given are|illustrat|table|chart|graph|drawing|excerpt|clearly)\b/i },
  { label: '趋势/占比精准表达', re: /\b(ranks? first|tops the list|figures? for|stands? at|followed (?:closely )?by|doubled|percentage points|fluctuated|steadily|sharply|accelerated|respectively)\b/i },
  { label: '揭示现象与设问过渡', re: /\b(what is presented above|associated with|noteworthy (?:phenomenon|trend)|reveals?|reflects?|phenomenon|accounts for|what resulted in)\b/i },
  { label: '融合双引擎/并列结果状语', re: /\b(for one thing|for another|characterized by|living standards|practical value|overlooked|not only|enable|contributing to|overall well-being|to begin with|in addition|moreover|deeply impressed)\b/i },
  { label: '稳健评论与双主体建议', re: /\b(in the final analysis|further consideration|supposed to|offer stronger|effective measures|advisable for|active and rational efforts|practical steps|looking forward to|for the purpose of|harmonious and vibrant)\b/i },
];

export const ExamSimView: React.FC<ExamSimViewProps> = ({
  dataset,
  state,
  onRecordScore,
  onRemoveWeak,
}) => {
  const [subTab, setSubTab] = React.useState<'sim' | 'real' | 'weak'>('real');
  const [essayId, setEssayId] = React.useState<string>(dataset.essays[0]?.id || 'tpl-big');
  const [simSel, setSimSel] = React.useState<TemplateSelectionState>(DEFAULT_TEMPLATE_SELECTION);
  const [realFilter, setRealFilter] = React.useState<'all' | 'big' | 'small'>('all');
  const [realId, setRealId] = React.useState<string>(REAL_PAST_EXAMS[0].id);
  const [showCheatSheet, setShowCheatSheet] = React.useState(false);

  // Shared writing & timer states
  const [draft, setDraft] = React.useState('');
  const [showOutlineHint, setShowOutlineHint] = React.useState(false);
  const [showRef, setShowRef] = React.useState(false);
  const [result, setResult] = React.useState<DictationResult | null>(null);
  const [realChecked, setRealChecked] = React.useState(false);

  const selectedEssay: EssayItem = React.useMemo(
    () => dataset.essays.find((e) => e.id === essayId) || dataset.essays[0],
    [dataset.essays, essayId]
  );

  const resolvedSimView = React.useMemo(
    () => resolveTemplateView(selectedEssay, simSel),
    [selectedEssay, simSel]
  );
  const effectiveSimEssay = resolvedSimView.essayBody;
  const effectiveSimPromptMaterial = resolvedSimView.promptMaterial;
  const effectiveSimOutline = resolvedSimView.outline;
  const effectiveSimDirections = selectedEssay.directions;

  React.useEffect(() => {
    setSimSel(DEFAULT_TEMPLATE_SELECTION);
  }, [selectedEssay.id]);

  const filteredRealExams = React.useMemo(() => {
    if (realFilter === 'all') return REAL_PAST_EXAMS;
    return REAL_PAST_EXAMS.filter((r) => r.category === realFilter);
  }, [realFilter]);

  const selectedReal: RealExamPrompt = React.useMemo(
    () =>
      filteredRealExams.find((r) => r.id === realId) ||
      filteredRealExams[0] ||
      REAL_PAST_EXAMS[0],
    [filteredRealExams, realId]
  );

  const handleStepReal = (delta: number) => {
    if (filteredRealExams.length === 0) return;
    const idx = filteredRealExams.findIndex((r) => r.id === selectedReal.id);
    const nextIdx = (idx + delta + filteredRealExams.length) % filteredRealExams.length;
    setRealId(filteredRealExams[nextIdx].id);
  };

  const activeIsSmall =
    subTab === 'real'
      ? selectedReal.category === 'small'
      : selectedEssay.category === 'small' ||
        selectedEssay.id === 'tpl-small' ||
        selectedEssay.id.startsWith('tpl-small-');
  const defaultSeconds = activeIsSmall ? 15 * 60 : 25 * 60;
  const [secondsLeft, setSecondsLeft] = React.useState(defaultSeconds);
  const [running, setRunning] = React.useState(false);

  // Weak sentence dictation state
  const [weakDrafts, setWeakDrafts] = React.useState<Record<string, string>>({});
  const [weakResults, setWeakResults] = React.useState<Record<string, DictationResult>>({});
  const [weakRevealed, setWeakRevealed] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setSecondsLeft(activeIsSmall ? 15 * 60 : 25 * 60);
    setRunning(false);
    setDraft('');
    setResult(null);
    setRealChecked(false);
    setShowRef(false);
    setShowOutlineHint(false);
  }, [subTab, essayId, resolvedSimView.keySuffix, realId, activeIsSmall]);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const wordCount = React.useMemo(() => {
    const matches = draft.trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    return matches ? matches.length : 0;
  }, [draft]);

  const realSkeletonHits = React.useMemo(() => {
    return SKELETON_PATTERNS.map((p) => ({
      label: p.label,
      hit: p.re.test(draft),
    }));
  }, [draft]);

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleRandomPick = () => {
    if (subTab === 'real') {
      const pool = filteredRealExams.length > 0 ? filteredRealExams : REAL_PAST_EXAMS;
      const next = pool[Math.floor(Math.random() * pool.length)];
      setRealId(next.id);
      return;
    }
    const next = dataset.essays[Math.floor(Math.random() * dataset.essays.length)];
    setEssayId(next.id);
  };

  const handleSubmitExam = () => {
    setRunning(false);
    const fullTarget = effectiveSimEssay.paragraphs.map((p) => p.en).join(' ');
    const graded = gradeDictation(draft, fullTarget);
    setResult(graded);
    setShowRef(true);
    onRecordScore(selectedEssay.id, graded.functionalAccuracy);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">近10年真题通用模板套用与限时默写</h1>
          <p className="page-subtitle">
            收录 2017–2026 完整 10 年英语二真题（10大+10小）及 2 篇英一双图/表格跨练，每道题均配「独属闭环通用模板」4 槽位拆解与完整蓝字骨架示范文。
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="实战与错句切换">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'real'}
            className={`segmented-item ${subTab === 'real' ? 'active' : ''}`}
            onClick={() => setSubTab('real')}
          >
            近10年真题套用（{REAL_PAST_EXAMS.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sim'}
            className={`segmented-item ${subTab === 'sim' ? 'active' : ''}`}
            onClick={() => setSubTab('sim')}
          >
            模板/范文默写
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'weak'}
            className={`segmented-item ${subTab === 'weak' ? 'active' : ''}`}
            onClick={() => setSubTab('weak')}
          >
            错句本（{state.weakSentences.length}）
          </button>
        </div>
      </header>

      {subTab === 'sim' && (
        <div className="exam-grid">
          <section className="sheet">
            <div className="exam-timer-bar">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <select
                  aria-label="选择模拟默写题目"
                  className="btn-subtle"
                  value={essayId}
                  onChange={(e) => setEssayId(e.target.value)}
                  style={{ maxWidth: '100%', width: 'min(340px, 100%)' }}
                >
                  <optgroup label="★ 唯一通用模板（仅 2 篇：大+小）">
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
                <button type="button" className="btn-subtle" onClick={handleRandomPick}>
                  <Shuffle size={14} />
                  随机抽题
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  className="timer-readout tabular-nums"
                  style={{ color: secondsLeft < 180 ? 'var(--err)' : 'var(--ink)' }}
                >
                  {formatClock(secondsLeft)}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setRunning((r) => !r)}
                  title={running ? '暂停计时' : '开始计时'}
                >
                  {running ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(defaultSeconds);
                  }}
                  title="重置计时"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            {selectedEssay.templateConfig?.kind === 'big' && (
              <div className="inline-slot-bar" style={{ marginBottom: 14 }}>
                <div className="inline-slot-row" style={{ marginBottom: 6 }}>
                  <span className="inline-slot-tag">首段题型：</span>
                  <div className="inline-slot-pills" role="tablist">
                    {(selectedEssay.templateConfig.p1Options || []).map((opt) => {
                      const active = simSel.bigP1Id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`inline-slot-pill ${active ? 'active' : ''}`}
                          onClick={() => setSimSel((p) => ({ ...p, bigP1Id: opt.id }))}
                        >
                          <span>{opt.label}</span>
                          {opt.badge && <span className="inline-slot-badge">{opt.badge}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="inline-slot-row">
                  <span className="inline-slot-tag">话题极性：</span>
                  <div className="inline-slot-pills" role="tablist">
                    {(selectedEssay.templateConfig.polarityOptions || []).map((pol) => {
                      const active = simSel.bigPolarityId === pol.id;
                      return (
                        <button
                          key={pol.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`inline-slot-pill ${active ? 'active' : ''}`}
                          onClick={() => setSimSel((p) => ({ ...p, bigPolarityId: pol.id }))}
                        >
                          <span>{pol.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {selectedEssay.templateConfig?.kind === 'small' && (
              <div className="inline-slot-bar" style={{ marginBottom: 14 }}>
                <div className="inline-slot-row" style={{ marginBottom: simSel.smallFormatId === 'letter' ? 6 : 0 }}>
                  <span className="inline-slot-tag">格式外壳：</span>
                  <div className="inline-slot-pills" role="tablist">
                    {(selectedEssay.templateConfig.formatOptions || []).map((fmt) => {
                      const active = simSel.smallFormatId === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`inline-slot-pill ${active ? 'active' : ''}`}
                          onClick={() => setSimSel((p) => ({ ...p, smallFormatId: fmt.id }))}
                        >
                          <span>{fmt.label}</span>
                          {fmt.badge && <span className="inline-slot-badge">{fmt.badge}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {simSel.smallFormatId === 'letter' && (
                  <div className="inline-slot-row">
                    <span className="inline-slot-tag">二段指令：</span>
                    <div className="inline-slot-pills" role="tablist">
                      {(selectedEssay.templateConfig.bodyBlockOptions || []).map((blk) => {
                        const active = simSel.smallBlockId === blk.id;
                        return (
                          <button
                            key={blk.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            className={`inline-slot-pill ${active ? 'active' : ''}`}
                            onClick={() => setSimSel((p) => ({ ...p, smallBlockId: blk.id }))}
                          >
                            <span>{blk.label}</span>
                            {blk.badge && <span className="inline-slot-badge">{blk.badge}</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            <p className="directions-text">{effectiveSimDirections}</p>
            <PromptVisual
              material={effectiveSimPromptMaterial}
              essayId={`${selectedEssay.id}-${resolvedSimView.keySuffix}`}
            />

            {effectiveSimOutline.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => setShowOutlineHint((v) => !v)}
                >
                  {showOutlineHint ? '隐藏快速构思提示' : '卡壳了？查看快速构思路线'}
                </button>
                {showOutlineHint && (
                  <div className="outline-list" style={{ marginTop: 8 }}>
                    {effectiveSimOutline.map((sec) => (
                      <div key={sec.section} className="outline-row">
                        <span className="outline-sec">{sec.section}</span>
                        <span className="outline-steps">{sec.steps.join(' → ')}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <textarea
              className="exam-textarea"
              placeholder={
                activeIsSmall
                  ? '在此开始限时默写正文（交卷后右侧会同步对照书信称呼/Notice/Minutes 格式头与落款，输入即自动计时）...'
                  : '在此开始考场限时写作（输入即自动开始计时）...'
              }
              value={draft}
              onChange={(e) => {
                if (!running && e.target.value.length > 0 && !result) setRunning(true);
                setDraft(e.target.value);
              }}
              spellCheck={false}
            />

            <div className="exam-footer-row">
              <span className="mission-meta tabular-nums" style={{ margin: 0 }}>
                当前已写 {wordCount} 词 · 建议目标 {activeIsSmall ? '100–130' : '150–200'} 词
              </span>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn-subtle" onClick={() => setShowRef((v) => !v)}>
                  {showRef ? '隐藏范文对照' : '直接看范文'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!draft.trim()}
                  onClick={handleSubmitExam}
                >
                  交卷并检测功能句还原度
                </button>
              </div>
            </div>
          </section>

          <aside className="sheet">
            <h2 className="sheet-section-title">批改诊断与范文对照</h2>
            {!result && !showRef ? (
              <p className="mission-meta" style={{ lineHeight: 1.7 }}>
                考场写作不求 100% 逐字默写整篇范文，只要把加粗的
                <strong style={{ color: 'var(--ink)' }}>功能句骨架</strong>
                零错误写稳，再填进题干里的图表/事件词，英语二作文就已经稳过及格线迈向高分档。写完后点击“交卷”立即诊断。
              </p>
            ) : (
              <div>
                {result && (
                  <div className="diff-panel" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none', marginBottom: 20 }}>
                    <div className="diff-scores tabular-nums">
                      <span style={{ color: result.functionalAccuracy >= 80 ? 'var(--ok)' : 'var(--warn)' }}>
                        功能句骨架命中率：{result.functionalAccuracy}%
                      </span>
                      <span>全文词汇匹配：{result.accuracy}%</span>
                    </div>
                    <div className="diff-tokens">
                      {result.tokens.map((tok, i) => (
                        <span
                          key={i}
                          className={`diff-tok ${tok.status}`}
                          title={
                            tok.status === 'synonym'
                              ? `等价同义替换（满分），原文为：${tok.expected}`
                              : tok.status === 'close'
                              ? `拼写接近，应为：${tok.expected}`
                              : undefined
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

                {showRef && (
                  <div style={{ borderTop: result ? '1px solid var(--border)' : 'none', paddingTop: result ? 18 : 0 }}>
                    <h3 style={{ margin: '0 0 12px', fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
                      {selectedEssay.category === 'template'
                        ? `通用模板参考对照${resolvedSimView.summaryLabel ? ` · ${resolvedSimView.summaryLabel}` : ''}（蓝色为必拿骨架）`
                        : '石雷鹏参考范文（蓝色为必拿功能句）'}
                    </h3>
                    {(effectiveSimEssay.title ||
                      effectiveSimEssay.date ||
                      effectiveSimEssay.salutation ||
                      (effectiveSimEssay.metaLines && effectiveSimEssay.metaLines.length > 0)) && (
                      <div
                        style={{
                          marginBottom: 14,
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--accent-soft)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700, marginBottom: 6 }}>
                          格式核对（小作文格式占 1–2 分，手写千万别漏！）
                        </div>
                        {effectiveSimEssay.title && (
                          <div className="essay-doc-title" style={{ marginBottom: 4, fontSize: '1rem' }}>
                            {effectiveSimEssay.title}
                          </div>
                        )}
                        {effectiveSimEssay.date && (
                          <div className="essay-doc-date" style={{ marginBottom: 4, fontSize: '0.9rem' }}>
                            {effectiveSimEssay.date}
                          </div>
                        )}
                        {effectiveSimEssay.salutation && (
                          <div className="essay-doc-salutation" style={{ marginBottom: 4, fontSize: '0.95rem' }}>
                            {effectiveSimEssay.salutation}
                          </div>
                        )}
                        {effectiveSimEssay.metaLines && effectiveSimEssay.metaLines.length > 0 && (
                          <div className="essay-meta-lines" style={{ margin: 0, fontSize: '0.9rem' }}>
                            {effectiveSimEssay.metaLines.map((line, idx) => (
                              <p key={idx} style={{ margin: '2px 0' }}>
                                {line.en}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {effectiveSimEssay.paragraphs.map((p, pi) => (
                      <p key={pi} className="essay-prose" style={{ fontSize: 'var(--text-body)', marginBottom: 14 }}>
                        {parseBoldSegments(p.en).map((seg, si) =>
                          seg.isFunctional ? (
                            <strong key={si} className="func-highlight">
                              {seg.text}
                            </strong>
                          ) : (
                            <React.Fragment key={si}>{seg.text}</React.Fragment>
                          )
                        )}
                      </p>
                    ))}
                    {(effectiveSimEssay.closing || effectiveSimEssay.signature) && (
                      <div className="essay-doc-signoff" style={{ marginTop: 10 }}>
                        {effectiveSimEssay.closing && <div>{effectiveSimEssay.closing}</div>}
                        {effectiveSimEssay.signature && <div>{effectiveSimEssay.signature}</div>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      {subTab === 'real' && (
        <div className="exam-grid">
          <section className="sheet">
            {/* Category Filter Pills for 10-Year Real Exams */}
            <div className="inline-slot-bar subtle" style={{ marginBottom: 12 }}>
              <div className="inline-slot-row" style={{ justifyContent: 'space-between' }}>
                <div className="inline-slot-pills" role="tablist" aria-label="真题题型筛选">
                  {(
                    [
                      { id: 'all', label: `全部近10年 (${REAL_PAST_EXAMS.length})` },
                      {
                        id: 'big',
                        label: `大作文 (${REAL_PAST_EXAMS.filter((r) => r.category === 'big').length})`,
                      },
                      {
                        id: 'small',
                        label: `小作文 (${REAL_PAST_EXAMS.filter((r) => r.category === 'small').length})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={realFilter === tab.id}
                      className={`inline-slot-pill ${realFilter === tab.id ? 'active' : ''}`}
                      onClick={() => {
                        setRealFilter(tab.id);
                        const nextList =
                          tab.id === 'all'
                            ? REAL_PAST_EXAMS
                            : REAL_PAST_EXAMS.filter((r) => r.category === tab.id);
                        if (nextList.length > 0 && !nextList.some((r) => r.id === realId)) {
                          setRealId(nextList[0].id);
                        }
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <button
                    type="button"
                    className="inline-slot-pill"
                    onClick={() => handleStepReal(-1)}
                    title="上一道真题"
                  >
                    <ChevronLeft size={14} />
                    上一题
                  </button>
                  <button
                    type="button"
                    className="inline-slot-pill"
                    onClick={() => handleStepReal(1)}
                    title="下一道真题"
                  >
                    下一题
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div className="exam-timer-bar">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <select
                  aria-label="选择历年真实考研真题"
                  className="btn-subtle"
                  value={selectedReal.id}
                  onChange={(e) => setRealId(e.target.value)}
                  style={{ maxWidth: '100%', width: 'min(360px, 100%)' }}
                >
                  {filteredRealExams.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.examLabel} · {item.title}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn-subtle" onClick={handleRandomPick}>
                  <Shuffle size={14} />
                  随机抽真题
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  className="timer-readout tabular-nums"
                  style={{ color: secondsLeft < 180 ? 'var(--err)' : 'var(--ink)' }}
                >
                  {formatClock(secondsLeft)}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setRunning((r) => !r)}
                  title={running ? '暂停计时' : '开始计时'}
                >
                  {running ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(defaultSeconds);
                  }}
                  title="重置计时"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            <p className="mission-meta" style={{ marginBottom: 8 }}>
              {selectedReal.examLabel} · {selectedReal.subtype}
            </p>
            <p className="directions-text">{selectedReal.directions}</p>
            <PromptVisual material={selectedReal.promptMaterial} essayId={selectedReal.id} />

            <textarea
              className="exam-textarea"
              placeholder="直接套用你背熟的「独属闭环通用模板」写这道真题（输入即自动开始计时）..."
              value={draft}
              onChange={(e) => {
                if (!running && e.target.value.length > 0 && !realChecked) setRunning(true);
                setDraft(e.target.value);
              }}
              spellCheck={false}
            />

            <div className="exam-footer-row">
              <span className="mission-meta tabular-nums" style={{ margin: 0 }}>
                当前已写 {wordCount} 词 · 目标 {selectedReal.category === 'small' ? '100–130' : '150–200'} 词
              </span>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn-subtle" onClick={() => setShowRef((v) => !v)}>
                  {showRef ? '隐藏通用模板套写示范' : '查看通用模板套写示范'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!draft.trim()}
                  onClick={() => {
                    setRunning(false);
                    setRealChecked(true);
                    setShowRef(true);
                  }}
                >
                  完成并核查骨架命中
                </button>
              </div>
            </div>
          </section>

          <aside className="sheet">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
              <h2 className="sheet-section-title" style={{ margin: 0 }}>本题安全词袋与防踩雷锦囊</h2>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setShowCheatSheet((v) => !v)}
              >
                {showCheatSheet ? '收起通用模板速查' : '速查通用模板骨架'}
              </button>
            </div>

            {showCheatSheet && (
              <div className="template-cheat-box">
                {selectedReal.category === 'big' ? (
                  <>
                    <p><strong>首段（静态/多选）：</strong>Given is a bar/pie chart, clearly illustrating [标题]. Overall, [A] ranks first at [X%], followed closely by [B] at [Y%]. By contrast, the figures for [C] and [D] stand at [Z%] and [W%] respectively.</p>
                    <p><strong>首段（动态/表格）：</strong>Given is a line chart/table, clearly illustrating the striking changes in [主题] from [年1] to [年2]. During this period, [A] rose steadily / more than doubled from [X] to [Y].</p>
                    <p><strong>二段（终极融合定稿）：</strong>What is presented above, apparently, reveals a noteworthy phenomenon concerning [主题词]. Then, what accounts for it? For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices. For another, the practical value of [主题词] should never be overlooked. To be specific, [主题词/代称] can not only help [人群] [动词好处1] but also enable them to [动词好处2], thus contributing to their overall well-being.</p>
                    <p><strong>三段（正负通杀首句 + 双主体建议）：</strong>In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration. On the one hand, [复数主体A] are supposed to offer stronger support and guidance for [主题词] (负面换 take effective measures to address [负面主题]). On the other hand, it is advisable for [主体B] to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.</p>
                  </>
                ) : (
                  <>
                    <p><strong>首段：</strong>It is so great to [收到/得知] / I hope everything is going well with you. I am writing for the purpose of [要点1] and [要点2].</p>
                    <p><strong>二段（4选2积木）：</strong>① 时间地点：`is scheduled to take place at ... in ... and last for ...; is characterized by ...` ② 计划建议：`it is advisable for ... to ...; are supposed to ..., and finally ...` ③ 感受排比：`I was deeply impressed by ...; can bring ... great opportunities to ..., arouse ... passion for ..., and help ...` ④ 询问详情：`Besides, I am quite curious to learn more about ..., such as ...`</p>
                    <p><strong>尾段：</strong>I am looking forward to hearing from you soon. Please let me know if you have any suggestions or questions.</p>
                  </>
                )}
              </div>
            )}
            <p
              style={{
                margin: '0 0 14px',
                padding: '10px 12px',
                backgroundColor: 'var(--warn-soft)',
                color: 'var(--ink)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-sm)',
                lineHeight: 1.6,
              }}
            >
              {selectedReal.antiPitfallTip}
            </p>

            <h3 style={{ margin: '0 0 8px', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
              本题零踩雷核心词伙（写作时可直接选用）
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
              {selectedReal.safeVocab.map((v) => (
                <div key={v.en} className="vocab-preview-item" style={{ borderBottomStyle: 'solid' }}>
                  <span className="vocab-term">{v.en}</span>
                  <span className="vocab-meaning">{v.zh}</span>
                </div>
              ))}
            </div>

            {realChecked && (
              <div style={{ marginBottom: 18, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                <h3 style={{ margin: '0 0 10px', fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
                  你的草稿功能句骨架自检（命中 {realSkeletonHits.filter((h) => h.hit).length}/{realSkeletonHits.length} 项）
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {realSkeletonHits.map((item) => (
                    <div
                      key={item.label}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 'var(--text-sm)',
                        color: item.hit ? 'var(--ok)' : 'var(--ink-muted)',
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>
                        {item.label}：{item.hit ? '已包含典型功能表达' : '建议补充衔接/功能句型'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showRef ? (
              <div style={{ paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                  <h3 style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
                    独属通用模板 · 本题套写完整示范（蓝字=必背骨架）
                  </h3>
                  <button type="button" className="text-link-btn" onClick={() => setShowRef(false)}>
                    收起示范
                  </button>
                </div>

                <div className="inline-slot-bar format-shell" style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-ink)', marginBottom: 6 }}>
                    ⚡ 套用配方：{selectedReal.templateRecipe}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {selectedReal.slotMap.map((slot) => (
                      <div key={slot.label} style={{ fontSize: '0.8rem', lineHeight: 1.5, color: 'var(--ink)' }}>
                        <strong style={{ color: 'var(--accent-ink)' }}>{slot.label}：</strong>
                        <span>{slot.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg)', border: '1px solid var(--border)' }}>
                  {selectedReal.templateModelEssay.title && (
                    <div className="essay-doc-title" style={{ marginBottom: 4, fontSize: '1rem' }}>
                      {selectedReal.templateModelEssay.title}
                    </div>
                  )}
                  {selectedReal.templateModelEssay.date && (
                    <div className="essay-doc-date" style={{ marginBottom: 4, fontSize: '0.9rem' }}>
                      {selectedReal.templateModelEssay.date}
                    </div>
                  )}
                  {selectedReal.templateModelEssay.salutation && (
                    <div className="essay-doc-salutation" style={{ marginBottom: 8, fontSize: '0.95rem' }}>
                      {selectedReal.templateModelEssay.salutation}
                    </div>
                  )}
                  {selectedReal.templateModelEssay.paragraphs.map((para, pi) => (
                    <p key={pi} className="essay-prose" style={{ fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 12 }}>
                      {parseBoldSegments(para).map((seg, si) =>
                        seg.isFunctional ? (
                          <strong key={si} className="func-highlight">
                            {seg.text}
                          </strong>
                        ) : (
                          <React.Fragment key={si}>{seg.text}</React.Fragment>
                        )
                      )}
                    </p>
                  ))}
                  {(selectedReal.templateModelEssay.closing || selectedReal.templateModelEssay.signature) && (
                    <div className="essay-doc-signoff" style={{ marginTop: 6, fontSize: '0.95rem' }}>
                      {selectedReal.templateModelEssay.closing && <div>{selectedReal.templateModelEssay.closing}</div>}
                      {selectedReal.templateModelEssay.signature && <div>{selectedReal.templateModelEssay.signature}</div>}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div style={{ paddingTop: 14, borderTop: '1px solid var(--border)', textAlign: 'center' }}>
                <button
                  type="button"
                  className="btn-subtle"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => setShowRef(true)}
                >
                  展开本题「通用模板 4 槽位 + 蓝字骨架完整示范文」
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {subTab === 'weak' && (
        <section className="sheet">
          {state.weakSentences.length === 0 ? (
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
              <h2 className="sheet-section-title">错句急救本目前是空的</h2>
              <p className="mission-meta" style={{ maxWidth: '48ch', margin: '8px auto 0' }}>
                在“20篇精背”或“30功能句”里遇到总背混、总拼错的段落和句子，点击“收入错句本”，它们就会自动汇总到这里集中消灭。
              </p>
            </div>
          ) : (
            <div>
              {state.weakSentences.map((item) => {
                const draftText = weakDrafts[item.id] || '';
                const res = weakResults[item.id];
                const rev = Boolean(weakRevealed[item.id]);
                return (
                  <div key={item.id} className="para-block">
                    <div className="para-header">
                      <span className="para-label">{item.sourceLabel}</span>
                      <div className="para-actions">
                        <button
                          type="button"
                          className="text-link-btn"
                          style={{ color: 'var(--err)' }}
                          onClick={() => onRemoveWeak(item.id)}
                        >
                          <Trash2 size={14} />
                          已攻克移出
                        </button>
                      </div>
                    </div>

                    <p className="recall-zh-cue">{item.zh}</p>

                    <textarea
                      className="dictation-textarea"
                      style={{ minHeight: 74 }}
                      placeholder="看中文默写这句英文..."
                      value={draftText}
                      onChange={(e) =>
                        setWeakDrafts((p) => ({ ...p, [item.id]: e.target.value }))
                      }
                      spellCheck={false}
                    />

                    <div className="recall-actions">
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => {
                          if (!draftText.trim()) return;
                          setWeakResults((p) => ({
                            ...p,
                            [item.id]: gradeDictation(draftText, item.en),
                          }));
                        }}
                      >
                        批改默写
                      </button>
                      <button
                        type="button"
                        className="btn-subtle"
                        onClick={() =>
                          setWeakRevealed((p) => ({ ...p, [item.id]: !p[item.id] }))
                        }
                      >
                        {rev ? '隐藏答案' : '查看原句'}
                      </button>
                    </div>

                    {res && (
                      <div className="diff-panel">
                        <div className="diff-scores tabular-nums">
                          <span>骨架准确率：{res.functionalAccuracy}%</span>
                          <span>全句匹配：{res.accuracy}%</span>
                        </div>
                        <div className="diff-tokens">
                          {res.tokens.map((tok, ti) => (
                            <span
                              key={ti}
                              className={`diff-tok ${tok.status}`}
                              title={
                                tok.status === 'synonym'
                                  ? `等价同义替换（满分），原文为：${tok.expected}`
                                  : tok.status === 'close'
                                  ? `拼写接近，应为：${tok.expected}`
                                  : undefined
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

                    {rev && (
                      <p className="essay-prose" style={{ marginTop: 12, fontSize: 'var(--text-body)' }}>
                        {stripBold(item.en)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
