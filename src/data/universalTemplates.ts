import { EssayItem } from '../types';

/**
 * 考前 9 天 · 独属极简通用默写模板（7 篇标杆实战母版）
 * 融合“最小记忆单元 + 抄题转写 + 解释大法”与石雷鹏去毒高分骨架：
 * - 蓝色加粗（**...**）= 考场必须一字不差直接默写的 85% 通用骨架
 * - 普通黑字 = 考场根据题干替换的 15% 槽位词（切换「骨架透视」可一键直观分辨）
 * - 每段中英文严格 1:1 分句对齐，100% 适配站内 5 阶主动回忆、智能默写判分与 A4 打印
 */
export const UNIVERSAL_TEMPLATES: EssayItem[] = [
  {
    id: 'tpl-big-01',
    category: 'template',
    number: 1,
    title: '大作文通杀母版 ①：静态/多选柱状图与饼图',
    subtype: '大作文核心母版 · 24/25/26连考',
    functions: ['静态占比', '多选柱图', '万能二三段母版'],
    directions:
      '【最高优先级 · 背完这篇 = 拿下大作文 85% 全部通用二三段！】\n以 2026 英语二真题（儿童户外活动看法多选柱图）为载体。\nWrite an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某项关于儿童户外活动看法的调查（2026 英二真题）',
      unit: '占比（%）',
      note: '注：多项选择调查（各项之和超过 100%）。严禁用 percentage accounts for，统一用 ranks first at / stand at 100% 通杀单选饼图与多选柱图！',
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
    topicAnalysis:
      '★ 核心默写法则（背死这一篇，通吃所有静态柱图/多选调查/饼图）：\n1. 先点上方「骨架透视」：你会发现全篇 85% 都是蓝色通用骨架，考场写完首段后，第二段和第三段只需替换 4–5 个简短主题词即可像默写课文一样直接写完！\n2. 静态图去毒铁律：2024/2025/2026 连续三年英二大作文均为多选柱状图（占比总和 > 100%），绝对不能写 "the percentage ... accounts for ..."！用本母版的 "ranks first at ... followed closely by ... stand at ... respectively"，无论单选饼图还是多选柱图都 100% 零失误。\n3. 尾段双主体原则：绝不万事找政府！按题干换主体 A / B（教育儿童换 schools + parents；社区养老换 local communities + young people；消费科技换 companies + consumers）。',
    outline: [
      {
        section: '首段 · 静态/多选数据三句法',
        sentenceHint: '3 句 · 约 48 词',
        steps: ['Given is a bar/pie chart 交代标题', '抓第1名 ranks first at + 第2名 followed closely by', 'By contrast 合并后两项 stand at ... respectively'],
      },
      {
        section: '二段 · 闭眼默写双原因引擎',
        sentenceHint: '5 句 · 约 90 词',
        steps: ['Such statistics 联系主旨 + 设问引出原因', 'For one thing 经济与科技进步宏观赋能', 'For another 对比过去意识觉醒 + 三连排比好处'],
      },
      {
        section: '三段 · 同质归一与双主体建议',
        sentenceHint: '3 句 · 约 52 词',
        steps: ['In the final analysis 趋势判断', 'On the one hand 主体 A 应该做什么', 'On the other hand 主体 B 建议做什么 + 社会升华'],
      },
    ],
    vocab: [
      { term: 'ranks first at / stand at ... respectively', pos: 'v.', meaning: '高居首位达到 / 分别达到（单选/多选通用零雷区）' },
      { term: 'followed closely by', pos: 'phr.', meaning: '紧随其后的是（接第 2 名数据）' },
      { term: 'contemporary society', pos: 'n.', meaning: '当代社会（二段默写高频）' },
      { term: 'be characterized by', pos: 'v.', meaning: '以……为特征（复用你已背熟的小作文骨头）' },
      { term: 'accounts for this phenomenon', pos: 'v.', meaning: '解释这一现象（二段设问句干）' },
      { term: 'In the final analysis', pos: 'adv.', meaning: '归根结底（三段高级总结信号词）' },
      { term: 'harmonious and vibrant', pos: 'adj.', meaning: '和谐且充满活力的（尾段升华收束词）' },
      { term: 'all-round development', pos: 'n.', meaning: '全面发展（教育/成长类万能高分块）' },
    ],
    essay: {
      paragraphs: [
        {
          en: '**Given is a bar chart, clearly illustrating** people\'s views on children\'s outdoor activities. **Overall,** satisfying curiosity **ranks first at** 54.6%, **followed closely by** fostering observation skills **at** 54.5%. **By contrast,** improving physical fitness **and** enhancing parent-child interaction **stand at** 37.2% **and** 33.2% **respectively.**',
          zh: '所给是一幅柱状图，清晰展示了人们对儿童户外活动的看法。总体而言，满足好奇心以54.6%高居首位，紧随其后的是促进观察力，达到54.5%。相比之下，强身健体和增强亲子互动分别达到37.2%和33.2%。',
        },
        {
          en: '**Such statistics, apparently, reflect a noteworthy trend concerning** children\'s outdoor activities **in contemporary society.** **Then, what accounts for this phenomenon?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** ordinary families **to** pay greater attention to children\'s all-round development. **For another, compared with the past, an increasing number of people have realized the significance of** outdoor activities. **To be specific,** embracing nature **can bring them** better physical fitness, **inspire their passion for** exploring the world, **and help them** strengthen family bonds.',
          zh: '显然，这些数据反映了当代社会中关于儿童户外活动的一个值得关注的趋势。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得普通家庭能够更加关注孩子的全面发展。另一方面，与过去相比，越来越多的人已经意识到户外活动的重要性。具体而言，拥抱自然能够带给他们更好的身体素质，激发他们探索世界的热情，并帮助他们增进家庭纽带。',
        },
        {
          en: '**In the final analysis, I am convinced that this encouraging trend is bound to continue.** **On the one hand,** schools **are supposed to** organize more colorful outdoor courses for students. **On the other hand, it is advisable for** parents **to** encourage children to stay away from electronic screens **so that we can build a more harmonious and vibrant society.**',
          zh: '归根结底，我坚信这一令人鼓舞的趋势必将持续下去。一方面，学校应该为学生组织更多丰富多彩的户外课程。另一方面，建议家长鼓励孩子远离电子屏幕，从而让我们共同建设一个更加和谐且充满活力的社会。',
        },
      ],
      wordCount: 198,
    },
    extraExpressionsIntro: '用「瞪眼法」把下面 2025 / 2024 英二真题直接套进本母版（只需换这些槽位词，其余全部原样默写）：',
    extraExpressions: [
      { zh: '2025 英二（社区老人休闲）：首段 5 项写法', en: 'watching TV ranks first at 90.8%, followed by taking a walk at 68.3%. By contrast, gardening, reading, and playing chess stand at 34.7%, 31.8%, and 18.4% respectively.' },
      { zh: '2025 英二：二段群体动作 + 三段双主体', en: 'enabled elderly people to enjoy a more comfortable retirement | 主体A: local communities / 主体B: young people' },
      { zh: '2024 英二（劳动实践课）：⚠️别看反第1/2名', en: 'acquiring relevant knowledge ranks first at 91.3%, followed closely by improving hands-on skills at 84.8%. By contrast, feeling relaxed and enhancing teamwork stand at 54.4% and 32.6% respectively.' },
      { zh: '2024 英二：二段群体动作 + 三段双主体', en: 'enabled universities to offer richer hands-on learning opportunities | 主体A: universities / 主体B: college students' },
      { zh: '如果只有 3 项数据（单数谓语切换）', en: 'By contrast, [第3名] stands at [Z%].（注意单数用 stands）' },
      { zh: '如果是饼图（pie chart）', en: '把首句 bar chart 换成 pie chart 即可，后面 ranks first at / stand at 完全通用！' },
    ],
    goodSentences: [
      {
        en: '**For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has led many people to** rely excessively on electronic devices.',
        zh: '【负面现象切换开关】如果图表呈现负面问题，只需将原因一后半句 enabled ... to ... 替换为 led many people to + 负面行为！',
      },
      {
        en: '**In the final analysis, I am convinced that this issue deserves our sustained attention.**',
        zh: '【负面/争议话题尾段开关】把首句 this encouraging trend is bound to continue 替换为本句，丝滑切换为警示/建议语气。',
      },
      {
        en: '**For another, a case in point is myself. As a senior preparing for the postgraduate entrance exam, I find that** regular outdoor exercise helps me relieve stress and improve learning efficiency.',
        zh: '【王牌兜底卡 · 复用 small-02】考场如果第 2 条原因突然卡壳，直接甩出你早就背熟的“备考研究生亲身经历”，真挚自然且稳凑 28 词！',
      },
    ],
  },

  {
    id: 'tpl-big-02',
    category: 'template',
    number: 2,
    title: '大作文通用变体 ②：动态折线图 / 表格 / 双柱图',
    subtype: '大作文变体 · 仅换首段，二三段全默写',
    functions: ['动态趋势', '双柱对比', '倍数与百分点'],
    directions:
      '【二三段与母版 ① 完全同构！本篇你只需多背首段 3 句动态描述】\n以 2022 英语二真题（2018–2020 我国快递业务量双柱图）为载体。\nWrite an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '2018–2020年我国快递业务量变化情况（2022 英二真题）',
      unit: '单位：10亿件（billion）',
      note: '注：总体由 51 升至 83（稳步增长），农村由 12 升至 30（翻了一倍多 more than doubled）。',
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
    topicAnalysis:
      '★ 动态图表通杀法则（覆盖折线图 / 表格 / 动态双柱图）：\n1. 二三段直接沿用「通 01」母版，你只需要记住首段这 3 个核心去毒句干：\n   - 引入：`Given is a line chart / table / bar chart, clearly illustrating the striking changes in ... from [年1] to [年2].`\n   - 变化 A：`During this period, [A] rose steadily from ... to ...`\n   - 亮点 B / 拐点：`Meanwhile, [B] more than doubled / climbed sharply / declined noticeably from ... to ...`（单线无 B 时，用拐点句 `It is particularly noteworthy that the growth accelerated markedly after [拐点年].`）\n2. 彻底去毒：绝不把“变化”写成 `variance`（那是统计学方差！），也少用生硬的 `ascended`，用 `rose steadily / climbed sharply / more than doubled / declined noticeably / fluctuated around / remained stable at` 既地道又稳拿高分。',
    outline: [
      {
        section: '首段 · 动态趋势三句法',
        sentenceHint: '3 句 · 约 53 词',
        steps: ['clearly illustrating the striking changes + 年份区间', 'During this period 写对象 A 起止变化', 'Meanwhile / It is particularly noteworthy that 写翻倍亮点或加速拐点'],
      },
      {
        section: '二段 · 直接默写母版双引擎',
        sentenceHint: '5 句 · 约 88 词',
        steps: ['Such statistics 联系主旨 + 设问', 'For one thing 经济与科技赋能（母版原句）', 'For another 对比过去 + 三连排比好处（母版原句）'],
      },
      {
        section: '三段 · 直接默写双主体建议',
        sentenceHint: '3 句 · 约 52 词',
        steps: ['In the final analysis 趋势判断', '主体 A（快递企业）环保降本增效', '主体 B（消费者）绿色理性消费 + 社会升华'],
      },
    ],
    vocab: [
      { term: 'striking changes', pos: 'n.', meaning: '显著变化（替代易错词 variance）' },
      { term: 'rose steadily / climbed sharply', pos: 'v.', meaning: '稳步上升 / 急剧攀升' },
      { term: 'more than doubled', pos: 'v.', meaning: '翻了一倍多（动态图表最高亮表达）' },
      { term: 'accelerated markedly', pos: 'v.', meaning: '显著加速（单折线拐点神器）' },
      { term: 'percentage points', pos: 'n.', meaning: '百分点（如 an increase of 16.6 percentage points）' },
      { term: 'fluctuated around / remained stable at', pos: 'v.', meaning: '在……上下波动 / 稳定在……' },
      { term: 'packaging waste', pos: 'n.', meaning: '包装废弃物（环保与快递高频词）' },
      { term: 'logistics networks', pos: 'n.', meaning: '物流网络' },
    ],
    essay: {
      paragraphs: [
        {
          en: '**Given is a bar chart, clearly illustrating the striking changes in** China\'s express delivery volume **from** 2018 **to** 2020. **During this period,** the total number **rose steadily from** 51 billion **to** 83 billion. **Meanwhile, it is particularly noteworthy that** rural express parcels **more than doubled, climbing sharply from** 12 billion **to** 30 billion.',
          zh: '所给是一幅柱状图，清晰展示了2018年至2020年我国快递业务量的显著变化。在此期间，快递业务总量从510亿件稳步上升至830亿件。与此同时，尤其值得注意的是农村快递件数翻了一倍多，从120亿件急剧攀升至300亿件。',
        },
        {
          en: '**Such statistics, apparently, reflect a noteworthy trend concerning** the booming express delivery industry **in contemporary society.** **Then, what accounts for this phenomenon?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** urban and rural families **to** shop online with great convenience. **For another, compared with the past, an increasing number of people have realized the significance of** efficient logistics services. **To be specific,** express delivery **can bring them** tremendous convenience, **inspire their passion for** modern digital lifestyles, **and help them** save valuable time and energy.',
          zh: '显然，这些数据反映了当代社会中关于快递行业蓬勃发展的一个值得关注的趋势。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得城乡家庭能够极其便利地进行网上购物。另一方面，与过去相比，越来越多的人已经意识到高效物流服务的重要性。具体而言，快递服务能够带给他们极大的便利，激发他们对现代数字生活方式的热情，并帮助他们节省宝贵的时间和精力。',
        },
        {
          en: '**In the final analysis, I am convinced that this encouraging trend is bound to continue.** **On the one hand,** express companies **are supposed to** improve service efficiency while reducing packaging waste. **On the other hand, it is advisable for** consumers **to** practice green shopping habits **so that we can build a more harmonious and vibrant society.**',
          zh: '归根结底，我坚信这一令人鼓舞的趋势必将持续下去。一方面，快递企业应该在减少包装浪费的同时提升服务效率。另一方面，建议消费者践行绿色购物习惯，从而让我们共同建设一个更加和谐且充满活力的社会。',
        },
      ],
      wordCount: 205,
    },
    extraExpressionsIntro: '用「瞪眼法」套 2023 英二折线图、2025 英一表格与石雷鹏大作文 01：',
    extraExpressions: [
      { zh: '2023 英二（健康素养单折线）：首段拐点写法', en: 'Given is a line chart, clearly illustrating the striking changes in Chinese residents\' health literacy level from 2012 to 2021. During this period, the figure rose steadily from 8.80% to 25.40%, an increase of 16.6 percentage points. It is particularly noteworthy that the growth accelerated markedly after 2016.' },
      { zh: '2025 英一跨练（每百户耐用消费品表格）：注意用 table', en: 'Given is a table, clearly illustrating the striking changes in household appliance ownership from 2014 to 2023. During this period, air conditioners nearly doubled from 75.2 to 145.9. Meanwhile, washing machines and refrigerators rose steadily to 98.2 and 103.4 respectively.' },
      { zh: '动态上升 / 下降 / 波动 / 稳定 4 组安全动词', en: 'rose steadily / declined noticeably / fluctuated around ... / remained relatively stable at ...' },
      { zh: '2023 英二尾段双主体（注意单数 is！）', en: 'On the one hand, the government is supposed to invest more in public healthcare. On the other hand, it is advisable for individuals to adopt healthier lifestyles.' },
    ],
    goodSentences: [
      {
        en: '**By contrast,** traditional gasoline cars **fluctuated around** 1.1 million, **whereas** new-energy vehicles **rose steadily from** 0.79 million **to** 1.12 million.',
        zh: '【对比波动句】遇到一升一平/一升一降的动态表格或折线，用 By contrast ... fluctuated around ... whereas ... 一步到位。',
      },
      {
        en: '**During this period,** the figure **declined noticeably from** 70% **to** 30%.',
        zh: '【动态下降句】遇到数据下降趋势（如纸质书阅读比例下降），把 rose steadily 换成 declined noticeably 即可。',
      },
    ],
  },

  {
    id: 'tpl-big-03',
    category: 'template',
    number: 3,
    title: '大作文通用变体 ③：双图表与「图画+图表」复合题',
    subtype: '新风向必防 · 饼+柱双图 / 图画+图表',
    functions: ['双图表', '图画+图表', '正反痛点衔接'],
    isNewSyllabus: true,
    directions:
      '【专治 2024–2026 新风向：双图表 & 图画+图表！】\n以 2026 英语一真题（养老机器人接受度饼图 + 首要关注点柱图）为例，文末附「图画 + 图表」与「纯图画」首段秒切句。\nWrite an essay based on the charts below. In your essay, you should\n1) describe the charts briefly,\n2) interpret the charts, and\n3) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'dual_chart',
      title: '养老机器人消费者接受度与首要关注点调查（2026 跨考高危真题）',
      note: '注：左饼图总接受度 = 39.3% + 32.8% = 72.1%（超七成）；右柱图痛点首位是安全 46.3%、价格 24.9%。尾段必须回扣安全与价格！',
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
    topicAnalysis:
      '★ 复合题型（双图表 / 图画+图表 / 纯图画）秒杀秘籍：\n1. 双图表首段：把单图 `Given is a chart` 改成复数 `Given are two charts`，接着 `In the left pie chart, ...` + `In the right bar chart, ...`，两句话干脆利落收完两张图！\n2. 图画+图表首段（见下方高分变形句）：左图用 `The left drawing shows a vivid scene, in which there is [人物], [doing sth].`，右表用 `Meanwhile, the right chart clearly illustrates that ...`。\n3. 逻辑紧扣数据痛点：双图往往一边给“趋势/需求”，一边给“顾虑/问题”。本篇二段原因一写刚需（老龄化+科技），原因二顺势点出顾虑（安全与价格），尾段直接让企业+政府解决安全与价格，滴水不漏！',
    outline: [
      {
        section: '首段 · 左图右表双轨描述',
        sentenceHint: '3 句 · 约 60 词',
        steps: ['Given are two charts 总述双图主题', 'In the left pie chart 合并总接受度超七成', 'In the right bar chart 点出安全居首、价格便利其次'],
      },
      {
        section: '二段 · 母版引擎 + 痛点扣题',
        sentenceHint: '5 句 · 约 86 词',
        steps: ['Such statistics 联系智慧养老潜力与挑战', 'For one thing 经济科技与老龄化刚需（母版原句）', 'For another 对比过去消费更理性，既看重便利也关注安全与价格'],
      },
      {
        section: '三段 · 回扣痛点的双主体建议',
        sentenceHint: '3 句 · 约 52 词',
        steps: ['In the final analysis 持续关注判断', 'On the one hand 厂商严控安全与降低成本', 'On the other hand 监管与家庭合理选择 + 社会升华'],
      },
    ],
    vocab: [
      { term: 'smart elderly care', pos: 'n.', meaning: '智慧养老（2026–2027 超高频热点词）' },
      { term: 'full or partial acceptance', pos: 'n.', meaning: '完全或部分接受（切忌将部分接受误译为 neutral）' },
      { term: 'primary concerns', pos: 'n.', meaning: '首要关注点 / 核心顾虑' },
      { term: 'aging population', pos: 'n.', meaning: '人口老龄化' },
      { term: 'safety standards and affordability', pos: 'n.', meaning: '安全标准与价格可负担性' },
      { term: 'quality of life', pos: 'n.', meaning: '生活质量' },
      { term: 'establish clear regulations', pos: 'v.', meaning: '制定明确规范' },
    ],
    essay: {
      paragraphs: [
        {
          en: '**Given are two charts, clearly illustrating** consumers\' acceptance of and primary concerns about elderly-care robots. **In the left pie chart,** over 72% of respondents show full (39.3%) or partial (32.8%) acceptance, **while** 27.9% reject them. **In the right bar chart,** safety **ranks first at** 46.3%, **followed by** price **at** 24.9% **and** convenience **at** 10.7%.',
          zh: '所给是两幅图表，清晰展示了消费者对养老机器人的接受度与首要关注点。在左侧饼图中，超过72%的受访者表示完全接受（39.3%）或部分接受（32.8%），而27.9%的人表示不接受。在右侧柱状图中，安全以46.3%高居首位，紧随其后的是价格（24.9%）和便利性（10.7%）。',
        },
        {
          en: '**Such statistics, apparently, reflect a noteworthy trend concerning** smart elderly care **in contemporary society.** **Then, what accounts for this phenomenon?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** aging families **to** seek convenient technological tools for daily caregiving. **For another, compared with the past, an increasing number of people have realized the significance of** product reliability. **To be specific,** although robots **can bring** seniors daily assistance **and help them** improve their quality of life, consumers naturally worry about safety standards and affordability.',
          zh: '显然，这些数据反映了当代社会中关于智慧养老的一个值得关注的趋势。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得老龄化家庭能够寻求便捷的科技工具来辅助日常照护。另一方面，与过去相比，越来越多的人已经意识到产品可靠性的重要性。具体而言，尽管机器人能为老年人带来日常协助并帮助他们提高生活质量，但消费者自然会担心安全标准与价格可负担性。',
        },
        {
          en: '**In the final analysis, I am convinced that this issue deserves our sustained attention.** **On the one hand,** manufacturers **are supposed to** prioritize safety testing and lower production costs. **On the other hand, it is advisable for** authorities **to** establish clear regulations **so that we can build a more harmonious and vibrant society.**',
          zh: '归根结底，我坚信这一问题值得我们持续关注。一方面，制造商应该优先做好安全测试并降低生产成本。另一方面，建议主管部门制定明确的行业规范，从而让我们共同建设一个更加和谐且充满活力的社会。',
        },
      ],
      wordCount: 207,
    },
    extraExpressionsIntro: '考场万一考「纯图画」或「图画+图表」，直接把首段切换为下面 2 组微开头（二三段照常默写！）：',
    extraExpressions: [
      { zh: '【图画+图表】首段万能拼接句（如无障碍通道/急救普及）', en: 'The left drawing shows a vivid scene, in which there is a disabled person moving easily along an accessible pathway. Meanwhile, the right chart clearly illustrates that the proportion rose steadily from 56% to 85%.' },
      { zh: '【纯图画·单图】首段万能三句', en: 'Given is a simple yet thought-provoking drawing. In the picture, there is [主体], [doing sth], with [细节]. Below the picture, a caption reads that "[图下文字]".' },
      { zh: '【纯图画·双图对比】首段万能句', en: 'Given are two simple yet contrasting drawings. In the left picture, there is ... However, in the right picture, ...' },
      { zh: '图画类二段衔接句（注意单复数！）', en: 'Such a scene, apparently, reflects ...（单图用 reflects） / Such a scene and the statistics above, apparently, reflect ...（图画+图表用 reflect）' },
    ],
    goodSentences: [
      {
        en: '**Given is a simple yet thought-provoking drawing. In the picture, there is** a young man **looking closely at** his smartphone **with** a stack of unread books beside him.',
        zh: '【纯图画示范句】记住“there is + 人物 + doing 动作 + with 伴随物品”万能描图结构，任何漫画都能 10 秒写完零语法错！',
      },
      {
        en: 'What if you forget "accessible pathways"? Write: special roads for disabled people. Forget "curiosity"? Write: the desire to learn new things.',
        zh: '【王无术解释大法提醒】考场描图或读表遇到不会拼的具体词，立刻用简单定语/短语解释，零扣分远胜拼错长词！',
      },
    ],
  },

  {
    id: 'tpl-big-04',
    category: 'template',
    number: 4,
    title: '大作文通用变体 ④：2027 新大纲材料作文（负面开关+亲历兜底）',
    subtype: '2027 新大纲必防 · 材料议论文',
    functions: ['材料观点', '负面切换开关', '考研生亲历兜底'],
    isNewSyllabus: true,
    directions:
      '【2027 新大纲核心防爆胎篇！】\n以 2027 新大纲样题（青少年失去自由漫游权利、转而依赖科技社交与休闲）为载体，完整演示「材料开头 ④ + 负面开关 + 考研生亲历兜底卡」。\nRead the following excerpt from an article and write an essay. In your essay, you should explain whether or to what extent you agree with the author. Support your argument with reasons and relevant examples.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'excerpt',
      title: '2027 新大纲模拟样题材料节选',
      excerptEn:
        'Studies in the U.S. and the U.K. show that children today have largely lost the freedom to wander independently outdoors. As a result, many youngsters turn to digital technology to socialize, relax, and learn.',
      excerptZh:
        '美英研究表明，如今的儿童在很大程度上失去了户外独立自由漫游的权利。因此，许多青少年转向数字科技来社交、放松和学习。',
    },
    topicAnalysis:
      '★ 新大纲材料作文“抄题 + 亲历兜底”无敌打法：\n1. 首段直接抄材料高频词！把材料里的核心论点装进 `Given is a simple yet enlightening excerpt from an article, in which the author argues that ...`（完全避免自己硬编生词），第二句直接亮明态度 `From my perspective, I strongly agree with this viewpoint.`。\n2. 二段激活【负面开关】+【考研生亲历兜底卡】：\n   - 原因一：把母版里的 `enabled ... to ...` 切换成 `led many youngsters to ...`（科技发展导致过度依赖电子屏幕）；\n   - 原因二：题目明确要求 `relevant examples`，直接甩出你在小作文 `small-02` 早就背得滚瓜烂熟的 **`A case in point is myself. As a senior preparing for the postgraduate entrance exam, I find that ...`**！真挚、贴题、稳凑 35 词，比任何生硬学术假论文都高一档！\n3. 三段照常默写双主体建议（父母与学校 + 青少年个人）。',
    outline: [
      {
        section: '首段 · 摘抄材料观点 + 表明立场',
        sentenceHint: '2 句 · 约 42 词',
        steps: ['Given is a simple yet enlightening excerpt 引述材料主旨', 'From my perspective 明确表态支持'],
      },
      {
        section: '二段 · 负面宏观开关 + 考研生亲历举证',
        sentenceHint: '4 句 · 约 86 词',
        steps: ['this viewpoint is particularly worth attention 总起', 'For one thing 科技进步负面开关（led ... to）', 'For another 甩出 A case in point is myself 亲身例证'],
      },
      {
        section: '三段 · 照常默写双主体建议',
        sentenceHint: '3 句 · 约 52 词',
        steps: ['In the final analysis 值得持续关注', 'On the one hand 家长与学校给予自由探索空间', 'On the other hand 青少年理性使用科技 + 社会升华'],
      },
    ],
    vocab: [
      { term: 'enlightening excerpt', pos: 'n.', meaning: '富有启发性的节选（材料作文首段核心词）' },
      { term: 'viewpoint / argument', pos: 'n.', meaning: '观点 / 论点' },
      { term: 'compelling reasons', pos: 'n.', meaning: '令人信服的理由' },
      { term: 'rely excessively on', pos: 'v.', meaning: '过度依赖……（负面现象万能动词块）' },
      { term: 'screen addiction', pos: 'n.', meaning: '电子屏幕沉迷' },
      { term: 'A case in point is myself', pos: 'phr.', meaning: '一个典型例子就是我自己（复用 small-02 王牌句）' },
      { term: 'in a rational way', pos: 'adv.', meaning: '以理性的方式' },
    ],
    essay: {
      paragraphs: [
        {
          en: '**Given is a simple yet enlightening excerpt from an article, in which the author argues that** children have lost the freedom to wander outdoors and thus turn to technology to socialize, relax, and learn. **From my perspective, I strongly agree with this viewpoint.**',
          zh: '所给是一段简短而富有启发性的文章节选，作者在文中指出，儿童已经失去了户外自由漫游的权利，因而转向科技来社交、放松和学习。在我看来，我完全赞同这一观点。',
        },
        {
          en: '**To my understanding, this viewpoint is particularly worth attention for at least two compelling reasons.** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has led many youngsters to** rely excessively on smartphones and online platforms when outdoor space becomes limited. **For another, a case in point is myself.** **As a senior preparing for the postgraduate entrance exam, I find that** whenever I feel stressed, I tend to chat with friends or relax on my phone rather than walk outdoors with my parents.',
          zh: '在我看来，这一观点特别值得关注，至少有两个令人信服的理由。一方面，近年来当代社会的典型特征是经济与科技的飞速发展，当户外空间受限时，这导致许多青少年过度依赖智能手机和网络平台。另一方面，一个典型的例子就是我自己。作为一名正在准备研究生入学考试的大四学生，我发现每当感到压力时，我往往更倾向于在手机上与朋友聊天或放松，而不是和父母一起去户外散步。',
        },
        {
          en: '**In the final analysis, I am convinced that this issue deserves our sustained attention.** **On the one hand,** parents and schools **are supposed to** give children more space and freedom to explore nature. **On the other hand, it is advisable for** young people **to** use digital technology in a rational way **so that we can build a more harmonious and vibrant society.**',
          zh: '归根结底，我坚信这一问题值得我们持续关注。一方面，家长和学校应该给予孩子更多探索自然的空间和自由。另一方面，建议年轻人以理性的方式使用数字科技，从而让我们共同建设一个更加和谐且充满活力的社会。',
        },
      ],
      wordCount: 197,
    },
    extraExpressionsIntro: '套写石雷鹏「奖励式教育（big-10）」或其他辩证类材料题的微调替换：',
    extraExpressions: [
      { zh: '双面辩证表态句（不完全赞同时用）', en: 'From my perspective, this viewpoint makes good sense, though it deserves a balanced look.' },
      { zh: '套“奖励式教育（big-10）”首段抄题', en: 'in which the author argues that incentive-based parenting works in the short term, yet harms children\'s internal motivation in the long run.' },
      { zh: '套“奖励式教育”考研生亲历例证', en: 'As a senior preparing for the postgraduate entrance exam, I find that it is inner passion rather than external rewards that enables me to study hard every day.' },
      { zh: '其他负面现象高频替词', en: 'neglect face-to-face communication（忽视面对面交流） / lose basic practical skills（丧失基本实践技能） / chase short-term rewards（追逐短期奖励）' },
    ],
    goodSentences: [
      {
        en: '**It is** internal motivation **that enables** us **to** maintain lasting enthusiasm and achieve genuine progress.',
        zh: '【万能强调句插件】复用你已背熟的 small-02/07 强调句型 `It is ... that enables ... to ...`，材料作文随时插入提亮句式！',
      },
      {
        en: 'Modern technology **can be likened to** a double-edged sword, bringing both convenience and potential risks.',
        zh: '【双面比喻句】遇到讨论 AI / 手机 / 社交媒体利弊的材料或图画题，一句“双刃剑”直接定调。',
      },
    ],
  },

  {
    id: 'tpl-small-01',
    category: 'template',
    number: 5,
    title: '小作文通用母版 ①：私人邮件（感受排比 + 询问详情）',
    subtype: '小作文母版 · 抄题法 + 积木3/4',
    functions: ['回复好友', '谈感受与夸赞', '询问详情'],
    directions:
      '【90% 复用你已背熟的 small-01~07 骨头！搭配王无术抄题法】\n以 2026 英语二小作文真题（回复好友 Jack 来华旅游视频）为例，演示如何精准避开“硬套建议/统计学”的答非所问雷区。\nSuppose your friend Jack has shared with you a video of his family\'s travel in China. Write an email to tell him\n1) how you feel about the video, and\n2) your wish to learn more about their travel.\nWrite your answer in about 100 words on the ANSWER SHEET. Use "Li Ming" instead.',
    promptMaterial: { type: 'none' },
    topicAnalysis:
      '★ 小作文“4 选 2 乐高积木 + 抄题转写”法则：\n1. 审清收件人语气：2024/2025/2026 连续三年英二小作文都是写给好友（Jack / John）的私人邮件！严禁套用“The details can be listed as follows”等官方通知腔，落款用 `Best wishes,` 或 `Yours,` 最自然得体。\n2. 抄题转写：把题干中的 `the video of your family\'s travel in China`、`learn more about your travel` 直接抄进首段和二段，零拼写失误且 100% 扣题。\n3. 积木组合：本题指令 = “谈感受 + 问详情”，直接拼入 **【积木 3 · 感受与三连排比】+【积木 4 · 询问详情】**，绝不瞎扯学生活动中心！',
    outline: [
      {
        section: '首段 · 亲切寒暄 + 抄题点目的',
        sentenceHint: '2 句 · 约 30 词',
        steps: ['It is so great to 抄题干收到视频', 'I am writing for the purpose of 抄题干两个指令'],
      },
      {
        section: '二段 · 积木 3（感受排比）+ 积木 4（询问详情）',
        sentenceHint: '3 句 · 约 68 词',
        steps: ['To begin with, I was deeply impressed by 谈真实感受', 'Moreover 三连排比夸赞视频价值', 'Besides, I am quite curious to learn more about 追问 2 个细节'],
      },
      {
        section: '三段 · 好友自然收尾',
        sentenceHint: '2 句 · 约 19 词',
        steps: ['I am looking forward to 期待回信', '欢迎分享更多故事/问题'],
      },
    ],
    vocab: [
      { term: 'be deeply impressed by', pos: 'v.', meaning: '对……印象深刻（感受类万能启动）' },
      { term: 'breathtaking scenery', pos: 'n.', meaning: '令人惊叹的风景' },
      { term: 'arouse one\'s passion for', pos: 'v.', meaning: '唤起对……的热情（复用 small-01/05）' },
      { term: 'unique and memorable experience', pos: 'n.', meaning: '独特而难忘的体验' },
      { term: 'be quite curious to learn more about', pos: 'v.', meaning: '很想进一步了解……（询问详情万能句）' },
      { term: 'local snacks / delicacies', pos: 'n.', meaning: '当地小吃 / 美食' },
    ],
    essay: {
      salutation: 'Dear Jack,',
      paragraphs: [
        {
          en: '**It is so great to** receive the video of your family\'s travel in China! **Today, I am writing for the purpose of** sharing how I feel about it **and** expressing my wish to learn more about your journey.',
          zh: '很高兴收到你们一家在中国旅游的视频！今天我写信是为了分享我对这段视频的感受，并表达我想进一步了解你们旅程的愿望。',
        },
        {
          en: '**To begin with, I was deeply impressed by** the warm smiles of your family and the breathtaking scenery you captured. **Moreover,** such a wonderful video **can bring** viewers **great opportunities to** appreciate China\'s beauty, **arouse their passion for** traveling, **and help you** preserve a unique and memorable experience. **Besides, I am quite curious to learn more about** your travel, **such as** which city impressed you most **and** what local snacks you tried.',
          zh: '首先，你们一家温暖的笑容以及你镜头下令人惊叹的风景给我留下了深刻印象。此外，这样一段精彩的视频能带给观众欣赏中国美景的好机会，唤起他们对旅行的热情，并帮助你们珍藏一段独特而难忘的体验。另外，我很想进一步了解你们的旅程，比如哪座城市让你印象最深，以及你们品尝了哪些当地小吃。',
        },
        {
          en: '**I am looking forward to** hearing from you soon. **Please feel free to share more stories whenever you are free.**',
          zh: '我期待尽快收到你的回信。有空的时候随时和我分享更多趣事吧。',
        },
      ],
      closing: 'Best wishes,',
      signature: 'Li Ming',
      wordCount: 130,
    },
    extraExpressionsIntro: '小作文遇到「感谢 / 申请 / 道歉」等其余指令时的 1 秒替换积木（均来自你已背的 small-04/06/07）：',
    extraExpressions: [
      { zh: '【感谢信替换】把 To begin with 句换成', en: 'To begin with, it was your tremendous help that enabled me to enjoy a fruitful experience. Thus, I am deeply grateful to you for your kindness.' },
      { zh: '【申请信替换】首段+二段优势+尾段', en: 'As a senior student who is quite interested in [主题], I am writing for the purpose of applying for [职位]. ... Compared with others, I possess richer experience in [领域]. ... If I am lucky enough to be accepted, I will do my utmost to fulfill my duties.' },
      { zh: '【道歉信替换】寒暄+原因+补救', en: 'I am deeply sorry to tell you that I cannot make it since I have been exceedingly busy preparing for an important exam. To make up for this, I suggest that we [补救方案].' },
      { zh: '【称呼与落款铁律】好友 vs 正式', en: '好友：Dear Jack, ... Best wishes, / Yours, Li Ming | 正式/官方：Dear Sir or Madam, ... Yours sincerely, Li Ming' },
    ],
    goodSentences: [
      {
        en: '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
        zh: '【小作文最高频万能收尾】沟通/邀请/计划/建议类写给朋友的邮件，这一句全部通吃！',
      },
    ],
  },

  {
    id: 'tpl-small-02',
    category: 'template',
    number: 6,
    title: '小作文通用母版 ②：邀请 / 计划建议 / 活动通知',
    subtype: '小作文母版 · 积木1/2 + 通知视角秒切',
    functions: ['主动邀请', '三步计划建议', '通知视角切换'],
    directions:
      '【一套打通邀请信、建议/调研计划、以及校园通知！】\n以 2025 英语二小作文真题（主动邀请好友 John 参演中国古典名著短剧）为载体；文末附 2024 古镇调研计划（积木 2 三步走）与通知秒切版。\nSuppose you are planning a short play based on a classic Chinese novel. Write your friend John an email to\n1) introduce the play, and\n2) invite him to take part in it.\nWrite your answer in about 100 words on the ANSWER SHEET. Use "Li Ming" instead.',
    promptMaterial: { type: 'none' },
    topicAnalysis:
      '★ 本篇重点防雷 + 视角秒切：\n1. 防踩雷：本题是你**主动发起邀请**，千万别习惯性写出 "Thanks for your email"！主动发信统一用 `I hope everything is going well with you. I am writing for the purpose of ...`。\n2. 积木 1（活动时间地点特征）+ 积木 3（三连排比好处）：你早就背熟的 `is scheduled to ... in the Center of Students\' Activities and last for ...` 和 `is characterized by` 在这里才是真正对口的正解！\n3. 书信 ↔ 通知 1 秒切换：如果考**通知/告示（Notice）**，去掉 `Dear John,`，居中写 `Notice` + 右上角日期，第一段改为 `This notice is for the purpose of inviting you to attend ...`，结尾改为 `We are looking forward to your active participation.`，落款 `The Students\' Union`，第二段整段不用改！',
    outline: [
      {
        section: '首段 · 主动寒暄 + 抄题邀请',
        sentenceHint: '2 句 · 约 28 词',
        steps: ['I hope everything is going well with you 主动开场', 'I am writing for the purpose of 介绍并邀请'],
      },
      {
        section: '二段 · 积木 1（时间地点特征）+ 积木 3（参演好处）',
        sentenceHint: '3 句 · 约 72 词',
        steps: ['To begin with 交代改编背景、时间与地点', 'In addition, it is characterized by 精彩环节', 'Moreover 参与它能带来的三连排比好处'],
      },
      {
        section: '三段 · 期待回复与征询意见',
        sentenceHint: '2 句 · 约 20 词',
        steps: ['I am looking forward to 期待答复', '欢迎随时沟通任何问题'],
      },
    ],
    vocab: [
      { term: 'be adapted from', pos: 'v.', meaning: '改编自……（古典名著短剧高频）' },
      { term: 'be scheduled to take place', pos: 'v.', meaning: '定于……举行（活动/通知万能句干）' },
      { term: 'the Center of Students\' Activities', pos: 'n.', meaning: '学生活动中心（活动类真题万能地点）' },
      { term: 'engaging activities / parts', pos: 'n.', meaning: '引人入胜的活动/环节' },
      { term: 'tentative plan', pos: 'n.', meaning: '初步计划（2024 调研计划类高频词）' },
      { term: 'conduct a survey on', pos: 'v.', meaning: '开展关于……的调研' },
    ],
    essay: {
      salutation: 'Dear John,',
      paragraphs: [
        {
          en: '**I hope everything is going well with you.** **I am writing for the purpose of** introducing a short play based on a classic Chinese novel **and** inviting you to take part in it.',
          zh: '希望你近来一切顺利。我写信是为了向你介绍一部改编自中国古典名著的短剧，并邀请你参与演出。',
        },
        {
          en: '**To begin with,** this play, adapted from Journey to the West, **is scheduled to take place at** 19:00 next Saturday **in the Center of Students\' Activities and last for** approximately two hours. **In addition, it is characterized by** a variety of engaging parts, **including** vivid dialogues and traditional costumes. **Moreover,** participating in it **can bring you great opportunities to** experience traditional Chinese culture, **arouse your passion for** literature, **and help you** make new friends.',
          zh: '首先，这部改编自《西游记》的短剧定于下周六晚七点在学生活动中心上演，时长约两小时。此外，它的特色在于包含许多引人入胜的环节，包括生动的对白与传统服饰。而且，参与其中能为你带来体验中国传统文化的绝佳机会，唤起你对文学的热情，并帮助你结交新朋友。',
        },
        {
          en: '**I am looking forward to** your favorable reply. **Please let me know if you have any suggestions or questions.**',
          zh: '我期待你的积极回复。如果你有任何建议或疑问，请随时告诉我。',
        },
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
      wordCount: 127,
    },
    extraExpressionsIntro: '遇到「提建议 / 调研计划（如 2024 英二）」或「校园通知」时的 1 秒积木替换：',
    extraExpressions: [
      { zh: '【积木 2 · 计划/建议三步走】直接套 2024 英二古镇老宅调研', en: 'To begin with, it is advisable for us to search online for the historical background before setting off. In addition, we are supposed to take photos of the old houses and interview local residents during our visit, and finally summarize our findings into a short report.' },
      { zh: '【通知视角 · 首段切换】去掉 Dear，居中 Notice + 右上角日期', en: 'This notice is for the purpose of inviting all students to attend a cultural festival.' },
      { zh: '【通知视角 · 尾段与落款】', en: 'We are looking forward to your active participation. — The Students\' Union' },
    ],
    goodSentences: [
      {
        en: '**To begin with, it is advisable for** you **to** [建议 1]. **In addition,** you **are supposed to** [建议 2], **and finally** [建议 3].',
        zh: '【万能建议/计划三步走骨头】任何建议信、行程安排、合作计划题，直接填 3 个具体动词短语，稳拿高分档！',
      },
    ],
  },

  {
    id: 'tpl-small-03',
    category: 'template',
    number: 7,
    title: '小作文新大纲专版 ③：极简会议纪要（4 句话闭眼默写）',
    subtype: '2027 新大纲必防 · 会议纪要专版',
    functions: ['会议纪要', '规范元信息头', '客观过去时'],
    isNewSyllabus: true,
    directions:
      '【2027 新大纲新增重点！仅 4 句话，千万别套书信体！】\nSuppose your class / club held a meeting to discuss a campus issue (e.g., preventing food waste / organizing a volunteer event). Write the minutes of the meeting.\nWrite your answer in about 100 words on the ANSWER SHEET. Use "Li Ming" instead.',
    promptMaterial: { type: 'none' },
    topicAnalysis:
      '★ 新大纲会议纪要防翻车铁律（背死这 4 句，考到直接降维打击）：\n1. 绝对不能用书信体！不能写 "Dear..."、"I am writing..."、"Looking forward to your reply"。\n2. 规范 4 行元信息头：`Minutes of the Meeting on [抄题干议题]`、`Date:`、`Venue:`、`Attendees:`，末尾落款 `Recorded by: Li Ming`。\n3. 时态统一用**一般过去时**记录会议经过（`was held`、`introduced`、`pointed out`、`shared`、`agreed`），只在转述普遍道理和建议时用一般现在时（`is particularly worth attention`、`are supposed to`）。',
    outline: [
      {
        section: '第 1 段 · 4 行规范头信息 + 会议目的与共识',
        sentenceHint: '1 句 · 约 21 词',
        steps: ['Minutes / Date / Venue / Attendees 规范头信息', 'This meeting was held for the purpose of discussing...', 'all participants reached a consensus'],
      },
      {
        section: '第 2 段 · 现状引出 + 与会者两条建议',
        sentenceHint: '2 句 · 约 49 词',
        steps: ['To begin with 主持人指出问题值得关注', 'In addition 与会者提出 supposed to + advisable for 两条建议'],
      },
      {
        section: '第 3 段 · 最终决议与具体举措',
        sentenceHint: '1 句 · 约 26 词',
        steps: ['Finally, we agreed to take immediate action', 'such as 举出 2 个具体可行做法 + Recorded by: Li Ming'],
      },
    ],
    vocab: [
      { term: 'Minutes of the Meeting on ...', pos: 'n.', meaning: '关于……的会议纪要（标准标题）' },
      { term: 'Date / Venue / Attendees', pos: 'n.', meaning: '日期 / 地点 / 与会人员（规范三件套）' },
      { term: 'reached a consensus', pos: 'v.', meaning: '达成共识（会议纪要高分动词块）' },
      { term: 'chairperson / participants', pos: 'n.', meaning: '主持人 / 与会者' },
      { term: 'be particularly worth attention', pos: 'phr.', meaning: '特别值得关注（复用 small-10）' },
      { term: 'take immediate action', pos: 'v.', meaning: '立即采取行动' },
      { term: 'Recorded by: Li Ming', pos: 'phr.', meaning: '记录人：李明（标准纪要落款）' },
    ],
    essay: {
      title: 'Minutes of the Meeting on Preventing Food Waste',
      metaLines: [
        { en: 'Date: June 20, 2026', zh: '日期：2026年6月20日' },
        { en: 'Venue: Classroom 201', zh: '地点：201教室' },
        { en: 'Attendees: All members of Class 1', zh: '与会人员：一班全体成员' },
      ],
      paragraphs: [
        {
          en: '**This meeting was held for the purpose of discussing** how to prevent food waste on campus, **and all participants reached a consensus after an active discussion.**',
          zh: '本次会议旨在讨论如何在校园内杜绝食物浪费，经过热烈讨论，全体与会人员达成了一致共识。',
        },
        {
          en: '**To begin with, the chairperson introduced the current situation and pointed out that** wasting food in the canteen **is particularly worth attention.** **In addition, several participants shared practical suggestions, noting that we are supposed to** cherish every grain **and it is advisable for us to** raise students\' awareness of saving resources.',
          zh: '首先，主持人介绍了当前现状，并指出食堂中的食物浪费现象特别值得关注。此外，多位与会人员分享了切实可行的建议，指出我们应当珍惜每一粒粮食，并建议大家提高同学们节约资源的意识。',
        },
        {
          en: '**Finally, we agreed to take immediate action to** reduce food waste in daily life, **such as** ordering only what we can finish **and** putting up posters in the dining hall.',
          zh: '最后，我们一致同意立即采取行动减少日常生活中的食物浪费，例如按需点餐以及在食堂张贴宣传海报。',
        },
      ],
      signature: 'Recorded by: Li Ming',
      wordCount: 126,
    },
    extraExpressionsIntro: '遇到其他常见会议纪要议题（志愿服务 / 环保 / 校园文化节 / 学术交流）的 1 秒槽位替换：',
    extraExpressions: [
      { zh: '议题：筹备校园志愿活动', en: 'how to organize the upcoming volunteer activity | recruit enthusiastic volunteers | provide basic training and divide clear tasks' },
      { zh: '议题：筹备读书分享会/文化节', en: 'how to arrange the campus cultural festival | design engaging sessions | promote the event online and confirm the schedule' },
      { zh: '议题：讨论 AI 工具合理使用规范', en: 'how to guide students to use AI tools properly | avoid over-reliance on AI | verify information carefully and finish assignments independently' },
      { zh: '⚠️ 单复数注意', en: '主语为动名词/单数概念（如 wasting food）用 is particularly worth attention；若主语为复数名词（如 these issues）则改为 are particularly worth attention！' },
    ],
    goodSentences: [
      {
        en: '**Finally, we agreed to take immediate action to** put these plans into practice, **and** each group will report its progress next week.',
        zh: '【万能会议收尾变体】如果题目侧重“分工与跟进”，用这一句收尾极具真实职场/社团会议质感。',
      },
    ],
  },
];
