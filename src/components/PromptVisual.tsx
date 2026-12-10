import React from 'react';
import { ChartSeries, PromptMaterial } from '../types';

interface PromptVisualProps {
  material: PromptMaterial;
  essayId: string;
}

const SERIES_COLORS = ['var(--accent)', 'var(--ok)', '#64748B', '#D97706'];

function BarChartSvg({ series, unit }: { series: ChartSeries[]; unit?: string }) {
  if (!series.length || !series[0].data.length) return null;
  const labels = series[0].data.map((d) => d.label);
  const allVals = series.flatMap((s) => s.data.map((d) => d.value));
  const maxVal = Math.max(...allVals, 1);
  const niceMax = maxVal <= 100 && maxVal > 50 ? 100 : Math.ceil(maxVal * 1.18);

  const width = 520;
  const height = 240;
  const pad = { top: 28, right: 20, bottom: 44, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const groupW = plotW / labels.length;
  const barGap = 4;
  const barW = Math.min(34, (groupW * 0.68 - barGap * (series.length - 1)) / series.length);

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(niceMax * t));

  return (
    <div className="chart-svg-wrap">
      {series.length > 1 && (
        <div className="chart-legend">
          {series.map((s, idx) => (
            <span key={s.name} className="chart-legend-item">
              <span
                className="chart-legend-swatch"
                style={{ backgroundColor: SERIES_COLORS[idx % SERIES_COLORS.length] }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="统计柱状图">
        {ticks.map((tick) => {
          const y = pad.top + plotH - (tick / niceMax) * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeDasharray={tick === 0 ? undefined : '3 3'}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--ink-muted)"
              >
                {tick}
                {unit?.includes('%') || series[0].data[0].display?.includes('%') ? '%' : ''}
              </text>
            </g>
          );
        })}

        {labels.map((label, gi) => {
          const groupCenter = pad.left + gi * groupW + groupW / 2;
          const totalBarsW = series.length * barW + (series.length - 1) * barGap;
          const startX = groupCenter - totalBarsW / 2;

          return (
            <g key={label}>
              {series.map((s, si) => {
                const pt = s.data[gi];
                if (!pt) return null;
                const bh = Math.max(2, (pt.value / niceMax) * plotH);
                const x = startX + si * (barW + barGap);
                const y = pad.top + plotH - bh;
                return (
                  <g key={`${label}-${si}`}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={bh}
                      rx={3}
                      fill={SERIES_COLORS[si % SERIES_COLORS.length]}
                      opacity={si === 0 ? 0.92 : 0.78}
                    />
                    <text
                      x={x + barW / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="var(--ink)"
                    >
                      {pt.display || pt.value}
                    </text>
                  </g>
                );
              })}
              <text
                x={groupCenter}
                y={height - 14}
                textAnchor="middle"
                fontSize="11.5"
                fill="var(--ink-secondary)"
              >
                {label.length > 9 ? label.slice(0, 8) + '…' : label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function LineChartSvg({ series, unit }: { series: ChartSeries[]; unit?: string }) {
  if (!series.length || !series[0].data.length) return null;
  const labels = series[0].data.map((d) => d.label);
  const allVals = series.flatMap((s) => s.data.map((d) => d.value));
  const maxVal = Math.max(...allVals, 1);
  const minVal = Math.min(...allVals, 0);
  const yMin = minVal > 30 ? Math.floor((minVal - 10) / 10) * 10 : 0;
  const yMax = Math.ceil((maxVal * 1.15) / 5) * 5;
  const span = Math.max(yMax - yMin, 1);

  const width = 520;
  const height = 235;
  const pad = { top: 28, right: 26, bottom: 40, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const getX = (i: number) =>
    labels.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (labels.length - 1)) * plotW;
  const getY = (v: number) => pad.top + plotH - ((v - yMin) / span) * plotH;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(yMin + span * t));
  const isPct = Boolean(unit?.includes('%') || series[0].data[0].display?.includes('%'));

  return (
    <div className="chart-svg-wrap">
      {series.length > 1 && (
        <div className="chart-legend">
          {series.map((s, idx) => (
            <span key={s.name} className="chart-legend-item">
              <span
                className="chart-legend-swatch"
                style={{ backgroundColor: SERIES_COLORS[idx % SERIES_COLORS.length] }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="趋势折线图">
        {ticks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeDasharray={tick === yMin ? undefined : '3 3'}
              />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fontSize="11" fill="var(--ink-muted)">
                {tick}
                {isPct ? '%' : ''}
              </text>
            </g>
          );
        })}

        {series.map((s, si) => {
          const color = SERIES_COLORS[si % SERIES_COLORS.length];
          const pathD = s.data
            .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.value).toFixed(1)}`)
            .join(' ');
          return (
            <g key={s.name}>
              <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
              {s.data.map((pt, i) => {
                const cx = getX(i);
                const cy = getY(pt.value);
                return (
                  <g key={`${s.name}-${i}`}>
                    <circle cx={cx} cy={cy} r="4" fill="var(--surface)" stroke={color} strokeWidth="2.4" />
                    <text
                      x={cx}
                      y={cy - 10}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="var(--ink)"
                    >
                      {pt.display || pt.value}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {labels.map((label, i) => (
          <text
            key={label}
            x={getX(i)}
            y={height - 12}
            textAnchor="middle"
            fontSize="11.5"
            fill="var(--ink-secondary)"
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

function PieChartSvg({ series }: { series: ChartSeries[] }) {
  if (!series.length || !series[0].data.length) return null;
  const items = series[0].data;
  const total = items.reduce((acc, d) => acc + d.value, 0) || 1;
  const palette = ['#1D4ED8', '#0F766E', '#475569', '#D97706', '#6366F1', '#94A3B8'];

  let cumulative = 0;
  const r = 74;
  const cx = 92;
  const cy = 92;

  const slices = items.map((item, idx) => {
    const startAngle = (cumulative / total) * Math.PI * 2 - Math.PI / 2;
    cumulative += item.value;
    const endAngle = (cumulative / total) * Math.PI * 2 - Math.PI / 2;
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
    return { ...item, d, color: palette[idx % palette.length] };
  });

  return (
    <div className="pie-layout">
      <svg viewBox="0 0 184 184" className="pie-svg" role="img" aria-label="占比饼图">
        {slices.map((s) => (
          <path key={s.label} d={s.d} fill={s.color} stroke="var(--surface)" strokeWidth="2" />
        ))}
        <circle cx={cx} cy={cy} r="32" fill="var(--surface)" />
      </svg>
      <ul className="pie-legend-list">
        {slices.map((s) => (
          <li key={s.label} className="pie-legend-row">
            <span className="chart-legend-swatch" style={{ backgroundColor: s.color }} />
            <span className="pie-legend-label">{s.label}</span>
            <span className="pie-legend-val tabular-nums">{s.display || `${s.value}%`}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const PromptVisual: React.FC<PromptVisualProps> = ({ material, essayId }) => {
  const [showExcerptZh, setShowExcerptZh] = React.useState(false);

  if (!material || material.type === 'none') return null;

  const hasChart = Boolean(material.chartSeries && material.chartSeries.length > 0);
  const hasTable = Boolean(material.tableHeaders && material.tableHeaders.length > 0);
  const pictureSrc =
    material.pictureUrl ||
    (['big-07', 'big-08', 'big-09'].includes(essayId) ? `./prompts/${essayId}.png` : undefined);

  // Detect whether chart in picture_and_chart is line or bar (big-08 is line, big-07 is bar)
  const useLineInCombo = essayId === 'big-08';

  return (
    <div className="prompt-visual">
      {material.title && (
        <div className="prompt-visual-head">
          <span className="prompt-visual-title">{material.title}</span>
          {material.unit && <span className="prompt-visual-unit">{material.unit}</span>}
        </div>
      )}

      {material.type === 'excerpt' && material.excerptEn && (
        <div className="excerpt-box">
          <p className="excerpt-en">{material.excerptEn}</p>
          {material.excerptZh && (
            <div className="excerpt-zh-toggle-wrap">
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setShowExcerptZh((v) => !v)}
              >
                {showExcerptZh ? '收起材料译文' : '对照材料中文译文'}
              </button>
              {showExcerptZh && <p className="excerpt-zh">{material.excerptZh}</p>}
            </div>
          )}
        </div>
      )}

      {material.type === 'table' && hasTable && (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                {material.tableHeaders!.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(material.tableRows || []).map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className={ci === 0 ? 'cell-label' : 'tabular-nums'}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {material.type === 'email' && (material.emailText || material.excerptEn) && (
        <div className="excerpt-box">
          {material.salutation && (
            <p className="excerpt-en" style={{ marginBottom: 8 }}>
              {material.salutation}
            </p>
          )}
          <p className="excerpt-en" style={{ whiteSpace: 'pre-line' }}>
            {material.emailText || material.excerptEn}
          </p>
          {(material.closing || material.signature) && (
            <p className="excerpt-en" style={{ textAlign: 'right', marginTop: 8 }}>
              {material.closing}
              {material.closing && material.signature ? <br /> : null}
              {material.signature}
            </p>
          )}
        </div>
      )}

      {material.type === 'dual_chart' && hasChart && (
        <div className="combo-visual-grid">
          {material.chartSeries!.map((singleSeries, idx) => (
            <div key={singleSeries.name || idx}>
              <div className="prompt-visual-head" style={{ marginBottom: 6 }}>
                <span className="prompt-visual-title">{singleSeries.name}</span>
                {singleSeries.unit && <span className="prompt-visual-unit">{singleSeries.unit}</span>}
              </div>
              {singleSeries.chartType === 'pie_chart' ? (
                <PieChartSvg series={[singleSeries]} />
              ) : singleSeries.chartType === 'line_chart' ? (
                <LineChartSvg series={[singleSeries]} unit={singleSeries.unit} />
              ) : (
                <BarChartSvg series={[singleSeries]} unit={singleSeries.unit} />
              )}
            </div>
          ))}
        </div>
      )}

      {material.type === 'bar_chart' && hasChart && (
        <BarChartSvg series={material.chartSeries!} unit={material.unit} />
      )}

      {material.type === 'line_chart' && hasChart && (
        <LineChartSvg series={material.chartSeries!} unit={material.unit} />
      )}

      {material.type === 'pie_chart' && hasChart && <PieChartSvg series={material.chartSeries!} />}

      {material.type === 'picture' && pictureSrc && (
        <figure className="prompt-picture-figure">
          <img src={pictureSrc} alt={material.pictureDescription || material.title || '题目图画'} />
          {material.pictureDescription && (
            <figcaption className="prompt-caption">{material.pictureDescription}</figcaption>
          )}
        </figure>
      )}

      {material.type === 'picture' && !pictureSrc && material.pictureDescription && (
        <div className="excerpt-box">
          <p className="excerpt-en" style={{ fontStyle: 'normal' }}>
            {material.pictureDescription}
          </p>
        </div>
      )}

      {material.type === 'picture_and_chart' && (
        <div className="combo-visual-grid">
          {pictureSrc && (
            <figure className="prompt-picture-figure">
              <img src={pictureSrc} alt={material.pictureDescription || '题目图画'} />
            </figure>
          )}
          {hasChart &&
            (useLineInCombo ? (
              <LineChartSvg series={material.chartSeries!} unit={material.unit} />
            ) : (
              <BarChartSvg series={material.chartSeries!} unit={material.unit} />
            ))}
        </div>
      )}

      {material.note && <p className="prompt-note">{material.note}</p>}
    </div>
  );
};
