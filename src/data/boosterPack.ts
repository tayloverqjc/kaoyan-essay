import { PromptMaterial, VocabCategory } from '../types';
import { REAL_BIG_EXAMS } from './realExamsBig';
import { REAL_SMALL_EXAMS } from './realExamsSmall';

export interface RealExamPrompt {
  id: string;
  year: number;
  examLabel: string; // e.g. '2026 英语二 · 大作文'
  category: 'small' | 'big';
  title: string;
  subtype: string;
  directions: string;
  promptMaterial: PromptMaterial;
  templateRecipe: string;
  slotMap: {
    label: string;
    value: string;
  }[];
  templateModelEssay: {
    title?: string;
    date?: string;
    salutation?: string;
    paragraphs: string[];
    closing?: string;
    signature?: string;
  };
  safeVocab: { en: string; zh: string }[];
  antiPitfallTip: string;
}

/**
 * 精选去毒精华补丁词库（全部经词性、冠词、单复数与搭配审校，零中式英语暗伤）
 */
export const BOOSTER_VOCAB_CATEGORIES: VocabCategory[] = [
  {
    number: 8,
    title: '动态图表倍数与精度表达（精华补丁）',
    subgroups: [
      {
        subtitle: '倍数、增幅与对比精度（可直接补进石雷鹏图表首段）',
        items: [
          { en: 'more than doubled (from A to B)', zh: '翻了一倍多（动态翻倍最亮眼表达）' },
          { en: 'was twice as high as that in ...', zh: '是……的两倍（注意勿写 twice times）' },
          { en: 'outnumbered ... by a large margin', zh: '在数量上远超……' },
          { en: 'increased by X percentage points', zh: '增长了 X 个百分点（精准区分 increased to X%）' },
          { en: 'just over / just under X%', zh: '略高于 / 略低于 X%' },
          { en: 'roughly / approximately / nearly', zh: '大约 / 将近' },
          { en: 'remained relatively stable / fluctuated around', zh: '保持相对稳定 / 在……上下波动' },
        ],
      },
      {
        subtitle: '静态占比与多选调查安全句干（避开 percentage accounts for 雷区）',
        items: [
          { en: 'tops the list / ranks first at X%', zh: '高居首位，达到 X%（单选/多选柱图均安全）' },
          { en: 'stands at / reaches X%', zh: '达到 X%（多选总和超 100% 时替代 account for）' },
          { en: 'accounts for the largest share / the lion\'s share', zh: '占据最大份额（仅限总和=100% 的单选饼图）' },
          { en: 'followed closely by ... at X%', zh: '紧随其后的是……，占比 X%' },
          { en: 'by contrast / compared with ...', zh: '相比之下 / 与……相比' },
        ],
      },
    ],
  },
  {
    number: 9,
    title: '近三年英二热点安全词与上位词兜底（精华补丁）',
    subgroups: [
      {
        subtitle: '2024–2027 高频热点安全名词块（带规范冠词/复数，防主谓一致出错）',
        items: [
          { en: 'population aging / an aging society', zh: '人口老龄化 / 老龄化社会' },
          { en: 'elderly care / smart elderly care', zh: '养老照护 / 智慧养老' },
          { en: 'health literacy', zh: '健康素养（2023 英二）' },
          { en: 'hands-on learning / practical skills', zh: '实践学习 / 动手实践能力（2024 英二）' },
          { en: 'daily leisure activities', zh: '日常休闲活动（2025 英二）' },
          { en: 'outdoor activities / physical fitness', zh: '户外活动 / 身体素质（2026 英二）' },
          { en: 'AI-assisted learning / digital literacy', zh: 'AI 辅助学习 / 数字素养' },
          { en: 'screen addiction / attention span', zh: '电子屏幕沉迷 / 注意力持续时间' },
          { en: 'food safety', zh: '食品安全（防误译：food security 指粮食安全）' },
          { en: 'data privacy / personal information security', zh: '数据隐私 / 个人信息安全' },
          { en: 'packaging waste / green consumption', zh: '包装废弃物 / 绿色消费' },
          { en: 'driving range / charging infrastructure', zh: '续航里程 / 充电基础设施' },
          { en: 'flexible employment / vocational skills', zh: '灵活就业 / 职业技能' },
          { en: 'stress relief / emotional well-being', zh: '缓解压力 / 情绪健康' },
        ],
      },
      {
        subtitle: '考场“上位词降级兜底”速查（具体名词忘拼时立刻安全替换）',
        items: [
          { en: 'smart home devices / household appliances', zh: '替代：扫地机器人、洗碗机、空调等具体家电' },
          { en: 'daily leisure activities / pastimes', zh: '替代：看电视、养花、下棋等具体休闲项目' },
          { en: 'green / public transportation', zh: '替代：新能源车、网约车、共享单车等出行方式' },
          { en: 'digital platforms / online services', zh: '替代：短视频、直播带货、各类 APP' },
          { en: 'traditional cultural products', zh: '替代：非遗手作、博物馆文创、国潮周边' },
          { en: 'outdoor recreational activities', zh: '替代：露营、骑行、徒步等户外具体项目' },
        ],
      },
    ],
  },
];

/**
 * 2017–2026 近 10 年考研英语二大小作文完整真题实战集（20 道英二真题 + 2 道英一双图/表格跨练 = 共 22 道）
 * 每一道题均配备「独属闭环通用模板」4 槽位拆解与完整蓝字骨架套写范文！
 */
export const REAL_PAST_EXAMS: RealExamPrompt[] = [...REAL_BIG_EXAMS, ...REAL_SMALL_EXAMS];
