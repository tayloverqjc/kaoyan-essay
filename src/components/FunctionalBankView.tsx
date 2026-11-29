import React from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Copy,
  Plus,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { CourseDataset, MasteryLevel, UserState } from '../types';
import { parseBoldSegments, stripBold } from '../utils/textParser';
import { isSpeechSupported, speakText } from '../utils/speech';

interface FunctionalBankViewProps {
  dataset: CourseDataset;
  state: UserState;
  onRateFunc: (key: string, level: MasteryLevel) => void;
  onToggleWeak: (id: string, sourceLabel: string, en: string, zh: string) => void;
}

interface AssembledSlot {
  key: string;
  category: string;
  en: string;
  zh: string;
}

export const FunctionalBankView: React.FC<FunctionalBankViewProps> = ({
  dataset,
  state,
  onRateFunc,
  onToggleWeak,
}) => {
  const [section, setSection] = React.useState<'small' | 'big'>('big');
  const [drillMode, setDrillMode] = React.useState<'full' | 'cloze' | 'blind'>('full');
  const [search, setSearch] = React.useState('');
  const [revealed, setRevealed] = React.useState<Record<string, boolean>>({});
  const [assembled, setAssembled] = React.useState<Record<'small' | 'big', AssembledSlot[]>>({
    small: [],
    big: [],
  });
  const [copied, setCopied] = React.useState(false);

  const groups = section === 'small' ? dataset.functionalBank.small : dataset.functionalBank.big;

  const filteredGroups = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        sentences: g.sentences.filter(
          (s) =>
            g.category.toLowerCase().includes(q) ||
            s.en.toLowerCase().includes(q) ||
            s.zh.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.sentences.length > 0);
  }, [groups, search]);

  const totalCount = groups.reduce((acc, g) => acc + g.sentences.length, 0);
  const masteredCount = groups.reduce(
    (acc, g) =>
      acc +
      g.sentences.filter((_, idx) => state.funcProgress[`${section}-${g.groupNumber}-${idx}`] === 'mastered')
        .length,
    0
  );

  const activeSlots = assembled[section];

  const handleAddSlot = (slot: AssembledSlot) => {
    setAssembled((prev) => {
      const list = prev[section];
      if (list.some((item) => item.key === slot.key)) return prev;
      return { ...prev, [section]: [...list, slot] };
    });
  };

  const handleRemoveSlot = (key: string) => {
    setAssembled((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.key !== key),
    }));
  };

  const handleLoadPreset = () => {
    const pickIndices =
      section === 'small'
        ? [0, 1, 2, 4, Math.max(0, groups.length - 1)]
        : [0, 2, 5, 7, Math.max(0, groups.length - 2)];

    const chosen: AssembledSlot[] = [];
    const seen = new Set<number>();
    for (const gi of pickIndices) {
      if (seen.has(gi) || !groups[gi] || !groups[gi].sentences.length) continue;
      seen.add(gi);
      const g = groups[gi];
      const s = g.sentences[0];
      chosen.push({
        key: `${section}-${g.groupNumber}-0`,
        category: g.category,
        en: s.en,
        zh: s.zh,
      });
    }
    setAssembled((prev) => ({ ...prev, [section]: chosen }));
  };

  const handleCopyTemplate = () => {
    const text = activeSlots.map((s) => stripBold(s.en)).join('\n\n');
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">万能功能句库与考场模板拼装</h1>
          <p className="page-subtitle">
            全书 20 篇范文的底层骨架都在这里。先背熟这 {totalCount} 句，换任何陌生考题都能稳妥搭出三段结构。
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="功能句分类">
          <button
            type="button"
            role="tab"
            aria-selected={section === 'small'}
            className={`segmented-item ${section === 'small' ? 'active' : ''}`}
            onClick={() => {
              setSection('small');
              setRevealed({});
            }}
          >
            小作文功能句（{dataset.functionalBank.small.reduce((a, g) => a + g.sentences.length, 0)}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'big'}
            className={`segmented-item ${section === 'big' ? 'active' : ''}`}
            onClick={() => {
              setSection('big');
              setRevealed({});
            }}
          >
            大作文功能句（{dataset.functionalBank.big.reduce((a, g) => a + g.sentences.length, 0)}）
          </button>
        </div>
      </header>

      <div className="vocab-toolbar">
        <div className="segmented" role="tablist" aria-label="功能句训练模式">
          {(
            [
              ['full', '完整精读'],
              ['cloze', '遮住加粗骨架'],
              ['blind', '看中文背英文'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={drillMode === mode}
              className={`segmented-item ${drillMode === mode ? 'active' : ''}`}
              onClick={() => {
                setDrillMode(mode);
                setRevealed({});
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <span className="mission-meta tabular-nums" style={{ margin: 0 }}>
            当前板块已熟练：{masteredCount} / {totalCount}
          </span>
          <input
            type="search"
            className="search-input"
            style={{ width: 230 }}
            placeholder="搜索场景（如 原因 / 建议 / 道歉）..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="func-layout">
        <section className="sheet">
          {filteredGroups.map((group) => (
            <div key={group.groupNumber} className="func-group-block">
              <h2 className="func-group-title tabular-nums">
                {group.groupNumber}. {group.category}
              </h2>

              {group.sentences.map((sent, idx) => {
                const key = `${section}-${group.groupNumber}-${idx}`;
                const isMastered = state.funcProgress[key] === 'mastered';
                const isRevealed = Boolean(revealed[key]);
                const weakId = `func-${key}`;
                const isWeak = state.weakSentences.some((w) => w.id === weakId);
                const inTemplate = activeSlots.some((s) => s.key === key);

                return (
                  <div key={key} className="func-sent-row">
                    {drillMode === 'blind' && !isRevealed ? (
                      <button
                        type="button"
                        className="cloze-blank"
                        style={{ textAlign: 'left', padding: '8px 12px', borderRadius: 6 }}
                        onClick={() => setRevealed((p) => ({ ...p, [key]: true }))}
                      >
                        先口头翻译下方中文，点击核对标准英文功能句
                      </button>
                    ) : (
                      <div className="func-sent-en">
                        {parseBoldSegments(sent.en).map((seg, si) => {
                          if (!seg.isFunctional) {
                            return <React.Fragment key={si}>{seg.text}</React.Fragment>;
                          }
                          if (drillMode === 'cloze' && !isRevealed) {
                            const words = seg.text.trim().split(/\s+/).filter(Boolean).length;
                            return (
                              <button
                                key={si}
                                type="button"
                                className="cloze-blank"
                                onClick={() => setRevealed((p) => ({ ...p, [key]: true }))}
                              >
                                {seg.text.trim().slice(0, 1)}…（{words}词）
                              </button>
                            );
                          }
                          return (
                            <strong key={si} className="func-highlight">
                              {seg.text}
                            </strong>
                          );
                        })}
                      </div>
                    )}

                    <div className="func-sent-zh">{sent.zh}</div>
                    {sent.note && (
                      <div style={{ fontSize: '0.8125rem', color: 'var(--accent)' }}>
                        原书提示：{sent.note}
                      </div>
                    )}

                    <div className="func-sent-controls">
                      {isSpeechSupported() && (
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={() => speakText(sent.en, { rate: state.speechRate })}
                        >
                          <Volume2 size={14} />
                          听发音
                        </button>
                      )}
                      <button
                        type="button"
                        className="text-link-btn"
                        style={{ color: isMastered ? 'var(--ok)' : 'var(--ink-muted)' }}
                        onClick={() => onRateFunc(key, isMastered ? 'fuzzy' : 'mastered')}
                      >
                        <Check size={14} />
                        {isMastered ? '已背熟' : '标记已熟'}
                      </button>
                      <button
                        type="button"
                        className="text-link-btn"
                        style={{ color: inTemplate ? 'var(--ok)' : 'var(--accent)' }}
                        onClick={() =>
                          inTemplate
                            ? handleRemoveSlot(key)
                            : handleAddSlot({
                                key,
                                category: group.category,
                                en: sent.en,
                                zh: sent.zh,
                              })
                        }
                      >
                        <Plus size={14} />
                        {inTemplate ? '已装入右侧模板' : '装入我的模板'}
                      </button>
                      <button
                        type="button"
                        className="text-link-btn"
                        style={{ color: isWeak ? 'var(--ok)' : 'var(--ink-muted)' }}
                        onClick={() =>
                          onToggleWeak(
                            weakId,
                            `${section === 'small' ? '小作文' : '大作文'}功能句 · ${group.category}`,
                            sent.en,
                            sent.zh
                          )
                        }
                      >
                        {isWeak ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
                        {isWeak ? '已在错句本' : '错句本'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </section>

        {/* Sticky Personal Template Assembler */}
        <aside className="sheet assembler-sticky">
          <h2 className="sheet-section-title">
            专属{section === 'small' ? '小作文' : '大作文'}保底模板拼装台
          </h2>
          <p className="mission-meta" style={{ lineHeight: 1.6 }}>
            从左侧挑选你最顺口的功能句装入下方，考前最后 48 小时只需反复默写这一套专属保底骨架。
          </p>

          <button type="button" className="btn-subtle" style={{ width: '100%' }} onClick={handleLoadPreset}>
            <Sparkles size={15} />
            一键载入石雷鹏推荐保底骨架
          </button>

          <div className="assembler-preview">
            {activeSlots.length === 0 ? (
              <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                还没有装入句子。点击左侧任意功能句的“装入我的模板”，或点击上方按钮一键载入推荐骨架。
              </p>
            ) : (
              activeSlots.map((slot) => (
                <div key={slot.key} className="assembler-slot">
                  <div className="assembler-slot-label">
                    <span>{slot.category}</span>
                    <button
                      type="button"
                      style={{ border: 'none', background: 'none', color: 'var(--ink-muted)', padding: 0 }}
                      onClick={() => handleRemoveSlot(slot.key)}
                      title="移除本句"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <div>
                    {parseBoldSegments(slot.en).map((seg, idx) =>
                      seg.isFunctional ? (
                        <strong key={idx} className="func-highlight">
                          {seg.text}
                        </strong>
                      ) : (
                        <React.Fragment key={idx}>{seg.text}</React.Fragment>
                      )
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn-primary"
              style={{ flex: 1 }}
              disabled={activeSlots.length === 0}
              onClick={handleCopyTemplate}
            >
              <Copy size={15} />
              {copied ? '已复制到剪贴板' : '复制我的模板'}
            </button>
            {activeSlots.length > 0 && isSpeechSupported() && (
              <button
                type="button"
                className="btn-subtle"
                onClick={() =>
                  speakText(activeSlots.map((s) => s.en).join(' '), { rate: state.speechRate })
                }
              >
                <Volume2 size={15} />
                朗读
              </button>
            )}
            {activeSlots.length > 0 && (
              <button
                type="button"
                className="btn-subtle"
                onClick={() => setAssembled((prev) => ({ ...prev, [section]: [] }))}
              >
                清空
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
