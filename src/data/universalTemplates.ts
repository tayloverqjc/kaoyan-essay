import { EssayItem } from '../types';

/**
 * 考前 9 天 · 独属极简通用默写模板（真正只有 2 篇！）
 * 严格贯彻极简反内耗原则：
 * 1. 大作文唯一 1 篇（tpl-big）：二三段永远锁死同一套去毒高分默写骨架，顶部只一键切换 4 种超短首段开头（静态表 / 动态表 / 图画 / 新大纲材料）
 * 2. 小作文唯一 1 篇（tpl-small）：核心骨架一脉相承，顶部只一键切换 3 种格式（书信邮件 / 通知告示 / 2027新大纲会议纪要）
 *
 * 规则：蓝色加粗（**...**）= 考场必须一字不差默写的固定骨架（大作文约占 65%–70%）；普通黑字 = 随题替换的槽位词。
 */
export const UNIVERSAL_TEMPLATES: EssayItem[] = [
  {
    id: 'tpl-big',
    category: 'template',
    number: 1,
    title: '大作文唯一通用模板（4 种首段 + 唯一默写二三段）',
    subtype: '大作文 1 篇通杀 · 写完首段直接默写',
    functions: ['唯一二三段', '静态/动态表', '图画与新大纲材料'],
    isNewSyllabus: true,
    directions:
      '【大作文只背这 1 篇！】点击下方「首段开头切换」即可亲眼看到：无论考柱状图、折线表格、图画还是新大纲材料，只有第一段 2–3 句话变化，第二段和第三段永远是同一套闭眼默写骨架！',
    promptMaterial: {
      type: 'bar_chart',
      title: '某项关于儿童户外活动看法的调查（2026 英二真题 · 静态/多选柱图）',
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
      '★ 极简核心公式 = 【表/图/材料 2–3 句首段】 + 【唯一默写第二段】 + 【唯一默写第三段】：\n1. 先点上方「骨架透视」：全篇约 65%–70% 都是蓝色固定骨架，黑字只是考场按题替换的 4–5 个短语！\n2. 静态图与动态图 100% 逻辑自洽：二段统一用 reveal a noteworthy phenomenon concerning ...（彻底避开静态调查写 trend 的逻辑硬伤），三段正向用 this positive phenomenon will become increasingly widespread，负面换 this issue deserves our sustained attention。\n3. 四种题型（静态表 / 动态表 / 图画 / 新大纲材料）的二三段句型结构 100% 完全一致！遇到负面话题（如屏幕沉迷/浪费），只需切换二段 3 个极性动词（见变体 ④ 示范）；万一考场实在想不出第二条原因，可直接把 For another 两句换成你 small-02 背熟的 Moreover, a case in point is myself 亲历兜底卡！',
    outline: [
      {
        section: '首段 · 静态/多选数据三句法（随题型 4 选 1）',
        sentenceHint: '3 句 · 约 48 词',
        steps: ['Given is a bar/pie chart 交代标题', '抓第1名 ranks first at + 第2名 followed closely by', 'By contrast 合并后两项 stand at ... respectively'],
      },
      {
        section: '二段 · 唯一闭眼默写双引擎（全题型 100% 通用）',
        sentenceHint: '5 句 · 约 86 词',
        steps: ['Such statistics 揭示现象 + 设问 what accounts for it', 'For one thing 经济与科技进步宏观赋能', 'For another 对比过去意识觉醒 + 三连排比好处'],
      },
      {
        section: '三段 · 唯一同质归一与双主体建议（全题型 100% 通用）',
        sentenceHint: '3 句 · 约 52 词',
        steps: ['In the final analysis 现象普及/关注判断', 'On the one hand 主体 A 应该做什么', 'On the other hand 主体 B 建议做什么 + 社会升华'],
      },
    ],
    vocab: [
      { term: 'ranks first at / stand at ... respectively', pos: 'v.', meaning: '高居首位达到 / 分别达到（单选/多选通用零雷区）' },
      { term: 'rose steadily / more than doubled', pos: 'v.', meaning: '稳步上升 / 翻了一倍多（动态表去毒动词）' },
      { term: 'accelerated markedly / declined noticeably', pos: 'v.', meaning: '显著加速（拐点）/ 明显下降' },
      { term: 'reveal a noteworthy phenomenon', pos: 'v.', meaning: '揭示一个值得关注的现象（静/动态图表与图画全通用）' },
      { term: 'be characterized by', pos: 'v.', meaning: '以……为特征（复用你已背熟的小作文骨头）' },
      { term: 'what accounts for it', pos: 'phr.', meaning: '是什么导致了它（二段超短设问句干）' },
      { term: 'In the final analysis', pos: 'adv.', meaning: '归根结底（三段高级总结信号词）' },
      { term: 'increasingly widespread / harmonious and vibrant', pos: 'adj.', meaning: '越来越普及 / 和谐且充满活力的（尾段收束词）' },
    ],
    essay: {
      paragraphs: [
        {
          en: '**Given is a bar chart, clearly illustrating** people\'s views on children\'s outdoor activities. **Overall,** satisfying curiosity **ranks first at** 54.6%, **followed closely by** fostering observation skills **at** 54.5%. **By contrast,** improving physical fitness **and** enhancing parent-child interaction **stand at** 37.2% **and** 33.2% **respectively.**',
          zh: '所给是一幅柱状图，清晰展示了人们对儿童户外活动的看法。总体而言，满足好奇心以54.6%高居首位，紧随其后的是促进观察力，达到54.5%。相比之下，强身健体和增强亲子互动分别达到37.2%和33.2%。',
        },
        {
          en: '**Such statistics, apparently, reveal a noteworthy phenomenon concerning** children\'s outdoor activities. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** ordinary families **to** pay greater attention to children\'s all-round development. **For another, compared with the past, an increasing number of people have realized the significance of** outdoor activities. **To be specific,** embracing nature **can bring them** better physical fitness, **inspire their passion for** exploring the world, **and help them** strengthen family bonds.',
          zh: '显然，这些数据揭示了关于儿童户外活动的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得普通家庭能够更加关注孩子的全面发展。另一方面，与过去相比，越来越多的人已经意识到户外活动的重要性。具体而言，拥抱自然能够带给他们更好的身体素质，激发他们探索世界的热情，并帮助他们增进家庭纽带。',
        },
        {
          en: '**In the final analysis, I am convinced that this positive phenomenon will become increasingly widespread.** **On the one hand,** schools **are supposed to** organize more colorful outdoor courses for students. **On the other hand, it is advisable for** parents **to** encourage children to stay away from electronic screens **so that we can build a more harmonious and vibrant society.**',
          zh: '归根结底，我坚信这一积极现象将会越来越普及。一方面，学校应该为学生组织更多丰富多彩的户外课程。另一方面，建议家长鼓励孩子远离电子屏幕，从而让我们共同建设一个更加和谐且充满活力的社会。',
        },
      ],
      wordCount: 194,
    },
    variants: [
      {
        id: 'static',
        label: '① 静态/多选柱图 & 饼图',
        badge: '24/25/26连考',
        hint: '最高频题型！先背死这一整篇（拿走 100% 通用二三段），后面 3 个变体都只换第一段 2–3 句话！',
        essay: {
          paragraphs: [
            {
              en: '**Given is a bar chart, clearly illustrating** people\'s views on children\'s outdoor activities. **Overall,** satisfying curiosity **ranks first at** 54.6%, **followed closely by** fostering observation skills **at** 54.5%. **By contrast,** improving physical fitness **and** enhancing parent-child interaction **stand at** 37.2% **and** 33.2% **respectively.**',
              zh: '所给是一幅柱状图，清晰展示了人们对儿童户外活动的看法。总体而言，满足好奇心以54.6%高居首位，紧随其后的是促进观察力，达到54.5%。相比之下，强身健体和增强亲子互动分别达到37.2%和33.2%。',
            },
            {
              en: '**Such statistics, apparently, reveal a noteworthy phenomenon concerning** children\'s outdoor activities. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** ordinary families **to** pay greater attention to children\'s all-round development. **For another, compared with the past, an increasing number of people have realized the significance of** outdoor activities. **To be specific,** embracing nature **can bring them** better physical fitness, **inspire their passion for** exploring the world, **and help them** strengthen family bonds.',
              zh: '显然，这些数据揭示了关于儿童户外活动的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得普通家庭能够更加关注孩子的全面发展。另一方面，与过去相比，越来越多的人已经意识到户外活动的重要性。具体而言，拥抱自然能够带给他们更好的身体素质，激发他们探索世界的热情，并帮助他们增进家庭纽带。',
            },
            {
              en: '**In the final analysis, I am convinced that this positive phenomenon will become increasingly widespread.** **On the one hand,** schools **are supposed to** organize more colorful outdoor courses for students. **On the other hand, it is advisable for** parents **to** encourage children to stay away from electronic screens **so that we can build a more harmonious and vibrant society.**',
              zh: '归根结底，我坚信这一积极现象将会越来越普及。一方面，学校应该为学生组织更多丰富多彩的户外课程。另一方面，建议家长鼓励孩子远离电子屏幕，从而让我们共同建设一个更加和谐且充满活力的社会。',
            },
          ],
          wordCount: 194,
        },
      },
      {
        id: 'dynamic',
        label: '② 动态折线 / 表格 / 双柱',
        badge: '22/23/25表',
        hint: '注意看：二三段骨架和①完全一模一样！你只需多记第一段 3 句动态变化句（rose steadily / more than doubled / accelerated markedly）。',
        promptMaterial: {
          type: 'bar_chart',
          title: '2018–2020年我国快递业务量变化情况（2022 英二真题 · 动态双柱图）',
          unit: '单位：10亿件（billion）',
          note: '注：如果是表格把 bar chart 换成 table；如果是单条折线（如 2023 健康素养）把第3句换成拐点句 It is particularly noteworthy that the growth accelerated markedly after [年份]。',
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
        outline: [
          {
            section: '首段 · 动态趋势三句法（仅改这里！）',
            sentenceHint: '3 句 · 约 53 词',
            steps: ['clearly illustrating the striking changes + 年份区间', 'During this period 写对象 A 起止变化', 'Meanwhile / noteworthy 写翻倍亮点或加速拐点'],
          },
          {
            section: '二段 · 与 ① 完全同款闭眼默写',
            sentenceHint: '5 句 · 约 84 词',
            steps: ['Such statistics 揭示现象 + 设问（原封不动）', 'For one thing 经济与科技赋能（原封不动）', 'For another 对比过去 + 三连排比（原封不动）'],
          },
          {
            section: '三段 · 与 ① 完全同款双主体建议',
            sentenceHint: '3 句 · 约 51 词',
            steps: ['In the final analysis 现象普及判断（原封不动）', '主体 A（快递企业）降本增效环保', '主体 B（消费者）绿色消费 + 社会升华（原封不动）'],
          },
        ],
        essay: {
          paragraphs: [
            {
              en: '**Given is a bar chart, clearly illustrating the striking changes in** China\'s express delivery volume **from** 2018 **to** 2020. **During this period,** the total number **rose steadily from** 51 billion **to** 83 billion. **Meanwhile, it is particularly noteworthy that** rural express parcels **more than doubled, climbing sharply from** 12 billion **to** 30 billion.',
              zh: '所给是一幅柱状图，清晰展示了2018年至2020年我国快递业务量的显著变化。在此期间，快递业务总量从510亿件稳步上升至830亿件。与此同时，尤其值得注意的是农村快递件数翻了一倍多，从120亿件急剧攀升至300亿件。',
            },
            {
              en: '**Such statistics, apparently, reveal a noteworthy phenomenon concerning** the booming express delivery service. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** urban and rural families **to** shop online with great convenience. **For another, compared with the past, an increasing number of people have realized the significance of** efficient logistics services. **To be specific,** express delivery **can bring them** tremendous convenience, **inspire their passion for** modern digital lifestyles, **and help them** save valuable time and energy.',
              zh: '显然，这些数据揭示了关于快递服务蓬勃发展的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得城乡家庭能够极其便利地进行网上购物。另一方面，与过去相比，越来越多的人已经意识到高效物流服务的重要性。具体而言，快递服务能够带给他们极大的便利，激发他们对现代数字生活方式的热情，并帮助他们节省宝贵的时间和精力。',
            },
            {
              en: '**In the final analysis, I am convinced that this positive phenomenon will become increasingly widespread.** **On the one hand,** express companies **are supposed to** improve service efficiency while reducing packaging waste. **On the other hand, it is advisable for** consumers **to** practice green shopping habits **so that we can build a more harmonious and vibrant society.**',
              zh: '归根结底，我坚信这一积极现象将会越来越普及。一方面，快递企业应该在减少包装浪费的同时提升服务效率。另一方面，建议消费者践行绿色购物习惯，从而让我们共同建设一个更加和谐且充满活力的社会。',
            },
          ],
          wordCount: 201,
        },
      },
      {
        id: 'picture',
        label: '③ 图画 / 图画+图表',
        badge: '新风向必防',
        hint: '二三段依然纹丝不动！只需记住首段 2 句：左图 there is [人] [doing] + 右表 clearly illustrates；若是纯图画，把右表句换成 Below the picture, a caption reads that "..."。',
        promptMaterial: {
          type: 'bar_chart',
          title: '某市公共场所无障碍通道普及率变化（图画+图表复合题示范）',
          unit: '%',
          note: '注：左侧图画为“残障人士坐轮椅顺畅通过无障碍通道”，右侧为普及率柱状图。',
          chartSeries: [
            {
              name: '普及率',
              data: [
                { label: '2021', value: 56, display: '56%' },
                { label: '2023', value: 71, display: '71%' },
                { label: '2025', value: 85, display: '85%' },
              ],
            },
          ],
        },
        outline: [
          {
            section: '首段 · 描图 + 述表两句拼接（仅改这里！）',
            sentenceHint: '2 句 · 约 45 词',
            steps: ['The left drawing shows a vivid scene, in which there is ... doing ...', 'Meanwhile, the right chart clearly illustrates ...（纯图画则换 caption reads）'],
          },
          {
            section: '二段 · 与 ① 完全同款闭眼默写',
            sentenceHint: '5 句 · 约 86 词',
            steps: ['Such a scene and the statistics above 揭示现象（单图用 Such a scene reveals）', 'For one thing 经济与科技赋能（原封不动）', 'For another 对比过去 + 三连排比（原封不动）'],
          },
          {
            section: '三段 · 与 ① 完全同款双主体建议',
            sentenceHint: '3 句 · 约 51 词',
            steps: ['In the final analysis 现象普及判断（原封不动）', '主体 A（政府 is）建更多公共设施', '主体 B（全社会/个人）关爱互助 + 社会升华（原封不动）'],
          },
        ],
        essay: {
          paragraphs: [
            {
              en: '**The left drawing shows a vivid scene, in which there is** a disabled person **moving easily along** an accessible pathway. **Meanwhile, the right chart clearly illustrates that** the proportion of public places with accessible pathways **rose steadily from** 56% in 2021 **to** 85% in 2025.',
              zh: '左侧图画展现了一个生动的场景，其中一位残障人士正沿着无障碍通道轻松通行。与此同时，右侧图表清晰展示了配备无障碍通道的公共场所比例从2021年的56%稳步上升至2025年的85%。',
            },
            {
              en: '**Such a scene and the statistics above, apparently, reveal a noteworthy phenomenon concerning** public care for people with disabilities. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has enabled** local governments **to** invest more funds in public barrier-free facilities. **For another, compared with the past, an increasing number of people have realized the significance of** social equality. **To be specific,** accessible facilities **can bring** those in need **tremendous convenience,** **inspire their passion for** independent living, **and help them** enjoy a warmer community.',
              zh: '显然，上述场景与数据揭示了关于关爱残障人士的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，这使得地方政府能够向公共无障碍设施投入更多资金。另一方面，与过去相比，越来越多的人已经意识到社会平等的重要性。具体而言，无障碍设施能够带给有需要的人极大便利，激发他们独立生活的热情，并帮助他们享受更温暖的社区。',
            },
            {
              en: '**In the final analysis, I am convinced that this positive phenomenon will become increasingly widespread.** **On the one hand,** the government **is supposed to** build more accessible pathways in public places. **On the other hand, it is advisable for** ordinary citizens **to** care for and respect disabled people **so that we can build a more harmonious and vibrant society.**',
              zh: '归根结底，我坚信这一积极现象将会越来越普及。一方面，政府应该在公共场所修建更多无障碍通道。另一方面，建议普通市民关爱并尊重残障人士，从而让我们共同建设一个更加和谐且充满活力的社会。',
            },
          ],
          wordCount: 201,
        },
      },
      {
        id: 'material',
        label: '④ 新大纲文字材料',
        badge: '2027新大纲',
        hint: '首段抄材料核心句 + 直接表态！二三段与 ①②③ 100% 沿用同一套 5 句 + 3 句骨架，并同步示范「负面话题开关（led ... to / reduce ... weaken ... prevent）」，零额外背诵量！',
        promptMaterial: {
          type: 'excerpt',
          title: '2027 新大纲模拟样题材料节选',
          excerptEn:
            'Studies in the U.S. and the U.K. show that children today have largely lost the freedom to wander independently outdoors. As a result, many youngsters turn to digital technology to socialize, relax, and learn.',
          excerptZh:
            '美英研究表明，如今的儿童在很大程度上失去了户外独立自由漫游的权利。因此，许多青少年转向数字科技来社交、放松和学习。',
        },
        outline: [
          {
            section: '首段 · 摘抄材料观点 + 表明立场（仅改这里！）',
            sentenceHint: '2 句 · 约 39 词',
            steps: ['Given is a simple yet enlightening excerpt 引述材料主旨', 'I strongly agree with the author\'s observation 明确表态'],
          },
          {
            section: '二段 · 与 ① 完全同款 5 句骨架（负面极性开关）',
            sentenceHint: '5 句 · 约 86 词',
            steps: ['Such an observation 揭示现象 + 设问（同款骨架）', 'For one thing 负面开关（which has led ... to ...）', 'For another 对比过去 + 负面三连排比（reduce/weaken/prevent）'],
          },
          {
            section: '三段 · 与 ① 完全同款双主体建议（负面开关）',
            sentenceHint: '3 句 · 约 52 词',
            steps: ['In the final analysis 值得持续关注（负面开关）', '主体 A（家长和学校）给予探索空间', '主体 B（年轻人）理性用科技 + 社会升华（原封不动）'],
          },
        ],
        essay: {
          paragraphs: [
            {
              en: '**Given is a simple yet enlightening excerpt from an article, in which the author argues that** children have lost the freedom to wander outdoors and thus turn to technology to socialize, relax, and learn. **I strongly agree with the author\'s observation.**',
              zh: '所给是一段简短而富有启发性的文章节选，作者在文中指出，儿童已经失去了户外自由漫游的权利，因而转向科技来社交、放松和学习。我完全赞同作者的这一观察。',
            },
            {
              en: '**Such an observation, apparently, reveals a noteworthy phenomenon concerning** children\'s heavy reliance on digital devices. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rapid economic and technological progress, which has led** many youngsters **to** spend too much time on smartphones when outdoor space becomes limited. **For another, compared with the past, an increasing number of people have** turned to digital platforms for daily communication and entertainment. **To be specific,** excessive screen time **can reduce their** physical exercise, **weaken their passion for** outdoor exploration, **and prevent them from** enjoying real-world interaction.',
              zh: '显然，这一观察揭示了关于儿童严重依赖数字设备的一个值得关注的现象。那么，是什么导致了这一现象呢？一方面，近年来当代社会的典型特征是经济与科技的飞速发展，当户外空间受限时，这导致许多青少年在智能手机上花费了过多时间。另一方面，与过去相比，越来越多的人转向数字平台进行日常沟通和娱乐。具体而言，过度使用屏幕会减少他们的体育锻炼，削弱他们探索户外世界的热情，并阻碍他们享受现实中的人际互动。',
            },
            {
              en: '**In the final analysis, I am convinced that this issue deserves our sustained attention.** **On the one hand,** parents and schools **are supposed to** give children more space and freedom to explore nature. **On the other hand, it is advisable for** young people **to** use digital technology in a rational way **so that we can build a more harmonious and vibrant society.**',
              zh: '归根结底，我坚信这一问题值得我们持续关注。一方面，家长和学校应该给予孩子更多探索自然的空间和自由。另一方面，建议年轻人以理性的方式使用数字科技，从而让我们共同建设一个更加和谐且充满活力的社会。',
            },
          ],
          wordCount: 202,
        },
      },
    ],
    extraExpressionsIntro: '考场秒切速查：遇到「双图表 / 纯图画 / 单折线拐点 / 3项或5项静态数据」只需把首段微调 1 句：',
    extraExpressions: [
      { zh: '双图表（如 2026 养老机器人饼+柱）', en: 'Given are two charts, clearly illustrating [总标题]. In the left pie chart, over 72% show full or partial acceptance, while 27.9% reject them. In the right bar chart, safety ranks first at 46.3%, followed by price (24.9%) and convenience (10.7%).' },
      { zh: '单条动态折线（如 2023 健康素养）拐点句', en: 'It is particularly noteworthy that the growth accelerated markedly after 2016, representing an increase of 16.6 percentage points.' },
      { zh: '纯图画（无图表时替换变体③第2句）', en: 'Given is a simple yet thought-provoking drawing. In the picture, there is [主体], [doing sth], with [细节]. Below the picture, a caption reads that "[图下文字]".' },
      { zh: '动态表格 / 波动 / 下降安全动词', en: 'Given is a table ... | fluctuated around ... | declined noticeably from ... to ... | remained relatively stable at ...' },
      { zh: '三段双主体秒选表（绝不万事找政府！）', en: '教育儿童：schools + parents | 养老社区：local communities + young people | 消费科技：companies + consumers | 公共社会：the government (is) + ordinary citizens' },
    ],
    goodSentences: [
      {
        en: '【王无术解释大法 + 上位词兜底】不会拼扫地机器人/家电 → household appliances；不会拼露营骑行 → outdoor activities；不会拼好奇心 → the desire to learn new things；不会拼孝顺 → being kind to parents。',
        zh: '【考场防卡壳铁律】绝不硬憋生僻长词！用简单且零语法错的上位词或大白话短语解释，得分远高于拼错的高级词。',
      },
      {
        en: '【考场忘词急救卡（直接复用 small-02）】**Moreover, a case in point is myself. As a senior preparing for the postgraduate entrance exam, I find that** [用最简单的话写 1 句自己与主题的亲历感受].',
        zh: '万一考场写到第二段第二条原因时突然卡壳，直接用这句亲历举证替换 For another 两句（注意用 Moreover 自然衔接，不要在前面写 two reasons，逻辑 100% 自洽）。',
      },
      {
        en: '**By contrast,** [第3名] **stands at** [Z%]. / **By contrast,** [C], [D], **and** [E] **stand at** [X%], [Y%], **and** [Z%] **respectively.**',
        zh: '【3 项 / 5 项静态数据单复数防坑】只有 1 个并列末项用单数 stands at；2 个及以上用复数 stand at ... respectively。',
      },
    ],
  },

  {
    id: 'tpl-small',
    category: 'template',
    number: 2,
    title: '小作文唯一通用模板（书信 / 通知 / 会议纪要 1 套通吃）',
    subtype: '小作文 1 篇通杀 · 3 格式一键切换',
    functions: ['抄题转写', '书信/通知视角秒切', '2027新大纲会议纪要'],
    isNewSyllabus: true,
    directions:
      '【小作文只背这 1 篇！（且 90% 复用你已默写 100 分的 small-01~07 原句）】点击下方「格式切换」一键看清：书信、通知、会议纪要全部同源，只需切换格式头尾和 1 个视角主语！',
    promptMaterial: { type: 'none' },
    topicAnalysis:
      '★ 极简小作文铁律（实话实说：头尾+连接词+排比通用，二段按题干 4 选 2 乐高拼装）：\n1. 先看收件人确定格式与视角：好友/个人 = 书信（`Dear Jack, ... I am writing ... Yours, Li Ming`）；面向大众 = 通知（居中 `Notice` + 日期 + `This notice is ... The Students\' Union`）；会议记录 = 纪要（`Minutes / Date / Venue / Attendees` + 客观过去时 + `Recorded by: Li Ming`）。\n2. 考场二段别死搬活动模板：遇到「邀请/介绍/通知（如 2025 短剧）」直接套下方主文；遇到「2026 回信谈感受+提问」或「2024 调研计划/提建议」，直接把二段第 1–2 句替换成底部「高分替换表达」里的对应积木（100% 都是你 small-01~07 背过的熟句），确保要点全覆盖、稳拿 8+/10 分！\n3. 抄题大法：第一段和二段的核心主题直接抄题干现成英文短语（谜底就在谜面上），绝不自造生僻词。',
    outline: [
      {
        section: '首段 · 寒暄 + 抄题点明目的（随格式秒切视角）',
        sentenceHint: '2 句 · 约 28 词',
        steps: ['主动发信用 I hope everything is going well / 回信用 It is so great to', 'I am writing for the purpose of 直接抄题干两个指令'],
      },
      {
        section: '二段 · 核心细节（抄题/时间地点或建议）+ 三连排比意义',
        sentenceHint: '3 句 · 约 72 词',
        steps: ['To begin with 落实要点 1（活动时间地点 / 具体建议或感受）', 'In addition, it is characterized by 补充核心特征', 'Moreover 三连排比（bring ... arouse ... help）直接默写'],
      },
      {
        section: '三段 · 唯一万能收尾 + 得体落款',
        sentenceHint: '2 句 · 约 20 词',
        steps: ['I am looking forward to 期待回复', 'Please let me know if you have any suggestions or questions'],
      },
    ],
    vocab: [
      { term: 'for the purpose of', pos: 'phr.', meaning: '为了……目的（书信/通知/纪要三格式通杀骨头）' },
      { term: 'be scheduled to take place', pos: 'v.', meaning: '定于……举行（活动/邀请/通知万能句干）' },
      { term: 'be characterized by', pos: 'v.', meaning: '以……为特色（复用 small-01~05 + 大作文）' },
      { term: 'arouse one\'s passion for', pos: 'v.', meaning: '唤起对……的热情（三连排比核心）' },
      { term: 'it is advisable for ... to', pos: 'phr.', meaning: '建议某人做……（建议/计划/纪要万能句干）' },
      { term: 'reached a consensus', pos: 'v.', meaning: '达成共识（2027 新大纲会议纪要核心）' },
      { term: 'be particularly worth attention', pos: 'phr.', meaning: '特别值得关注（会议纪要核心）' },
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
    variants: [
      {
        id: 'letter',
        label: '① 书信 / 邮件（默认）',
        badge: '24/25/26连考',
        hint: '主文示范 2025「活动邀请/介绍」；若考 2026「谈感受+提问」或 2024「调研计划/建议」，头尾与三连排比不变，只需把二段第 1–2 句换成下方「4选2 积木替换句」！写好友用 Yours, / Best wishes,；官方用 Yours sincerely,。',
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
      },
      {
        id: 'notice',
        label: '② 通知 / 告示（客观视角）',
        badge: '主体段不动',
        hint: '注意看：和①书信对比，第二段正文几乎一字不改！只是去掉 Dear 换成居中 Notice + 日期，把 I am writing 换成 This notice is，落款换成 The Students\' Union！',
        outline: [
          {
            section: '首段 · Notice 格式 + 通知目的（客观视角）',
            sentenceHint: '1 句 · 约 19 词',
            steps: ['居中写 Notice + 右上角日期（无称呼）', 'This notice is for the purpose of inviting/informing...'],
          },
          {
            section: '二段 · 与 ① 书信完全同款正文（零新背量！）',
            sentenceHint: '3 句 · 约 73 词',
            steps: ['To begin with 时间地点（原封不动）', 'In addition, it is characterized by 精彩环节（原封不动）', 'Moreover 三连排比意义（原封不动）'],
          },
          {
            section: '三段 · 期待参与 + 官方组织落款',
            sentenceHint: '1 句 · 约 12 词',
            steps: ['We are looking forward to your active participation', '落款写 The Students\' Union（或题干指定部门）'],
          },
        ],
        essay: {
          title: 'Notice',
          date: 'June 10, 2026',
          paragraphs: [
            {
              en: '**This notice is for the purpose of** inviting all students to attend a short play based on a classic Chinese novel.',
              zh: '本通知旨在邀请全体同学观看一部改编自中国古典名著的短剧。',
            },
            {
              en: '**To begin with,** this play, adapted from Journey to the West, **is scheduled to take place at** 19:00 next Saturday **in the Center of Students\' Activities and last for** approximately two hours. **In addition, it is characterized by** a variety of engaging parts, **including** vivid dialogues and traditional costumes. **Moreover,** participating in it **can bring you great opportunities to** experience traditional Chinese culture, **arouse your passion for** literature, **and help you** make new friends.',
              zh: '首先，这部改编自《西游记》的短剧定于下周六晚七点在学生活动中心上演，时长约两小时。此外，它的特色在于包含许多引人入胜的环节，包括生动的对白与传统服饰。而且，参与其中能为你带来体验中国传统文化的绝佳机会，唤起你对文学的热情，并帮助你结交新朋友。',
            },
            {
              en: '**We are looking forward to your active participation.** **Please feel free to contact us if you have any questions.**',
              zh: '我们期待各位的积极参与。如有任何疑问，请随时与我们联系。',
            },
          ],
          signature: 'The Students\' Union',
          wordCount: 118,
        },
      },
      {
        id: 'minutes',
        label: '③ 会议纪要（2027 新大纲）',
        badge: '4句话闭眼背',
        hint: '新大纲必防格式！严禁套书信体，背死这 4 句客观过去时 + 规范 4 行元信息头（Date / Venue / Attendees / Recorded by），全套句干仍是你背过的老朋友！',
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
      },
    ],
    extraExpressionsIntro: '小作文遇到「回信谈感受/询问（2026）/ 提计划建议（2024）/ 感谢 / 申请 / 道歉」时，只需把二段第 1–2 句 1 秒替换（其余全部沿用）：',
    extraExpressions: [
      { zh: '【2026 谈感受 + 询问详情】替换二段第1句 + 尾句', en: 'It is so great to receive your video! ... To begin with, I was deeply impressed by the warm smiles and breathtaking scenery. ... Besides, I am quite curious to learn more about your travel, such as which city impressed you most and what local snacks you tried.' },
      { zh: '【2024 调研计划 / 建议信三步走】替换二段', en: 'To begin with, it is advisable for us to search online for historical background before setting off. In addition, we are supposed to take photos and interview local residents, and finally summarize our findings into a short report.' },
      { zh: '【感谢信】替换二段第1句', en: 'To begin with, it was your tremendous help that enabled me to enjoy a fruitful experience. Thus, I am deeply grateful to you for your kindness.' },
      { zh: '【申请信】首段 + 优势 + 尾段', en: 'As a senior student who is quite interested in [主题], I am writing for the purpose of applying for [职位]. ... Compared with others, I possess richer experience in [领域]. ... If I am lucky enough to be accepted, I will do my utmost to fulfill my duties.' },
      { zh: '【道歉信】寒暄 + 解释 + 补救', en: 'I am deeply sorry to tell you that I cannot make it since I have been exceedingly busy preparing for an important exam. To make up for this, I suggest that we [补救方案].' },
    ],
    goodSentences: [
      {
        en: '【书信回信开场】**It is so great to** hear from you / hear that **[直接抄题干事件]**.（道歉/安慰换 **I am deeply sorry to**）',
        zh: '主动发信用 I hope everything is going well with you；回复来信用 It is so great to hear from you，绝不写反！',
      },
      {
        en: '【熟句保底提醒】`in the Center of Students\' Activities` 是你 small-01 默写 100 分的原书熟句，考研阅卷零扣分，直接沿用无需推翻；若想写更短也可换 `in the Student Activity Center`。',
        zh: '考前 9 天优先保护已经刻进肌肉记忆的熟句，不为了微小语体差异增加背诵负担。',
      },
      {
        en: '【纪要单复数提醒】单数主语（如 wasting food）配 **is particularly worth attention**；复数主语（如 these issues）改 **are**。',
        zh: '会议纪要主体 4 句话全用一般过去时（was held / introduced / shared / agreed），仅转述建议与普遍现象用一般现在时。',
      },
    ],
  },
];
