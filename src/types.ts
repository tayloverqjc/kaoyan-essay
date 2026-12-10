export type EssayCategory = 'template' | 'small' | 'big' | 'appendix';

export type PromptMaterialType =
  | 'none'
  | 'table'
  | 'bar_chart'
  | 'line_chart'
  | 'pie_chart'
  | 'dual_chart'
  | 'picture_and_chart'
  | 'picture'
  | 'excerpt'
  | 'email';

export interface ChartDataPoint {
  label: string;
  value: number;
  display?: string;
}

export interface ChartSeries {
  name: string;
  chartType?: 'bar_chart' | 'line_chart' | 'pie_chart';
  unit?: string;
  data: ChartDataPoint[];
}

export interface PromptMaterial {
  type: PromptMaterialType;
  title?: string;
  unit?: string;
  note?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
  chartSeries?: ChartSeries[];
  pictureDescription?: string;
  picturePdfPage?: number | null;
  pictureUrl?: string;
  excerptEn?: string;
  excerptZh?: string;
  emailText?: string;
  salutation?: string;
  closing?: string;
  signature?: string;
}

export interface OutlineSection {
  section: string;
  sentenceHint?: string;
  steps: string[];
}

export interface VocabItem {
  term: string;
  pos?: string;
  meaning: string;
  derivatives?: string[];
}

export interface MetaLine {
  en: string;
  zh?: string;
}

export interface EssayParagraph {
  en: string;
  zh: string;
}

export interface EssayBody {
  title?: string;
  titleZh?: string;
  date?: string;
  dateZh?: string;
  salutation?: string;
  salutationZh?: string;
  metaLines?: MetaLine[];
  paragraphs: EssayParagraph[];
  closing?: string;
  closingZh?: string;
  signature?: string;
  signatureZh?: string;
  wordCount?: number;
}

export interface ExpressionPair {
  zh: string;
  en: string;
}

export interface SentencePair {
  en: string;
  zh: string;
}

export interface ParagraphSlotOption {
  id: string;
  label: string;
  badge?: string;
  hint: string;
  paragraph: EssayParagraph;
  promptMaterial: PromptMaterial;
  outlineSection: OutlineSection;
}

export interface PolaritySlotOption {
  id: 'positive' | 'negative';
  label: string;
  hint: string;
  p2: EssayParagraph;
  p3: EssayParagraph;
  outlineP2: OutlineSection;
  outlineP3: OutlineSection;
}

export interface SmallFormatOption {
  id: 'letter' | 'notice' | 'minutes';
  label: string;
  badge?: string;
  hint: string;
  /** When true (e.g. Minutes), locks all 3 paragraphs to fullEssay */
  locksBody?: boolean;
  title?: string;
  date?: string;
  salutation?: string;
  metaLines?: MetaLine[];
  p1Override?: EssayParagraph;
  p3Override?: EssayParagraph;
  outlineP1?: OutlineSection;
  outlineP3?: OutlineSection;
  closing?: string;
  signature?: string;
  fullEssay?: EssayBody;
  fullOutline?: OutlineSection[];
}

export interface SmallBodyBlockOption {
  id: string;
  label: string;
  badge?: string;
  hint: string;
  p1Letter: EssayParagraph;
  p2: EssayParagraph;
  outlineP2: OutlineSection;
}

export interface TemplateInteractiveConfig {
  kind: 'big' | 'small';
  p1Options?: ParagraphSlotOption[];
  polarityOptions?: PolaritySlotOption[];
  formatOptions?: SmallFormatOption[];
  bodyBlockOptions?: SmallBodyBlockOption[];
}

export interface EssayItem {
  id: string;
  category: EssayCategory;
  number: number;
  title: string;
  subtype: string;
  functions: string[];
  isNewSyllabus?: boolean;
  bookPageStart?: number;
  pdfPageStart?: number;
  directions: string;
  promptMaterial: PromptMaterial;
  topicAnalysis?: string;
  outline: OutlineSection[];
  vocab: VocabItem[];
  essay: EssayBody;
  templateConfig?: TemplateInteractiveConfig;
  extraExpressionsIntro?: string;
  extraExpressions: ExpressionPair[];
  goodSentences: SentencePair[];
}

export interface FunctionalSentence {
  en: string;
  zh: string;
  highlightZh?: string[];
  note?: string;
}

export interface FunctionalGroup {
  groupNumber: number;
  category: string;
  sentences: FunctionalSentence[];
}

export interface FunctionalBank {
  small: FunctionalGroup[];
  big: FunctionalGroup[];
}

export interface VocabSubgroup {
  subtitle: string;
  items: ExpressionPair[];
}

export interface VocabCategory {
  number: number;
  title: string;
  subgroups: VocabSubgroup[];
}

export interface CourseDataset {
  meta: {
    bookTitle: string;
    edition: string;
    author: string;
    totalEssays: number;
    smallCount: number;
    bigCount: number;
    appendixCount: number;
  };
  essays: EssayItem[];
  functionalBank: FunctionalBank;
  vocabCategories: VocabCategory[];
}

export type MemoryMode = 'study' | 'skeleton' | 'cloze' | 'first-letter' | 'recall';

export type MasteryLevel = 'unseen' | 'hard' | 'fuzzy' | 'mastered';

export type NavTab = 'sprint' | 'essays' | 'functions' | 'vocab' | 'exam';

export interface EssayProgressRecord {
  level: MasteryLevel;
  reviewCount: number;
  lastReviewed?: string;
  nextReview?: string;
  completedSteps: number[]; // [1, 2, 3] matching 石雷鹏三步法
  bestDictationScore?: number;
  updatedAt?: number;
}

export interface WeakSentence {
  id: string;
  sourceLabel: string;
  en: string;
  zh: string;
  addedAt: string;
  updatedAt?: number;
}

export interface UserState {
  examDate: string; // YYYY-MM-DD
  currentDay: number; // 1..20
  completedDays: number[];
  completedDaysMeta?: Record<number, { done: boolean; t: number }>;
  essayProgress: Record<string, EssayProgressRecord>;
  funcProgress: Record<string, MasteryLevel>;
  funcUpdatedAt?: Record<string, number>;
  vocabMastered: Record<string, boolean>;
  vocabUpdatedAt?: Record<string, number>;
  weakSentences: WeakSentence[];
  weakDeletedAt?: Record<string, number>;
  theme: 'light' | 'dark';
  spelledWords: Record<string, boolean>;
  spelledUpdatedAt?: Record<string, number>;
  updatedAt?: number;
}

export interface SyncConfig {
  enabled: boolean;
  token: string;
  gistId: string;
  login: string;
  lastSyncAt: number;
  dirty: boolean;
}

export type SyncRuntimeStatus = 'idle' | 'syncing' | 'synced' | 'dirty' | 'error';
