import React from 'react';
import { Check, Volume2 } from 'lucide-react';
import { CourseDataset, UserState } from '../types';
import { isSpeechSupported, speakText } from '../utils/speech';

interface VocabBankViewProps {
  dataset: CourseDataset;
  state: UserState;
  onToggleVocab: (key: string) => void;
}

export const VocabBankView: React.FC<VocabBankViewProps> = ({
  dataset,
  state,
  onToggleVocab,
}) => {
  const [selectedCat, setSelectedCat] = React.useState<number>(0); // 0 = all
  const [maskMode, setMaskMode] = React.useState<'both' | 'hide-en' | 'hide-zh'>('both');
  const [search, setSearch] = React.useState('');
  const [revealedCards, setRevealedCards] = React.useState<Record<string, boolean>>({});

  const visibleCategories = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return dataset.vocabCategories
      .filter((c) => selectedCat === 0 || c.number === selectedCat)
      .map((cat) => ({
        ...cat,
        subgroups: cat.subgroups
          .map((sub) => ({
            ...sub,
            items: sub.items.filter(
              (item) =>
                !q ||
                item.en.toLowerCase().includes(q) ||
                item.zh.toLowerCase().includes(q) ||
                cat.title.toLowerCase().includes(q)
            ),
          }))
          .filter((sub) => sub.items.length > 0),
      }))
      .filter((cat) => cat.subgroups.length > 0);
  }, [dataset.vocabCategories, selectedCat, search]);

  const totalCount = dataset.vocabCategories.reduce(
    (acc, c) => acc + c.subgroups.reduce((s, g) => s + g.items.length, 0),
    0
  );
  const masteredCount = Object.values(state.vocabMastered).filter(Boolean).length;

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">第四章 · 写作高频词汇与词伙替换库</h1>
          <p className="page-subtitle">
            按考场 7 大高频话题归类整理。切换“遮英文自测”做碎片时间闪卡抽背，避免全篇用词千篇一律。
          </p>
        </div>
        <span className="mission-meta tabular-nums" style={{ margin: 0, fontWeight: 600 }}>
          已掌握 {masteredCount} / {totalCount} 条高频表达
        </span>
      </header>

      <div className="vocab-toolbar">
        <div className="segmented" role="tablist" aria-label="词伙测试模式">
          {(
            [
              ['both', '双语对照'],
              ['hide-en', '遮英文自测'],
              ['hide-zh', '遮中文自测'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={maskMode === mode}
              className={`segmented-item ${maskMode === mode ? 'active' : ''}`}
              onClick={() => {
                setMaskMode(mode);
                setRevealedCards({});
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <select
            aria-label="按主题筛选词伙"
            className="btn-subtle"
            value={selectedCat}
            onChange={(e) => setSelectedCat(Number(e.target.value))}
          >
            <option value={0}>全部 7 大主题</option>
            {dataset.vocabCategories.map((c) => (
              <option key={c.number} value={c.number}>
                0{c.number} {c.title}
              </option>
            ))}
          </select>

          <input
            type="search"
            className="search-input"
            style={{ width: 220 }}
            placeholder="搜索中文或英文词伙..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="sheet">
        {visibleCategories.map((cat) => (
          <div key={cat.number} className="vocab-cat-section">
            <h2 className="sheet-section-title tabular-nums">
              0{cat.number} {cat.title}
            </h2>

            {cat.subgroups.map((sub, si) => (
              <div key={`${cat.number}-${si}`}>
                {sub.subtitle && <h3 className="vocab-subgroup-title">{sub.subtitle}</h3>}
                <div className="vocab-cards-grid">
                  {sub.items.map((item, ii) => {
                    const key = `v-${cat.number}-${si}-${ii}`;
                    const mastered = Boolean(state.vocabMastered[key]);
                    const isRev = Boolean(revealedCards[key]);
                    const hideEn = maskMode === 'hide-en' && !isRev;
                    const hideZh = maskMode === 'hide-zh' && !isRev;

                    return (
                      <div
                        key={key}
                        className={`vocab-row-btn ${mastered ? 'mastered' : ''}`}
                        onClick={() => {
                          if (maskMode !== 'both' && !isRev) {
                            setRevealedCards((p) => ({ ...p, [key]: true }));
                          } else {
                            onToggleVocab(key);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (maskMode !== 'both' && !isRev) {
                              setRevealedCards((p) => ({ ...p, [key]: true }));
                            } else {
                              onToggleVocab(key);
                            }
                          }
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                          <span className={`expr-en ${hideEn ? 'vocab-masked' : ''}`}>
                            {item.en}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                            {isSpeechSupported() && (
                              <button
                                type="button"
                                style={{ border: 'none', background: 'none', color: 'var(--ink-muted)', padding: 2 }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakText(item.en, { rate: state.speechRate });
                                }}
                                title="朗读发音"
                              >
                                <Volume2 size={14} />
                              </button>
                            )}
                            {mastered && <Check size={15} color="var(--ok)" />}
                          </div>
                        </div>
                        <span className={`expr-zh ${hideZh ? 'vocab-masked' : ''}`}>
                          {item.zh}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
};
