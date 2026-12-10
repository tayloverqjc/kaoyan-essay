import { EssayBody, EssayItem, EssayParagraph, OutlineSection, PromptMaterial } from '../types';
import { stripBold } from './textParser';

export interface TemplateSelectionState {
  bigP1Id: string;
  bigPolarityId: 'positive' | 'negative';
  smallFormatId: 'letter' | 'notice' | 'minutes';
  smallBlockId: string;
}

export const DEFAULT_TEMPLATE_SELECTION: TemplateSelectionState = {
  bigP1Id: 'static',
  bigPolarityId: 'positive',
  smallFormatId: 'letter',
  smallBlockId: 'activity',
};

function countParagraphWords(paragraphs: EssayParagraph[]): number {
  let total = 0;
  for (const p of paragraphs) {
    const plain = stripBold(p.en);
    const words = plain.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    if (words) total += words.length;
  }
  return total;
}

export interface ResolvedTemplateView {
  essayBody: EssayBody;
  promptMaterial: PromptMaterial;
  outline: OutlineSection[];
  summaryLabel: string;
  keySuffix: string;
}

export function resolveTemplateView(
  essay: EssayItem,
  sel: TemplateSelectionState
): ResolvedTemplateView {
  const cfg = essay.templateConfig;
  if (!cfg) {
    return {
      essayBody: essay.essay,
      promptMaterial: essay.promptMaterial,
      outline: essay.outline,
      summaryLabel: '',
      keySuffix: 'base',
    };
  }

  if (cfg.kind === 'big') {
    const p1List = cfg.p1Options || [];
    const polList = cfg.polarityOptions || [];
    const activeP1 = p1List.find((o) => o.id === sel.bigP1Id) || p1List[0];
    const activePol = polList.find((o) => o.id === sel.bigPolarityId) || polList[0];

    if (!activeP1 || !activePol) {
      return {
        essayBody: essay.essay,
        promptMaterial: essay.promptMaterial,
        outline: essay.outline,
        summaryLabel: '',
        keySuffix: 'base',
      };
    }

    const paragraphs: EssayParagraph[] = [activeP1.paragraph, activePol.p2, activePol.p3];
    const outline: OutlineSection[] = [
      activeP1.outlineSection,
      activePol.outlineP2,
      activePol.outlineP3,
    ];

    return {
      essayBody: {
        paragraphs,
        wordCount: countParagraphWords(paragraphs),
      },
      promptMaterial: activeP1.promptMaterial,
      outline,
      summaryLabel: `${activeP1.label}${activePol.id === 'negative' ? ' · 负面微调' : ''}`,
      keySuffix: `${activeP1.id}-${activePol.id}`,
    };
  }

  // cfg.kind === 'small'
  const fmtList = cfg.formatOptions || [];
  const blkList = cfg.bodyBlockOptions || [];
  const activeFmt = fmtList.find((f) => f.id === sel.smallFormatId) || fmtList[0];
  // Notice locks P2 to the first block ('activity') so switching Letter <-> Notice proves P2 stays 100% identical!
  const effectiveBlockId = activeFmt?.id === 'notice' ? blkList[0]?.id : sel.smallBlockId;
  const activeBlk = blkList.find((b) => b.id === effectiveBlockId) || blkList[0];

  if (!activeFmt) {
    return {
      essayBody: essay.essay,
      promptMaterial: essay.promptMaterial,
      outline: essay.outline,
      summaryLabel: '',
      keySuffix: 'base',
    };
  }

  if (activeFmt.locksBody && activeFmt.fullEssay && activeFmt.fullOutline) {
    return {
      essayBody: {
        ...activeFmt.fullEssay,
        wordCount: countParagraphWords(activeFmt.fullEssay.paragraphs),
      },
      promptMaterial: essay.promptMaterial,
      outline: activeFmt.fullOutline,
      summaryLabel: activeFmt.label,
      keySuffix: activeFmt.id,
    };
  }

  const p1 = activeFmt.p1Override || activeBlk?.p1Letter || essay.essay.paragraphs[0];
  const p2 = activeBlk?.p2 || essay.essay.paragraphs[1];
  const p3 = activeFmt.p3Override || essay.essay.paragraphs[2];
  const paragraphs: EssayParagraph[] = [p1, p2, p3];

  const outline: OutlineSection[] = [
    activeFmt.outlineP1 || essay.outline[0],
    activeBlk?.outlineP2 || essay.outline[1],
    activeFmt.outlineP3 || essay.outline[2],
  ];

  return {
    essayBody: {
      title: activeFmt.title,
      date: activeFmt.date,
      salutation: activeFmt.salutation,
      metaLines: activeFmt.metaLines,
      paragraphs,
      closing: activeFmt.closing,
      signature: activeFmt.signature,
      wordCount: countParagraphWords(paragraphs),
    },
    promptMaterial: essay.promptMaterial,
    outline,
    summaryLabel:
      activeFmt.id === 'letter' && activeBlk
        ? `${activeFmt.label} · ${activeBlk.label}`
        : activeFmt.label,
    keySuffix: `${activeFmt.id}-${activeBlk?.id || 'base'}`,
  };
}
