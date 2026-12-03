import React from 'react';
import { Check } from 'lucide-react';
import { CourseDataset, UserState } from '../types';
import { BOOSTER_VOCAB_CATEGORIES } from '../data/boosterPack';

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
  const [selectedCat, setSelectedCat] = React.useState<number>(0);
  const [maskMode, setMaskMode] = React.useState<'both' | 'hide-en' | 'hide-zh'>('both');
  const [search, setSearch] = React.useState('');
  const [revealedCards, setRevealedCards] = React.useState<Record<string, boolean>>({});

  const allCategories = React.useMemo(
    () => [...dataset.vocabCategories, ...BOOSTER_VOCAB_CATEGORIES],
    [dataset.vocabCategories]
  );

  const visibleCategories = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCategories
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
  }, [allCategories, selectedCat, search]);

  const totalCount = allCategories.reduce(
    (acc, c) => acc + c.subgroups.reduce((s, g) => s + g.items.length, 0),
    0
  );
  const masteredCount = Object.values(state.vocabMastered).filter(Boolean).length;

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">写作高频词伙库与考场安全词补丁</h1>
          <p className="page-subtitle">
            完整收录石雷鹏原书 7 大主题词伙，并融合经语法审校的“动态倍数精度表达”与“近三年热点安全词及上位词兜底表”。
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
            <option value={0}>全部 9 大主题（含 2 组精华补丁）</option>
            {allCategories.map((c) => (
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
                          {mastered && <Check size={15} color="var(--ok)" style={{ flexShrink: 0 }} />}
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
