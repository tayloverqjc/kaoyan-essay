import React from 'react';
import { Printer, X } from 'lucide-react';
import { EssayItem } from '../types';
import {
  TrapWordInfo,
  parseBoldSegments,
  stripBold,
} from '../utils/textParser';

interface PrintWorksheetProps {
  essay: EssayItem;
  trapWords: TrapWordInfo[];
  onClose: () => void;
}

type PrintLayout = 'cloze' | 'blind';

export const PrintWorksheet: React.FC<PrintWorksheetProps> = ({
  essay,
  trapWords,
  onClose,
}) => {
  const [layout, setLayout] = React.useState<PrintLayout>('cloze');
  const [includeAnswerKey, setIncludeAnswerKey] = React.useState(false);

  const categoryText =
    essay.category === 'template'
      ? `独属通用模板 ${String(essay.number).padStart(2, '0')}`
      : essay.category === 'small'
      ? `小作文 ${String(essay.number).padStart(2, '0')}`
      : essay.category === 'big'
      ? `大作文 ${String(essay.number).padStart(2, '0')}`
      : '2027 新大纲样题';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="modal-backdrop print-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="A4 默写纸打印预览"
    >
      <div
        className="print-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screen-only toolbar */}
        <div className="print-controls-bar no-print">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <div className="segmented" role="tablist" aria-label="默写纸版式">
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'cloze'}
                className={`segmented-item ${layout === 'cloze' ? 'active' : ''}`}
                onClick={() => setLayout('cloze')}
              >
                功能句挖空版
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'blind'}
                className={`segmented-item ${layout === 'blind' ? 'active' : ''}`}
                onClick={() => setLayout('blind')}
              >
                中译英全盲横线版
              </button>
            </div>

            <label className="print-check-label">
              <input
                type="checkbox"
                checked={includeAnswerKey}
                onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              />
              底部附带参考答案核对区
            </label>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button type="button" className="btn-primary" onClick={handlePrint}>
              <Printer size={15} />
              打印 / 另存为 PDF
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="关闭预览"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Printable A4 Sheet */}
        <div className="a4-preview-scroll">
          <div className="a4-sheet">
            <header className="a4-header">
              <div>
                <h1 className="a4-title">
                  {categoryText} · {essay.title}
                </h1>
                <p className="a4-meta">
                  {essay.category === 'template'
                    ? '考前 9 天独属极简通用默写模板'
                    : '石雷鹏《考研英语（二）作文冲刺背诵 20 篇》'}{' '}
                  · {layout === 'cloze' ? '功能句挖空默写纸' : '中译英全盲默写纸'} · 约{' '}
                  {essay.essay.wordCount || 150} 词
                </p>
              </div>
              <div className="a4-score-box">
                日期：____ / ____ &nbsp;&nbsp; 用时：____ 分
              </div>
            </header>

            {essay.outline.length > 0 && (
              <section className="a4-section">
                <h2 className="a4-h2">快速构思锚点</h2>
                <div className="a4-outline">
                  {essay.outline.map((sec) => (
                    <div key={sec.section}>
                      <strong>{sec.section}：</strong>
                      {sec.steps.join(' → ')}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {layout === 'cloze' ? (
              <>
                <section className="a4-section">
                  <h2 className="a4-h2">一、功能句骨架手写填空</h2>
                  {essay.essay.title && <p className="a4-doc-center">{essay.essay.title}</p>}
                  {essay.essay.date && <p className="a4-doc-right">{essay.essay.date}</p>}
                  {essay.essay.salutation && <p className="a4-prose">{essay.essay.salutation}</p>}

                  {essay.essay.paragraphs.map((p, pi) => (
                    <p key={pi} className="a4-prose a4-indent">
                      {parseBoldSegments(p.en).map((seg, si) => {
                        if (!seg.isFunctional) {
                          return <React.Fragment key={si}>{seg.text}</React.Fragment>;
                        }
                        const words = seg.text.trim().split(/\s+/).filter(Boolean).length;
                        const minCh = Math.max(10, Math.min(34, words * 5));
                        return (
                          <span
                            key={si}
                            className="a4-blank"
                            style={{ minWidth: `${minCh}ch` }}
                          >
                            ({words}词)
                          </span>
                        );
                      })}
                    </p>
                  ))}

                  {essay.essay.closing && <p className="a4-doc-right">{essay.essay.closing}</p>}
                  {essay.essay.signature && <p className="a4-doc-right">{essay.essay.signature}</p>}
                </section>

                <section className="a4-section">
                  <h2 className="a4-h2">二、参考中文译文（默写提示）</h2>
                  {essay.essay.paragraphs.map((p, pi) => (
                    <p key={pi} className="a4-zh-line">
                      {pi + 1}. {p.zh}
                    </p>
                  ))}
                </section>
              </>
            ) : (
              <section className="a4-section">
                <h2 className="a4-h2">一、看中文译文全盲手写默写</h2>
                {essay.essay.paragraphs.map((p, pi) => {
                  const estLines = Math.max(
                    3,
                    Math.min(7, Math.ceil(stripBold(p.en).split(/\s+/).length / 13))
                  );
                  return (
                    <div key={pi} className="a4-blind-para">
                      <p className="a4-zh-line">
                        <strong>第 {pi + 1} 段：</strong>
                        {p.zh}
                      </p>
                      <div className="a4-writing-lines">
                        {Array.from({ length: estLines }).map((_, li) => (
                          <div key={li} className="a4-line-rule" />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </section>
            )}

            {trapWords.length > 0 && (
              <section className="a4-section">
                <h2 className="a4-h2">考前防扣分 · 本篇易错拼写词（默写前扫一遍）</h2>
                <div className="a4-trap-grid">
                  {trapWords.slice(0, 12).map((tw) => (
                    <span key={tw.word} className="a4-trap-item">
                      <strong>{tw.syllables}</strong>
                      {tw.meaning ? ` ${tw.meaning}` : ''}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {includeAnswerKey && (
              <section className="a4-section a4-answer-key">
                <h2 className="a4-h2">参考答案核对区（加粗为必拿功能句）</h2>
                {essay.essay.paragraphs.map((p, pi) => (
                  <p key={pi} className="a4-answer-para">
                    {pi + 1}.{' '}
                    {parseBoldSegments(p.en).map((seg, si) =>
                      seg.isFunctional ? (
                        <strong key={si}>{seg.text}</strong>
                      ) : (
                        <React.Fragment key={si}>{seg.text}</React.Fragment>
                      )
                    )}
                  </p>
                ))}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
