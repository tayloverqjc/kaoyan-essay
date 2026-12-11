import { EssayItem } from '../types';

/**
 * 考前 9 天 · 真·极简唯一通用默写模板（严格只有 2 篇：大 1 + 小 1）
 *
 * 1. 彻底废除“顶部切换 7 篇不同文章”的伪合并！
 *    - 大作文（tpl-big）：页面永远只有同 1 篇闭环模板；只在「第 1 段旁边」局部切换 4 种 2–3 句微开头（静态柱饼 / 动态折线表格 / 图画 / 新大纲材料），切换时第 2、3 段一个字母都不动！
 *    - 大作文二三段采用「零临场造句闭环骨架」（二三段 90% 固定词全焊死，无需临场自己编动词长短语，只填题干抄下来的【主题词】+【人群/双主体】即可成文）。
 *    - 小作文（tpl-small）：只在「头部旁边」切格式外壳（书信 / 通知 / 新大纲纪要），在「第 2 段旁边」切 3 块已背熟指令积木（活动邀请 / 计划建议 / 谈感受+提问）。
 */

const BIG_P1_STATIC = {
  en: '**Given is a bar chart, clearly illustrating** people\'s views on children\'s outdoor activities. **Overall,** satisfying curiosity **ranks first at** 54.6%, **followed closely by** fostering observation skills **at** 54.5%. **By contrast,** improving physical fitness **and** enhancing parent-child interaction **stand at** 37.2% **and** 33.2% **respectively.**',
  zh: '所给是一幅柱状图，清晰展示了人们对儿童户外活动的看法。总体而言，满足好奇心以54.6%高居首位，紧随其后的是促进观察力，达到54.5%。相比之下，强身健体和增强亲子互动分别达到37.2%和33.2%。',
};

const BIG_P2_POSITIVE = {
  en: '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** children\'s outdoor activities. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has provided solid conditions and rich choices in this area.** **For another, compared with the past, an increasing number of people have realized the significance of** satisfying curiosity and fostering observation skills. **To be specific,** such activities **can bring** children better physical fitness, **arouse their passion for a better life, and help them improve their overall well-being.**',
  zh: '显然，上述内容揭示了关于儿童户外活动的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这为该领域提供了坚实的条件与丰富的选择。另一方面，与过去相比，越来越多的人已经意识到满足好奇心和培养观察力的重要性。具体而言，这类活动能够带给孩子们更好的身体素质，激发他们对美好生活的热情，并帮助他们提升整体身心健康。',
};

const BIG_P3_POSITIVE = {
  en: '**In the final analysis, I am convinced that this positive phenomenon will become increasingly widespread.** **On the one hand,** schools and communities **are supposed to offer stronger support and guidance for** children\'s outdoor activities. **On the other hand, it is advisable for** parents **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
  zh: '归根结底，我坚信这一积极现象将会越来越普及。一方面，学校和社区应该为儿童户外活动提供更有力的支持与引导。另一方面，建议家长在这方面做出积极而理性的努力，从而让我们共同建设一个更加和谐且充满活力的社会。',
};

const SMALL_P1_ACTIVITY_LETTER = {
  en: '**I hope everything is going well with you.** **I am writing for the purpose of** introducing a short play based on a classic Chinese novel **and** inviting you to take part in it.',
  zh: '希望你近来一切顺利。我写信是为了向你介绍一部改编自中国古典名著的短剧，并邀请你参与其中。',
};

const SMALL_P2_ACTIVITY = {
  en: '**To begin with,** this short play **is scheduled to take place at** 19:00 next Saturday **in the Center of Students\' Activities and last for** approximately two hours. **In addition, it is characterized by** a variety of engaging parts, **including** vivid dialogues and traditional costumes. **Moreover, participating in it can bring you great opportunities to** experience Chinese culture, **arouse your passion for** classic literature, **and help you** make new friends.',
  zh: '首先，这部短剧定于下周六晚七点在学生活动中心举行，时长约两小时。此外，它的特色在于包含多种引人入胜的环节，包括生动的对白和传统服饰。而且，参与其中能为你带来体验中国文化的绝佳机会，唤起你对古典文学的热情，并帮助你结交新朋友。',
};

const SMALL_P3_LETTER = {
  en: '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
  zh: '我期待早日收到你的回信。如果你有任何建议或疑问，请随时告诉我。',
};

export const UNIVERSAL_TEMPLATES: EssayItem[] = [
  {
    id: 'tpl-big',
    category: 'template',
    number: 1,
    title: '大作文唯一通用模板（零造句闭环二三段 + 首段旁局部切）',
    subtype: '大作文真·1 篇通杀 · 只填主题词与人群',
    functions: ['二三段90%闭环焊死', '首段4题型局部切', '零临场造句'],
    isNewSyllabus: true,
    directions:
      '【大作文只背这 1 篇！】直接点正文「第 1 段」旁边的按钮切换静态表/动态表/图画/新大纲材料——你会亲眼看到：第 2 段和第 3 段一个字母都不变！而且二三段已做成闭环默写体，考场无需自己临场编动词短语，只填题干【主题词】与【人群/双主体】直接成文！',
    promptMaterial: {
      type: 'bar_chart',
      title: '某项关于儿童户外活动看法的调查（2026 英二真题 · 静态/多选柱图）',
      unit: '占比（%）',
      note: '注：多项选择调查（各项之和超过 100%）。严禁用 percentage accounts for，统一用 ranks first at / stand at ... respectively 通杀单选饼图与多选柱图！',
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
      '★ 为什么这版“既能闭眼默写，又能避开空洞模板压分”？\n1. 二段「谜底就在谜面上」数据回扣（白捡 1.5–2 分，零额外造词！）：你第一段本来就写过图表的第 1、2 名（如 2026 的 satisfying curiosity / fostering observation skills / physical fitness），直接把它们“抄”进二段的 `realized the significance of [首段第1名/核心亮点]` 和 `can bring [人群] [贴题具体好处，实在想不出才用 great benefits 保底]`！既不增加 1 个字的背诵量，又能让阅卷老师一眼看到你在“解读图表数据”！\n2. 细节避坑：若图里第 1 名是“看电视”这类具体消遣（如 2025 老人休闲），别硬写 `significance of watching TV`，换成第 2 名或打包短语（如 `simple pastimes like walking and reading`）。\n3. 主语从句通杀四题型：二段开头 `What is presented above, apparently, reveals...` 无论前面是柱图、折线、表格、图画还是新大纲文字材料，100% 严丝合缝且永用单数 `reveals`；结尾 `help them improve their overall well-being` 地道自然、零拼写隐患。',
    outline: [
      {
        section: '首段 · 静态/多选数据三句法（右侧可局部切 4 题型）',
        sentenceHint: '3 句 · 约 47 词',
        steps: ['Given is a bar/pie chart 交代标题', '第1名 ranks first at + 第2名 followed closely by', 'By contrast 后两项 stand at ... respectively'],
      },
      {
        section: '二段 · 唯一闭环双引擎 + 抄首段数据回扣（全题型纹丝不动！）',
        sentenceHint: '5 句 · 约 86 词',
        steps: ['What is presented above 揭示现象 + 设问', 'For one thing 经济科技提供坚实条件与丰富选择（0槽位！）', 'For another 抄首段第1/2名回扣解读 + improve their overall well-being'],
      },
      {
        section: '三段 · 唯一闭环总结与双主体建议（全题型纹丝不动！）',
        sentenceHint: '3 句 · 约 55 词',
        steps: ['In the final analysis 现象愈发普及（0槽位！）', '复数主体 A 提供更有力支持与引导（只填主体A+主题词）', '主体 B 积极理性努力 + 和谐活力社会（只填主体B）'],
      },
    ],
    vocab: [
      { term: 'What is presented above ... reveals', pos: 'phr.', meaning: '上述内容揭示了……（主语从句，图表/图画/材料全通杀且永用单数）' },
      { term: 'a noteworthy phenomenon concerning', pos: 'phr.', meaning: '关于……的一个值得关注的现象（静/动态全自洽）' },
      { term: 'provided solid conditions and rich choices', pos: 'phr.', meaning: '提供了坚实的条件与丰富的选择（零造句宏观原因）' },
      { term: 'improve their overall well-being', pos: 'phr.', meaning: '提升他们的整体身心健康/福祉（比 promote 更地道自然）' },
      { term: 'become increasingly widespread', pos: 'phr.', meaning: '变得越来越普及（三段正向判断）' },
      { term: 'offer stronger support and guidance for', pos: 'phr.', meaning: '为……提供更有力的支持与引导（万能宏观建议）' },
      { term: 'make active and rational efforts in this regard', pos: 'phr.', meaning: '在这方面做出积极而理性的努力（万能个体建议）' },
      { term: 'ranks first at / stand at ... respectively', pos: 'phr.', meaning: '高居首位达到 / 分别达到（单选/多选零雷区）' },
    ],
    essay: {
      paragraphs: [BIG_P1_STATIC, BIG_P2_POSITIVE, BIG_P3_POSITIVE],
      wordCount: 202,
    },
    templateConfig: {
      kind: 'big',
      p1Options: [
        {
          id: 'static',
          label: '静态柱/饼',
          badge: '24-26连考',
          hint: '单选饼图与多选柱图通杀！只填第 1、2 名和后两项数字；若是双图表（如26英一饼+柱）首句改 Given are two charts... 分述左右即可。',
          paragraph: BIG_P1_STATIC,
          promptMaterial: {
            type: 'bar_chart',
            title: '某项关于儿童户外活动看法的调查（2026 英二真题 · 静态/多选柱图）',
            unit: '占比（%）',
            note: '注：多项选择调查（总和 > 100%），严禁写 percentage accounts for！',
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
          outlineSection: {
            section: '首段 · 静态/多选数据三句法',
            sentenceHint: '3 句 · 约 47 词',
            steps: ['Given is a bar/pie chart 交代标题', '第1名 ranks first at + 第2名 followed closely by', 'By contrast 后两项 stand at ... respectively'],
          },
        },
        {
          id: 'dynamic',
          label: '动态折线/表',
          badge: '22-23真题',
          hint: '注意看下面第 2、3 段：一个字母都没动！表格把 line chart 换 table；双柱/双线（如22快递）把第3句换为 [对象B] more than doubled, climbing sharply from [X] to [Y]。',
          paragraph: {
            en: '**Given is a line chart, clearly illustrating the striking changes in** the participation rate of children\'s outdoor activities **from** 2020 **to** 2025. **During this period,** the figure **rose steadily from** 38.5% **to** 76.8%. **Meanwhile, it is particularly noteworthy that** the growth **accelerated markedly after** 2022.',
            zh: '所给是一幅折线图，清晰展示了2020年至2025年儿童户外活动参与率的显著变化。在此期间，这一数据从38.5%稳步上升至76.8%。与此同时，尤其值得注意的是这一增长在2022年之后显著加速。',
          },
          promptMaterial: {
            type: 'line_chart',
            title: '2020–2025年儿童户外活动参与率变化（同主题动态图示范）',
            unit: '参与率（%）',
            note: '注：故意保持同一主题词，让你直观看到切换首段题型时，第 2、3 段 100% 原封不动！',
            chartSeries: [
              {
                name: '参与率',
                data: [
                  { label: '2020', value: 38.5, display: '38.5%' },
                  { label: '2022', value: 47.2, display: '47.2%' },
                  { label: '2024', value: 65.0, display: '65.0%' },
                  { label: '2025', value: 76.8, display: '76.8%' },
                ],
              },
            ],
          },
          outlineSection: {
            section: '首段 · 动态趋势三句法（仅首段局部变化！）',
            sentenceHint: '3 句 · 约 49 词',
            steps: ['clearly illustrating the striking changes + 年份区间', 'During this period 写主线 rose steadily from ... to ...', 'noteworthy 写拐点加速或对象 B 翻倍攀升'],
          },
        },
        {
          id: 'picture',
          label: '图画/图+表',
          badge: '新风向',
          hint: '下面第 2、3 段依然纹丝不动！单个人物把 there are 改 there is；若是「左图+右表」复合题，第 2 句写完图画后，第 3 句直接写 Meanwhile, the right chart clearly illustrates that... 即可！',
          paragraph: {
            en: '**Given is a simple yet thought-provoking drawing.** **In the picture, there are** two children **running happily on** a sunny lawn, **with** their parents smiling nearby. **Below the picture, a caption reads that** outdoor activities play a vital role in a happy childhood.',
            zh: '所给是一幅简单却发人深省的图画。图画中，有两个孩子正在阳光明媚的草坪上快乐奔跑，父母在一旁微笑陪伴。图画下方有一行文字指出，户外活动在快乐童年中起着至关重要的作用。',
          },
          promptMaterial: {
            type: 'picture',
            title: '儿童户外活动主题图画（同主题图画题示范）',
            pictureDescription: '【图画面板】阳光明媚的草坪上，两个孩子正在快乐奔跑，父母在一旁微笑陪伴；图下文字：“户外活动在快乐童年中起着至关重要的作用。”',
            note: '注：纯图画写 there is/are + doing + caption reads；图画+图表把第 3 句换 Meanwhile, the right chart clearly illustrates that...。',
          },
          outlineSection: {
            section: '首段 · 描图三句法（仅首段局部变化！）',
            sentenceHint: '3 句 · 约 45 词',
            steps: ['thought-provoking drawing 开场', 'there is/are [主体] [doing], with [细节]', 'caption reads that 转述图下主旨（复合题换 right chart）'],
          },
        },
        {
          id: 'material',
          label: '新大纲材料',
          badge: '2027新考纲',
          hint: '首段只需引述材料核心句 + 明确赞同，下面第 2、3 段依然一个字母都不变！',
          paragraph: {
            en: '**Given is a simple yet enlightening excerpt from an article, in which the author argues that** regular outdoor activities play a vital role in children\'s healthy growth. **I strongly agree with the author\'s observation.**',
            zh: '所给是一段简短而富有启发性的文章节选，作者在文中指出，规律的户外活动在儿童健康成长中起着至关重要的作用。我完全赞同作者的这一观察。',
          },
          promptMaterial: {
            type: 'excerpt',
            title: '2027 新大纲文字材料节选（同主题示范）',
            excerptEn:
              'Recent educational studies point out that regular outdoor activities play a vital role in children\'s physical and mental growth, helping youngsters stay energetic and curious.',
            excerptZh:
              '近期教育研究指出，规律的户外活动在儿童身心成长中起着至关重要的作用，有助于青少年保持活力与好奇心。',
          },
          outlineSection: {
            section: '首段 · 引述材料 + 直接表态（仅首段局部变化！）',
            sentenceHint: '2 句 · 约 34 词',
            steps: ['enlightening excerpt ... argues that 改写/摘抄材料核心句', 'I strongly agree with the author\'s observation 明确表态'],
          },
        },
      ],
      polarityOptions: [
        {
          id: 'positive',
          label: '正向/中性（90%真题默认）',
          hint: '90% 英二真题直接默写这套二三段：把首段刚写过的第 1、2 名顺手抄进 For another 与 can bring [人群] [贴题好处]（忘词再用 great benefits 保底），立刻消掉模板感！',
          p2: BIG_P2_POSITIVE,
          p3: BIG_P3_POSITIVE,
          outlineP2: {
            section: '二段 · 唯一闭环双引擎 + 抄首段数据回扣',
            sentenceHint: '5 句 · 约 86 词',
            steps: ['What is presented above 揭示现象 + 设问', 'For one thing 经济科技提供条件与选择（0槽位）', 'For another 抄首段第1名/亮点 + 贴题好处 + improve their overall well-being'],
          },
          outlineP3: {
            section: '三段 · 唯一闭环总结与双主体建议',
            sentenceHint: '3 句 · 约 55 词',
            steps: ['In the final analysis 现象愈发普及（0槽位）', '复数主体 A 提供支持与引导', '主体 B 积极理性努力 + 和谐活力社会'],
          },
        },
        {
          id: 'negative',
          label: '负面问题微调',
          hint: '若考负面现象（如沉迷手机/食物浪费），句架依然不变，仅镜像翻转 3 处极性词（led...to / overlooked...weaken...harm / deserves our sustained attention）！',
          p2: {
            en: '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** children\'s excessive screen time. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has led many people to spend excessive time on** digital devices. **For another, compared with the past, an increasing number of people have overlooked the negative impact of** excessive screen time. **To be specific,** this habit **can bring** children **potential risks, weaken their passion for a healthy life, and harm their overall well-being.**',
            zh: '显然，上述内容揭示了关于儿童屏幕时间过长的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这导致许多人在数字设备上花费过多时间。另一方面，与过去相比，越来越多的人忽视了屏幕时间过长的负面影响。具体而言，这一习惯会给孩子们带来潜在风险，削弱他们对健康生活的热情，并损害他们的身心健康。',
          },
          p3: {
            en: '**In the final analysis, I am convinced that this issue deserves our sustained attention.** **On the one hand,** schools and parents **are supposed to offer stronger guidance to address** excessive screen time. **On the other hand, it is advisable for** young people **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
            zh: '归根结底，我坚信这一问题值得我们持续关注。一方面，学校和家长应该提供更有力的引导来解决屏幕时间过长的问题。另一方面，建议年轻人在这方面做出积极而理性的努力，从而让我们共同建设一个更加和谐且充满活力的社会。',
          },
          outlineP2: {
            section: '二段 · 同款 5 句骨架（负面极性镜像）',
            sentenceHint: '5 句 · 约 90 词',
            steps: ['What is presented above 揭示现象 + 设问（原封不动）', 'For one thing 负面微调（led many people to spend excessive time on）', 'For another 忽视负面影响 + 带来风险/削弱热情/损害健康'],
          },
          outlineP3: {
            section: '三段 · 同款双主体建议（负面极性镜像）',
            sentenceHint: '3 句 · 约 53 词',
            steps: ['In the final analysis 值得持续关注', '主体 A 提供引导解决该问题（offer stronger guidance to address）', '主体 B 积极理性努力 + 和谐活力社会（原封不动）'],
          },
        },
      ],
    },
    extraExpressionsIntro: '考场微调小抄（首段遇到特殊图形或二段想换个人例证时 1 秒取用）：',
    extraExpressions: [
      { zh: '双图表首段（如 26 英一养老机器人饼+柱）', en: 'Given are two charts, clearly illustrating [总标题]. In the left pie chart, over 72% show acceptance, while 27.9% reject them. In the right bar chart, safety ranks first at 46.3%, followed by price (24.9%) and convenience (10.7%).' },
      { zh: '双柱/双线第 3 句（如 22 农村快递翻倍）', en: 'Meanwhile, it is particularly noteworthy that [对象B] more than doubled, climbing sharply from [X] to [Y].' },
      { zh: '图画+图表复合题首段（左图+右表）', en: 'The left drawing shows a vivid scene, in which there is [主体] [doing]. Meanwhile, the right chart clearly illustrates that [直接接静态或动态数据句].' },
      { zh: '三段复数主体 A 速选（永远配 are supposed to 零单复数错！）', en: '教育儿童：schools and communities | 养老生活：local communities | 高校青春：universities | 消费科技：relevant companies | 公共社会：relevant departments' },
    ],
    goodSentences: [
      {
        en: '【王无术解释大法 + 上位词兜底】不会拼扫地机器人/家电 → household appliances；不会拼露营骑行 → outdoor activities；不会拼好奇心 → the desire to learn new things；不会拼孝顺 → being kind to parents。',
        zh: '【考场防卡壳铁律】绝不硬憋生僻词！用简单且零语法错的上位词或大白话短语解释，得分远高于拼错的高级词。',
      },
      {
        en: '【考场忘词急救卡（复用 small-02）】**Moreover, a case in point is myself. As a senior preparing for the postgraduate entrance exam, I find that** [写 1 句自己与主题的亲历感受].',
        zh: '万一考场突然忘掉 For another 那两句，直接甩出你小作文背熟的这句考研生亲历举证兜底，字数与逻辑 100% 稳住！',
      },
    ],
  },

  {
    id: 'tpl-small',
    category: 'template',
    number: 2,
    title: '小作文唯一通用模板（格式外壳局部切 + 二段指令局部切）',
    subtype: '小作文真·1 篇通杀 · 90% 复用已背熟句',
    functions: ['格式外壳局部切', '二段3积木局部切', '2027新大纲会议纪要'],
    isNewSyllabus: true,
    directions:
      '【小作文只背这 1 篇！】直接点正文顶部的「格式外壳」切换书信 / 通知 / 新大纲会议纪要，点「第 2 段」旁边的按钮切换历年真题 3 类核心指令（活动邀请 / 计划建议 / 谈感受+提问）——其余头尾与三连排比全部锁死不动！',
    promptMaterial: { type: 'none' },
    topicAnalysis:
      '★ 小作文零翻车实操法则：\n1. 点顶部【书信】↔【通知 Notice】对比：第 2 段正文一字不改！只是去掉 `Dear` 换成居中 `Notice + 日期`，把 `I am writing` 换成 `This notice is`，落款换成 `The Students\' Union`。\n2. 点第 2 段旁边的【活动介绍/邀请(25)】【计划/提建议(24)】【谈感受+提问(26)】：你会发现不管哪一年真题，首段 `for the purpose of [直接抄题干指令]`、二段核心三连排比 `Moreover, ... can bring ... great opportunities to ..., arouse ... passion for ..., and help ...`、以及尾段 `I am looking forward to ... Please let me know ...` 全部一脉相承！\n3. 点顶部【新大纲纪要 Minutes】：2027 考纲必防格式，严禁写书信体，只背那 4 句客观过去时 + `Date / Venue / Attendees / Recorded by` 即可。',
    outline: [
      {
        section: '首段 · 寒暄 + 抄题点明目的（随格式切换视角）',
        sentenceHint: '2 句 · 约 30 词',
        steps: ['主动发信用 I hope everything is going well / 回信用 It is so great to', 'I am writing for the purpose of 直接抄题干两个指令'],
      },
      {
        section: '二段 · 3 选 1 真题指令积木 + 锁定三连排比意义',
        sentenceHint: '3 句 · 约 72 词',
        steps: ['To begin with 落实题干第 1 指令（时间地点 / 建议 / 感受）', 'In addition / Moreover 补充特征或衔接通用三连排比', 'bring ... great opportunities to ... arouse ... passion for ... help ...'],
      },
      {
        section: '三段 · 唯一万能期待收尾 + 规范落款',
        sentenceHint: '2 句 · 约 21 词',
        steps: ['I am looking forward to hearing from you soon', 'Please let me know if you have any suggestions or questions'],
      },
    ],
    vocab: [
      { term: 'for the purpose of', pos: 'phr.', meaning: '为了……目的（书信/通知/纪要三格式通杀骨头）' },
      { term: 'be scheduled to take place', pos: 'v.', meaning: '定于……举行（活动/邀请/通知万能句干）' },
      { term: 'be characterized by', pos: 'v.', meaning: '以……为特色（大小作文双栖复用）' },
      { term: 'arouse one\'s passion for', pos: 'v.', meaning: '唤起对……的热情（三连排比核心）' },
      { term: 'it is advisable for ... to', pos: 'phr.', meaning: '建议某人做……（建议/计划/纪要万能句干）' },
      { term: 'be quite curious to learn more about', pos: 'phr.', meaning: '很想进一步了解……（2026 回信提问积木）' },
      { term: 'reached a consensus', pos: 'v.', meaning: '达成共识（2027 新大纲会议纪要核心）' },
    ],
    essay: {
      salutation: 'Dear John,',
      paragraphs: [SMALL_P1_ACTIVITY_LETTER, SMALL_P2_ACTIVITY, SMALL_P3_LETTER],
      closing: 'Yours,',
      signature: 'Li Ming',
      wordCount: 124,
    },
    templateConfig: {
      kind: 'small',
      formatOptions: [
        {
          id: 'letter',
          label: '书信/邮件',
          badge: '24-26连考',
          hint: '写给好友用 Dear Jack, ... Yours, Li Ming；写给机构/教授把落款换 Yours sincerely,。可在下方「第 2 段」旁一键切换 24/25/26 三类真题指令积木！',
          salutation: 'Dear John,',
          p3Override: SMALL_P3_LETTER,
          closing: 'Yours,',
          signature: 'Li Ming',
        },
        {
          id: 'notice',
          label: '通知 Notice',
          badge: '正文不动',
          hint: '看下面第 2 段：与书信活动版一字不差！仅把头尾换成居中 Notice + 右上角日期 + This notice is... + The Students\' Union，零新增背诵量！',
          title: 'Notice',
          date: 'June 10, 2026',
          p1Override: {
            en: '**This notice is for the purpose of** inviting all students to attend a short play based on a classic Chinese novel.',
            zh: '本通知旨在邀请全体同学观看一部改编自中国古典名著的短剧。',
          },
          p3Override: {
            en: '**We are looking forward to your active participation.** **Please feel free to contact us if you have any questions.**',
            zh: '我们期待各位的积极参与。如有任何疑问，请随时与我们联系。',
          },
          outlineP1: {
            section: '首段 · Notice 格式头 + 客观通知目的',
            sentenceHint: '1 句 · 约 20 词',
            steps: ['居中写 Notice + 右上角日期（无称呼）', 'This notice is for the purpose of inviting/informing...'],
          },
          outlineP3: {
            section: '三段 · 期待参与 + 官方部门落款',
            sentenceHint: '2 句 · 约 19 词',
            steps: ['We are looking forward to your active participation', '落款写 The Students\' Union（或题干指定部门）'],
          },
          signature: 'The Students\' Union',
        },
        {
          id: 'minutes',
          label: '新大纲纪要 Minutes',
          badge: '2027新考纲',
          hint: '2027 新考纲必防格式！严禁套书信体，只背这 4 句客观过去时 + Date / Venue / Attendees / Recorded by 规范头尾，句干仍全是你背过的熟词！',
          locksBody: true,
          fullOutline: [
            {
              section: '第 1 段 · 4 行规范元信息 + 会议目的与共识',
              sentenceHint: '1 句 · 约 24 词',
              steps: ['标题 Minutes of... + Date / Venue / Attendees', 'This meeting was held for the purpose of discussing... + reached a consensus'],
            },
            {
              section: '第 2 段 · 现状指出 + 与会者两条建议',
              sentenceHint: '2 句 · 约 52 词',
              steps: ['To begin with, the chairperson ... pointed out that ... is particularly worth attention', 'In addition, several participants ... we are supposed to ... and it is advisable for us to ...'],
            },
            {
              section: '第 3 段 · 最终行动决议 + 记录人落款',
              sentenceHint: '1 句 · 约 31 词',
              steps: ['Finally, we agreed to take immediate action to ..., such as [做法1] and [做法2]', '落款 Recorded by: Li Ming'],
            },
          ],
          fullEssay: {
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
            wordCount: 107,
          },
        },
      ],
      bodyBlockOptions: [
        {
          id: 'activity',
          label: '活动介绍/邀请',
          badge: '25真题',
          hint: '适用所有活动邀请、宣传介绍、通知类题目（直接填时间地点 + 2 个简单特色 + 三连排比好处）。',
          p1Letter: SMALL_P1_ACTIVITY_LETTER,
          p2: SMALL_P2_ACTIVITY,
          outlineP2: {
            section: '二段 · 活动时间地点特征 + 三连排比意义',
            sentenceHint: '3 句 · 约 73 词',
            steps: ['is scheduled to take place at ... in ... and last for ...', 'is characterized by a variety of engaging parts, including ...', 'Moreover 三连排比（bring ... arouse ... help）'],
          },
        },
        {
          id: 'plan',
          label: '计划/提建议',
          badge: '24真题',
          hint: '适用所有调研计划、求助建议、活动方案类题目！前两句用 advisable + supposed to 三步走，第 3 句无缝接回同款三连排比！',
          p1Letter: {
            en: '**It is so great to** hear from you. **I am writing for the purpose of** sharing my plan for our survey on old-house protection **and** asking for your advice.',
            zh: '很高兴收到你的来信。我写信是为了分享我关于老宅保护调研的计划，并征求你的建议。',
          },
          p2: {
            en: '**To begin with, it is advisable for** us **to** search online for relevant background information before setting off. **In addition, we are supposed to** focus on key details such as taking photos and interviewing local residents, **and finally** summarize our findings into a clear report. **Moreover, doing so can bring us great opportunities to** broaden our horizons, **arouse our passion for** practical learning, **and help us** complete the task efficiently.',
            zh: '首先，建议我们在出发前先上网搜集相关的背景资料。此外，我们应当重点关注拍照记录和采访当地居民等关键细节，并最终把调研结果汇总成一份清晰的报告。而且，这样做能为我们带来开阔眼界的绝佳机会，唤起我们对实践学习的热情，并帮助我们高效完成任务。',
          },
          outlineP2: {
            section: '二段 · 计划建议三步走 + 同款三连排比意义',
            sentenceHint: '3 句 · 约 73 词',
            steps: ['To begin with, it is advisable for ... to ...（准备工作）', 'In addition, ... are supposed to ..., and finally ...（执行与总结）', 'Moreover, doing so can bring ... arouse ... help ...（同款排比！）'],
          },
        },
        {
          id: 'feeling',
          label: '谈感受+提问',
          badge: '26真题',
          hint: '适用回复好友分享、谈观后感/收获并进一步提问（2026最新真题考法）！连两个万能问题都已帮你焊好（印象最深之处 + 下一步计划）！',
          p1Letter: {
            en: '**It is so great to** receive the video of your family\'s trip in China. **I am writing for the purpose of** sharing my feelings **and** learning more details about your journey.',
            zh: '很高兴收到你们一家在中国旅行的视频。我写信是为了分享我的感受，并了解你们旅途的更多细节。',
          },
          p2: {
            en: '**To begin with, I was deeply impressed by** the warm atmosphere and wonderful scenes shown in your video. **Moreover, watching it can bring me great opportunities to** appreciate different customs, **arouse my passion for** exploring new places, **and help me** relax after busy study. **Besides, I am quite curious to learn more about** your trip, **such as** which place impressed you most **and** what your next plan is.',
            zh: '首先，你视频中展现的温馨氛围与精彩画面给我留下了极为深刻的印象。而且，观看这段视频能为我带来领略不同风俗的绝佳机会，唤起我探索新地方的热情，并帮助我在繁忙的学习之余放松身心。此外，我很想进一步了解你的旅程，例如哪个地方给你留下的印象最深，以及你接下来的计划是什么。',
          },
          outlineP2: {
            section: '二段 · 印象感受 + 同款三连排比 + 万能双提问',
            sentenceHint: '3 句 · 约 73 词',
            steps: ['To begin with, I was deeply impressed by ...', 'Moreover, ... can bring ... arouse ... help ...（同款排比！）', 'Besides, I am quite curious to learn more about ..., such as ...'],
          },
        },
      ],
    },
    extraExpressionsIntro: '若遇冷门信件（感谢 / 申请 / 道歉），只把二段第 1 句换成下面这 1 句熟句，其余照旧：',
    extraExpressions: [
      { zh: '【感谢信】替换二段第 1 句', en: 'To begin with, it was your tremendous help that enabled me to enjoy a fruitful experience, so I am deeply grateful to you.' },
      { zh: '【申请信】首段 + 二段优势句 + 尾句', en: 'As a senior student who is quite interested in [主题], I am writing for the purpose of applying for [职位]. ... Compared with others, I possess richer experience in [领域]. ... If I am lucky enough to be accepted, I will do my utmost to fulfill my duties.' },
      { zh: '【道歉信】首段改 sorry + 二段补救句', en: 'I am deeply sorry to tell you that I cannot make it since I have been exceedingly busy preparing for an important exam. To make up for this, I suggest that we [补救时间/方案].' },
    ],
    goodSentences: [
      {
        en: '【熟句保底提醒】`in the Center of Students\' Activities` 是你 small-01 默写 100 分的原书熟句，考研阅卷零扣分，直接沿用无需推翻；若想写更短也可换 `in the Student Activity Center`。',
        zh: '考前 9 天优先保护已经刻进肌肉记忆的熟句，绝不推翻重背。',
      },
      {
        en: '【纪要单复数提醒】单数主语（如 wasting food）配 **is particularly worth attention**；复数主语（如 these issues）改 **are**。',
        zh: '会议纪要主体 4 句话全用一般过去时（was held / introduced / shared / agreed），仅转述建议与普遍现象用一般现在时。',
      },
    ],
  },
];
