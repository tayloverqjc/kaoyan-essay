import React from 'react';
import { Pause, Play, RotateCcw, Shuffle, Trash2, Volume2 } from 'lucide-react';
import { CourseDataset, EssayItem, UserState } from '../types';
import { DictationResult, gradeDictation, parseBoldSegments, stripBold } from '../utils/textParser';
import { isSpeechSupported, speakText } from '../utils/speech';
import { PromptVisual } from './PromptVisual';

interface ExamSimViewProps {
  dataset: CourseDataset;
  state: UserState;
  onRecordScore: (essayId: string, score: number) => void;
  onRemoveWeak: (id: string) => void;
}

export const ExamSimView: React.FC<ExamSimViewProps> = ({
  dataset,
  state,
  onRecordScore,
  onRemoveWeak,
}) => {
  const [subTab, setSubTab] = React.useState<'sim' | 'weak'>('sim');
  const [essayId, setEssayId] = React.useState<string>(dataset.essays[0]?.id || 'small-01');
  const [draft, setDraft] = React.useState('');
  const [showOutlineHint, setShowOutlineHint] = React.useState(false);
  const [showRef, setShowRef] = React.useState(false);
  const [result, setResult] = React.useState<DictationResult | null>(null);

  // Timer state
  const selectedEssay: EssayItem = React.useMemo(
    () => dataset.essays.find((e) => e.id === essayId) || dataset.essays[0],
    [dataset.essays, essayId]
  );
  const defaultSeconds = selectedEssay.category === 'small' ? 15 * 60 : 25 * 60;
  const [secondsLeft, setSecondsLeft] = React.useState(defaultSeconds);
  const [running, setRunning] = React.useState(false);

  // Weak sentence dictation state
  const [weakDrafts, setWeakDrafts] = React.useState<Record<string, string>>({});
  const [weakResults, setWeakResults] = React.useState<Record<string, DictationResult>>({});
  const [weakRevealed, setWeakRevealed] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setSecondsLeft(selectedEssay.category === 'small' ? 15 * 60 : 25 * 60);
    setRunning(false);
    setDraft('');
    setResult(null);
    setShowRef(false);
    setShowOutlineHint(false);
  }, [selectedEssay.id, selectedEssay.category]);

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

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleRandomPick = (cat?: 'small' | 'big') => {
    const pool = cat ? dataset.essays.filter((e) => e.category === cat) : dataset.essays;
    if (!pool.length) return;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setEssayId(next.id);
  };

  const handleSubmitExam = () => {
    setRunning(false);
    const fullTarget = selectedEssay.essay.paragraphs.map((p) => p.en).join(' ');
    const graded = gradeDictation(draft, fullTarget);
    setResult(graded);
    setShowRef(true);
    onRecordScore(selectedEssay.id, graded.functionalAccuracy);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">考场限时仿真默写与错句急救本</h1>
          <p className="page-subtitle">
            在真实倒计时下不看范文手打一遍，系统自动核查你的功能句骨架还原度与逐词拼写。
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="实战与错句切换">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'sim'}
            className={`segmented-item ${subTab === 'sim' ? 'active' : ''}`}
            onClick={() => setSubTab('sim')}
          >
            限时仿真默写
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'weak'}
            className={`segmented-item ${subTab === 'weak' ? 'active' : ''}`}
            onClick={() => setSubTab('weak')}
          >
            错句急救本（{state.weakSentences.length}）
          </button>
        </div>
      </header>

      {subTab === 'sim' ? (
        <div className="exam-grid">
          <section className="sheet">
            <div className="exam-timer-bar">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <select
                  aria-label="选择模拟默写题目"
                  className="btn-subtle"
                  value={essayId}
                  onChange={(e) => setEssayId(e.target.value)}
                  style={{ maxWidth: 320 }}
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
                <button type="button" className="btn-subtle" onClick={() => handleRandomPick()}>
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

            <p className="directions-text">{selectedEssay.directions}</p>
            <PromptVisual material={selectedEssay.promptMaterial} essayId={selectedEssay.id} />

            {selectedEssay.outline.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => setShowOutlineHint((v) => !v)}
                >
                  {showOutlineHint ? '隐藏快速构思提示' : '卡壳了？查看石雷鹏快速构思路线'}
                </button>
                {showOutlineHint && (
                  <div className="outline-list" style={{ marginTop: 8 }}>
                    {selectedEssay.outline.map((sec) => (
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
              placeholder="在此开始考场限时写作（输入即自动开始计时）..."
              value={draft}
              onChange={(e) => {
                if (!running && e.target.value.length > 0 && !result) setRunning(true);
                setDraft(e.target.value);
              }}
              spellCheck={false}
            />

            <div className="exam-footer-row">
              <span className="mission-meta tabular-nums" style={{ margin: 0 }}>
                当前已写 {wordCount} 词 · 建议目标 {selectedEssay.category === 'small' ? '100–130' : '150–200'} 词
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
                        <span key={i} className={`diff-tok ${tok.status}`}>
                          {tok.status === 'close' ? `${tok.word}→${tok.expected}` : tok.word}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {showRef && (
                  <div style={{ borderTop: result ? '1px solid var(--border)' : 'none', paddingTop: result ? 18 : 0 }}>
                    <h3 style={{ margin: '0 0 12px', fontSize: 'var(--text-sm)', color: 'var(--accent)' }}>
                      石雷鹏参考范文（蓝色为必拿功能句）
                    </h3>
                    {selectedEssay.essay.paragraphs.map((p, pi) => (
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
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      ) : (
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
                        {isSpeechSupported() && (
                          <button
                            type="button"
                            className="text-link-btn"
                            onClick={() => speakText(item.en, { rate: state.speechRate })}
                          >
                            <Volume2 size={14} />
                            听发音
                          </button>
                        )}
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
                            <span key={ti} className={`diff-tok ${tok.status}`}>
                              {tok.status === 'close' ? `${tok.word}→${tok.expected}` : tok.word}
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
