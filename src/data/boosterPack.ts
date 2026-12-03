import { PromptMaterial, VocabCategory } from '../types';

export interface RealExamPrompt {
  id: string;
  year: number;
  examLabel: string; // e.g. '2026 英语二 · 大作文'
  category: 'small' | 'big';
  title: string;
  subtype: string;
  directions: string;
  promptMaterial: PromptMaterial;
  shileipengRoute: {
    section: string;
    blueprint: string;
  }[];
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
 * 2022–2026 历年高价值考研真题实战集（含 2025/2026 英一图表跨考演练）
 * 专用于检验“拿石雷鹏功能句去打真实考题”的迁移能力
 */
export const REAL_PAST_EXAMS: RealExamPrompt[] = [
  {
    id: 'real-2026-e2-big',
    year: 2026,
    examLabel: '2026 英语二 · 大作文',
    category: 'big',
    title: '柱状图：儿童户外活动看法调查',
    subtype: '多选柱状图',
    directions:
      'Write an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某项关于儿童户外活动看法的调查',
      unit: '占比（%）',
      note: '注：多项选择调查（各项占比之和超过 100%）。',
      chartSeries: [
        {
          name: '占比',
          data: [
            { label: '满足好奇心', value: 54.6, display: '54.6%' },
            { label: '促进观察力', value: 54.5, display: '54.5%' },
            { label: '强身健体', value: 37.2, display: '37.2%' },
            { label: '增强亲子互动', value: 33.2, display: '33.2%' },
          ],
        },
      ],
    },
    shileipengRoute: [
      {
        section: '首段（套石雷鹏静态调查句）',
        blueprint:
          'This is a column chart, clearly illustrating the findings of a survey on people\'s views about children\'s outdoor activities. Overall, satisfying curiosity ranks first at 54.6%, followed closely by fostering observation skills at 54.5%. By contrast, improving physical fitness and enhancing parent-child interaction stand at 37.2% and 33.2% respectively.',
      },
      {
        section: '中间段（联系主旨 + 双原因）',
        blueprint:
          'Such statistics, apparently, can be associated with growing attention to children\'s all-round development. For one thing, ...（大自然与好奇心/观察力）For another, compared with staying indoors with electronic screens, outdoor activities are healthier and more beneficial to physical fitness and family bonds.',
      },
      {
        section: '尾段（观点 + 家长/学校双建议）',
        blueprint:
          'To my understanding, parents and schools are supposed to pay more attention to outdoor activities. Meanwhile, it is advisable for them to work out comprehensive plans to encourage children to embrace nature.',
      },
    ],
    safeVocab: [
      { en: 'outdoor activities', zh: '户外活动' },
      { en: 'satisfy curiosity', zh: '满足好奇心' },
      { en: 'foster observation skills', zh: '促进观察力' },
      { en: 'improve physical fitness', zh: '强身健体' },
      { en: 'parent-child interaction', zh: '亲子互动' },
    ],
    antiPitfallTip:
      '防踩雷：这是多选调查（总和 179.5%），首段用 ranks first at / stands at，切勿写成 "the percentage accounts for 54.6%"！',
  },
  {
    id: 'real-2025-e2-big',
    year: 2025,
    examLabel: '2025 英语二 · 大作文',
    category: 'big',
    title: '柱状图：社区老年人日常休闲活动',
    subtype: '多选柱状图',
    directions:
      'Write an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某社区老年人主要日常休闲活动调查',
      unit: '%',
      note: '注：多项选择调查（各项占比之和超过 100%）。',
      chartSeries: [
        {
          name: '参与比例',
          data: [
            { label: '看电视', value: 90.8, display: '90.8%' },
            { label: '散步', value: 68.3, display: '68.3%' },
            { label: '养花', value: 34.7, display: '34.7%' },
            { label: '阅读', value: 31.8, display: '31.8%' },
            { label: '下棋', value: 18.4, display: '18.4%' },
          ],
        },
      ],
    },
    shileipengRoute: [
      {
        section: '首段（抓前两名 + 合并后三名）',
        blueprint:
          'This is a column chart, clearly illustrating the major daily leisure activities of elderly residents in a community. Overall, watching TV ranks first at 90.8%, followed by taking a walk at 68.3%. By contrast, gardening, reading, and playing chess stand at 34.7%, 31.8%, and 18.4% respectively.',
      },
      {
        section: '中间段（老龄化生活改善 + 便捷低强度偏好）',
        blueprint:
          'Such statistics, apparently, reflect the diverse yet accessible lifestyle of senior citizens today. For one thing, China\'s economic prosperity has enabled elderly people to enjoy a more comfortable retirement. For another, compared with strenuous exercise, watching TV and walking are much easier and safer for seniors.',
      },
      {
        section: '尾段（社区 + 子女双建议）',
        blueprint:
          'To my understanding, local communities are supposed to provide more diverse facilities for senior citizens. Meanwhile, it is advisable for young people to spend more time accompanying their elderly family members.',
      },
    ],
    safeVocab: [
      { en: 'daily leisure activities', zh: '日常休闲活动' },
      { en: 'senior citizens / the elderly', zh: '老年人（交替使用防重复）' },
      { en: 'taking a walk / gardening / playing chess', zh: '散步 / 养花 / 下棋' },
      { en: 'local communities', zh: '当地社区' },
      { en: 'physical and mental well-being', zh: '身心健康' },
    ],
    antiPitfallTip:
      '防踩雷：尾段一定要落到“社区（communities）和家庭/子女”，切忌脱离题干只喊空洞的“政府立法”。',
  },
  {
    id: 'real-2024-e2-big',
    year: 2024,
    examLabel: '2024 英语二 · 大作文',
    category: 'big',
    title: '柱状图：高校劳动实践课学生收获',
    subtype: '多选柱状图',
    directions:
      'Write an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某高校劳动实践课学生主要收获调查',
      unit: '%',
      note: '注：多项选择调查（特别留意第 1 名是“学习了相关知识 91.3%”，第 2 名是“提升了动手能力 84.8%”）。',
      chartSeries: [
        {
          name: '占比',
          data: [
            { label: '学习了相关知识', value: 91.3, display: '91.3%' },
            { label: '提升了动手能力', value: 84.8, display: '84.8%' },
            { label: '感觉到心情舒畅', value: 54.4, display: '54.4%' },
            { label: '增强了合作能力', value: 32.6, display: '32.6%' },
          ],
        },
      ],
    },
    shileipengRoute: [
      {
        section: '首段（仔细核对第 1、2 名顺序！）',
        blueprint:
          'This is a bar chart, clearly illustrating college students\' main gains from a labor practice course. Overall, acquiring relevant knowledge ranks first at 91.3%, followed closely by improving hands-on skills at 84.8%. Meanwhile, feeling relaxed and enhancing teamwork skills stand at 54.4% and 32.6% respectively.',
      },
      {
        section: '中间段（为什么劳动实践课收获大）',
        blueprint:
          'Such statistics, apparently, can be associated with the growing value of practical education in universities. For one thing, hands-on courses combine theory with practice, enabling students to master practical skills. For another, working together outdoors helps students relieve academic pressure and strengthen cooperation.',
      },
      {
        section: '尾段（高校 + 学生双建议）',
        blueprint:
          'To my understanding, universities are supposed to offer more diverse practice courses. Meanwhile, it is advisable for college students to actively participate in labor practice to promote their all-round development.',
      },
    ],
    safeVocab: [
      { en: 'labor practice course', zh: '劳动实践课' },
      { en: 'acquire relevant knowledge', zh: '学习相关知识' },
      { en: 'improve hands-on / practical skills', zh: '提升动手能力' },
      { en: 'relieve academic pressure', zh: '缓解学业压力' },
      { en: 'all-round development', zh: '全面发展' },
    ],
    antiPitfallTip:
      '防踩雷：原题图里“提升了动手能力 84.8%”排在最上面，但数值最大的是第二行的“学习了相关知识 91.3%”，千万别看错顺序写反！',
  },
  {
    id: 'real-2023-e2-big',
    year: 2023,
    examLabel: '2023 英语二 · 大作文',
    category: 'big',
    title: '折线图：2012–2021 我国居民健康素养水平',
    subtype: '动态折线图',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'line_chart',
      title: '2012—2021年我国居民健康素养水平',
      unit: '%',
      chartSeries: [
        {
          name: '健康素养水平',
          data: [
            { label: '2012', value: 8.8, display: '8.80%' },
            { label: '2014', value: 9.79, display: '9.79%' },
            { label: '2016', value: 11.58, display: '11.58%' },
            { label: '2018', value: 17.06, display: '17.06%' },
            { label: '2020', value: 23.15, display: '23.15%' },
            { label: '2021', value: 25.4, display: '25.40%' },
          ],
        },
      ],
    },
    shileipengRoute: [
      {
        section: '首段（套动态折线 + 百分点增量）',
        blueprint:
          'This is a line chart, clearly illustrating the striking increase in the health literacy level of Chinese residents from 2012 to 2021. In this period, the figure rose steadily from 8.80% in 2012 to 25.40% in 2021, an increase of 16.6 percentage points. It is particularly noteworthy that the growth accelerated markedly after 2016.',
      },
      {
        section: '中间段（经济医疗进步 + 公众健康意识）',
        blueprint:
          'Then, what resulted in the phenomenon above? For one thing, China\'s economic development has enabled the government to invest more in public healthcare and health education. For another, an increasing number of citizens have realized the significance of disease prevention and healthy lifestyles.',
      },
      {
        section: '尾段（持续投入 + 个人践行）',
        blueprint:
          'To my understanding, this upward trend is bound to continue. Meanwhile, it is advisable for both authorities and individuals to make joint efforts to further promote public health awareness.',
      },
    ],
    safeVocab: [
      { en: 'health literacy level', zh: '健康素养水平' },
      { en: 'increased by 16.6 percentage points', zh: '增长了 16.6 个百分点' },
      { en: 'public healthcare', zh: '公共医疗卫生' },
      { en: 'disease prevention', zh: '疾病预防' },
      { en: 'healthy lifestyles', zh: '健康生活方式' },
    ],
    antiPitfallTip:
      '防踩雷：十年数据不必逐年报 10 个数字，抓住起点（8.80%）、拐点加速（2016后）、终点（25.40%）与总增幅（16.6 percentage points）最显专业。',
  },
  {
    id: 'real-2022-e2-big',
    year: 2022,
    examLabel: '2022 英语二 · 大作文',
    category: 'big',
    title: '双柱状图：2018–2020 我国快递业务量变化',
    subtype: '动态双柱状图',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '2018–2020年我国快递业务量变化情况',
      unit: '单位：10亿件',
      chartSeries: [
        {
          name: '总体',
          data: [
            { label: '2018', value: 51, display: '51' },
            { label: '2019', value: 64, display: '64' },
            { label: '2020', value: 83, display: '83' },
          ],
        },
        {
          name: '农村',
          data: [
            { label: '2018', value: 12, display: '12' },
            { label: '2019', value: 15, display: '15' },
            { label: '2020', value: 30, display: '30' },
          ],
        },
      ],
    },
    shileipengRoute: [
      {
        section: '首段（双柱均升 + 农村翻倍亮点）',
        blueprint:
          'This is a column chart, clearly illustrating the rapid growth in China\'s express delivery volume from 2018 to 2020. In this period, the total number climbed steadily from 51 billion to 83 billion. It is particularly noteworthy that rural express parcels more than doubled, jumping from 12 billion in 2018 to 30 billion in 2020.',
      },
      {
        section: '中间段（电商普及 + 农村物流基建）',
        blueprint:
          'Then, what resulted in the phenomenon above? For one thing, the boom in e-commerce and mobile payment has enabled families across China to shop online with great convenience. For another, improved transportation and logistics networks have connected rural areas closely with urban markets.',
      },
      {
        section: '尾段（绿色包装 + 提升农村服务）',
        blueprint:
          'To my understanding, express companies are supposed to improve service efficiency while reducing packaging waste. Meanwhile, it is advisable to continue strengthening rural logistics to promote balanced development.',
      },
    ],
    safeVocab: [
      { en: 'express delivery volume', zh: '快递业务量' },
      { en: 'more than doubled', zh: '翻了一倍多（12→30 亿件）' },
      { en: 'e-commerce and mobile payment', zh: '电子商务与移动支付' },
      { en: 'logistics networks', zh: '物流网络' },
      { en: 'reduce packaging waste', zh: '减少包装废弃物' },
    ],
    antiPitfallTip:
      '防踩雷：注意单位是“10 亿件（billion）”，51→83 并不是翻倍（农村 12→30 才是 more than doubled），数字运算要严谨。',
  },
  {
    id: 'real-2026-e1-big',
    year: 2026,
    examLabel: '2026 英语一 · 双图表（英二高价值跨练）',
    category: 'big',
    title: '饼图+柱状图：养老机器人接受度与关注点',
    subtype: '双图表（饼+柱）',
    directions:
      'Write an essay based on the charts below. In your essay, you should\n1) describe the charts briefly,\n2) interpret the charts, and\n3) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'dual_chart',
      title: '一项关于养老机器人的消费者接受度和首要关注点的调查',
      chartSeries: [
        {
          name: '消费者接受度（饼图）',
          chartType: 'pie_chart',
          data: [
            { label: '完全接受', value: 39.3, display: '39.3%' },
            { label: '部分接受', value: 32.8, display: '32.8%' },
            { label: '不接受', value: 27.9, display: '27.9%' },
          ],
        },
        {
          name: '首要关注点（柱图）',
          chartType: 'bar_chart',
          unit: '%',
          data: [
            { label: '安全', value: 46.3, display: '46.3%' },
            { label: '价格', value: 24.9, display: '24.9%' },
            { label: '便利', value: 10.7, display: '10.7%' },
          ],
        },
      ],
    },
    shileipengRoute: [
      {
        section: '首段（先饼图总接受超七成 + 再柱图安全居首）',
        blueprint:
          'Given are two charts, clearly illustrating consumers\' acceptance of and primary concerns about elderly-care robots. In the left pie chart, over 72% of respondents show full (39.3%) or partial (32.8%) acceptance, while 27.9% reject them. In the right bar chart, safety tops the list of concerns at 46.3%, followed by price (24.9%) and convenience (10.7%).',
      },
      {
        section: '中间段（老龄化刚需 + 顾虑成因）',
        blueprint:
          'Such statistics reflect both the huge potential and real challenges of smart elderly care. For one thing, China\'s rapidly aging population has created strong demand for reliable caregiving tools. For another, since these devices serve vulnerable seniors, consumers naturally worry about safety standards and affordability.',
      },
      {
        section: '尾段（必须回扣安全与价格！）',
        blueprint:
          'To my understanding, manufacturers are supposed to prioritize safety testing and lower production costs. Meanwhile, it is advisable for authorities to establish clear regulations so more families can trust and afford elderly-care robots.',
      },
    ],
    safeVocab: [
      { en: 'elderly-care robots / smart elderly care', zh: '养老机器人 / 智慧养老' },
      { en: 'full or partial acceptance', zh: '完全或部分接受（切忌把部分接受译成 neutral）' },
      { en: 'safety standards and affordability', zh: '安全标准与可负担性' },
      { en: 'aging population', zh: '人口老龄化' },
      { en: 'establish clear regulations', zh: '制定明确规范' },
    ],
    antiPitfallTip:
      '防踩雷：饼图“完全接受 39.3% + 部分接受 32.8% = 72.1%”才构成大多数（单说 39.3% 不能叫 the majority），且尾段一定要回扣柱图第一大痛点“安全与价格”。',
  },
  {
    id: 'real-2025-e1-big',
    year: 2025,
    examLabel: '2025 英语一 · 表格（英二高价值跨练）',
    category: 'big',
    title: '表格：全国居民每百户耐用消费品拥有量',
    subtype: '动态表格',
    directions:
      'Write an essay based on the following table. In your essay, you should\n1) describe the table briefly,\n2) explain its intended meaning, and\n3) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'table',
      title: '近年来全国居民平均每百户年末主要耐用消费品拥有量',
      unit: '单位：台/百户',
      tableHeaders: ['年份', '空调(台)', '洗衣机(台)', '电冰箱(台)'],
      tableRows: [
        ['2014', '75.2', '83.7', '85.5'],
        ['2017', '96.1', '91.7', '95.3'],
        ['2020', '117.7', '96.7', '101.8'],
        ['2023', '145.9', '98.2', '103.4'],
      ],
    },
    shileipengRoute: [
      {
        section: '首段（明确写 table + 空调近翻倍最抢眼）',
        blueprint:
          'This is a table, clearly illustrating the steady increase in the ownership of major household appliances per 100 households in China from 2014 to 2023. During this period, air conditioners nearly doubled, rising sharply from 75.2 to 145.9. Meanwhile, washing machines and refrigerators grew steadily from 83.7 and 85.5 to 98.2 and 103.4 respectively.',
      },
      {
        section: '中间段（套石雷鹏大作文 01 经济繁荣 + 家电升级）',
        blueprint:
          'Such statistics, apparently, reflect the remarkable improvement in Chinese residents\' living standards. For one thing, China has been characterized by sustained economic growth, enabling families to possess additional income for modern appliances. For another, technological advances have made household devices more affordable and energy-efficient.',
      },
      {
        section: '尾段（企业绿色智能创新）',
        blueprint:
          'To my understanding, this encouraging trend will continue in the years ahead. Meanwhile, it is advisable for manufacturers to develop smarter and more eco-friendly appliances to better meet consumers\' needs.',
      },
    ],
    safeVocab: [
      { en: 'major household appliances', zh: '主要家用电器（上位词统称）' },
      { en: 'air conditioners / washing machines / refrigerators', zh: '空调 / 洗衣机 / 电冰箱' },
      { en: 'nearly doubled', zh: '几乎翻倍（75.2 → 145.9）' },
      { en: 'living standards', zh: '生活水平' },
      { en: 'energy-efficient / eco-friendly', zh: '节能的 / 环保的' },
    ],
    antiPitfallTip:
      '防踩雷：题干是 table 不是 chart，开头务必用 This is a table；可无缝套用石雷鹏大作文 01 的“经济繁荣 + 产品高效环保”双原因。',
  },
  {
    id: 'real-2026-e2-small',
    year: 2026,
    examLabel: '2026 英语二 · 小作文',
    category: 'small',
    title: '邮件回复：回应好友来华旅游视频',
    subtype: '私人邮件（表达感受+询问详情）',
    directions:
      'Suppose your friend Jack has shared with you a video of his family\'s travel in China. Write an email to tell him\n1) how you feel about the video, and\n2) your wish to learn more about their travel.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; Use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    shileipengRoute: [
      {
        section: '首段（亲切寒暄 + 感谢分享）',
        blueprint:
          'Dear Jack, It is so great to receive the video of your family\'s trip in China! I am writing to share how much I enjoyed watching it and ask a bit more about your journey.',
      },
      {
        section: '中间段（要点 1 谈真实感受 + 要点 2 表达想了解更多）',
        blueprint:
          'First of all, I was deeply impressed by the warm smiles of your family and the breathtaking scenery you captured... Besides, I am quite curious to learn more about your travel, such as which city impressed you most and what local snacks you tried.',
      },
      {
        section: '尾段（自然期待回复，勿用官腔）',
        blueprint:
          'I am looking forward to hearing more wonderful stories from you soon. Best wishes, Li Ming',
      },
    ],
    safeVocab: [
      { en: 'be deeply impressed by', zh: '对……印象深刻' },
      { en: 'breathtaking scenery', zh: '令人惊叹的风景' },
      { en: 'local snacks / delicacies', zh: '当地小吃 / 美食' },
      { en: 'memorable journey', zh: '难忘的旅程' },
      { en: 'Best wishes, / Yours,', zh: '写给好友最得体的落款（优于官腔 Yours sincerely）' },
    ],
    antiPitfallTip:
      '防踩雷：写给好友 Jack 的私人邮件，严禁套用“The details can be listed as follows”等通知官腔，也不必在全文里写 "this letter"。',
  },
  {
    id: 'real-2025-e2-small',
    year: 2025,
    examLabel: '2025 英语二 · 小作文',
    category: 'small',
    title: '邮件邀请：邀好友参演中国古典名著短剧',
    subtype: '邀请邮件（介绍+邀请）',
    directions:
      'Suppose you are planning a short play based on a classic Chinese novel. Write your friend John an email to\n1) introduce the play, and\n2) invite him to take part in it.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    shileipengRoute: [
      {
        section: '首段（直接切入主动邀请，千万别写成回信！）',
        blueprint:
          'Dear John, I hope everything is going well with you. I am writing for the purpose of inviting you to join a short play I am planning based on a classic Chinese novel.',
      },
      {
        section: '中间段（套石雷鹏小作文 01/04 活动介绍 + 参演好处）',
        blueprint:
          'To begin with, the play is adapted from Journey to the West and is scheduled to be staged next month... In addition, it will bring you a great opportunity to experience traditional Chinese culture and make new friends.',
      },
      {
        section: '尾段（期待回复）',
        blueprint:
          'I sincerely hope you can take part in it. Looking forward to your early reply. Yours, Li Ming',
      },
    ],
    safeVocab: [
      { en: 'be adapted from a classic Chinese novel', zh: '改编自一部中国古典名著' },
      { en: 'be scheduled to be staged', zh: '定于……上演' },
      { en: 'play a key role in', zh: '在……中扮演重要角色' },
      { en: 'experience traditional Chinese culture', zh: '体验中国传统文化' },
    ],
    antiPitfallTip:
      '防踩雷：本题是你主动发起邀请，绝对不能套用“Thanks for your email”当成回信！可复用石雷鹏小作文 01 的 is scheduled to / bring you opportunities 骨架。',
  },
  {
    id: 'real-2024-e2-small',
    year: 2024,
    examLabel: '2024 英语二 · 小作文',
    category: 'small',
    title: '邮件沟通：古镇老宅保护调研计划与征求意见',
    subtype: '沟通邮件（提计划+征求意见）',
    directions:
      'Suppose you and Jack are going to do a survey on the protection of old houses in an ancient town. Write him an email to\n1) put forward your plan, and\n2) ask for his opinion.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    shileipengRoute: [
      {
        section: '首段（点明合作调研目的）',
        blueprint:
          'Dear Jack, Since we are going to conduct a survey on the protection of old houses in the ancient town, I am writing to share my tentative plan and ask for your advice.',
      },
      {
        section: '中间段（前中后三步具体计划，切忌空洞套话）',
        blueprint:
          'To begin with, we can search online for historical background before setting off. Next, during our visit this weekend, we may take photos of the old houses and interview local residents about preservation challenges. Finally, we can summarize our findings into a short report.',
      },
      {
        section: '尾段（礼貌征求对方意见）',
        blueprint:
          'What do you think of this plan? Please let me know if you have any suggestions or adjustments. Yours, Li Ming',
      },
    ],
    safeVocab: [
      { en: 'conduct a survey on', zh: '开展关于……的调研' },
      { en: 'tentative plan', zh: '初步计划' },
      { en: 'interview local residents', zh: '采访当地居民' },
      { en: 'cultural preservation', zh: '文化保护' },
      { en: 'suggestions or adjustments', zh: '建议或调整' },
    ],
    antiPitfallTip:
      '防踩雷：计划类小作文一定要写出具体的“调研前查资料 → 调研中拍照访谈 → 调研后整理报告”三步实操动作，才能轻松拿高分档。',
  },
];
