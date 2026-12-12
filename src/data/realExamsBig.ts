import { RealExamPrompt } from './boosterPack';

/**
 * 2017–2026 近 10 年考研英语二大作文完整真题（10 道）+ 2025/2026 英一双图/表格跨练（2 道）
 * 每一道题均严格按我们的「终极融合定稿唯一通用模板」生成槽位拆解 + 完整蓝字骨架示范文！
 */
export const REAL_BIG_EXAMS: RealExamPrompt[] = [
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
    templateRecipe: '大作文融合定稿 → 首段【静态柱/饼】 + 二段抄首段第1/2项动词化',
    slotMap: [
      { label: '① 主题词', value: "children's outdoor activities / outdoor activities" },
      { label: '② 两个动词好处(抄首段!)', value: 'satisfy their curiosity  +  foster their observation skills' },
      { label: '③ 受益人群', value: 'children' },
      { label: '④ 双主体(A复数+B)', value: 'schools and communities  /  parents' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a bar chart, clearly illustrating** people\'s views on children\'s outdoor activities. **Overall,** satisfying curiosity **ranks first at** 54.6%, **followed closely by** fostering observation skills **at** 54.5%. **By contrast, the figures for** physical fitness **and** parent-child interaction **stand at** 37.2% **and** 33.2% **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** children\'s outdoor activities. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** outdoor activities **should never be overlooked.** **To be specific,** such activities **can not only help** children satisfy their curiosity **but also enable them to** foster their observation skills, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** schools and communities **are supposed to offer stronger support and guidance for** children\'s outdoor activities. **On the other hand, it is advisable for** parents **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'outdoor activities', zh: '户外活动' },
      { en: 'satisfy their curiosity', zh: '满足好奇心（动词短语，直接进二段！）' },
      { en: 'foster their observation skills', zh: '培养观察力（动词短语，直接进二段！）' },
      { en: 'physical fitness / parent-child interaction', zh: '强身健体 / 亲子互动（放 the figures for 后直接用名词）' },
    ],
    antiPitfallTip:
      '防踩雷：这是多选调查（总和 179.5%），首段用 ranks first at / the figures for ... stand at，绝不能写 "percentage accounts for"！',
  },
  {
    id: 'real-2025-e2-big',
    year: 2025,
    examLabel: '2025 英语二 · 大作文',
    category: 'big',
    title: '柱状图：社区老年人日常休闲活动',
    subtype: '多选柱状图（5 项）',
    directions:
      'Write an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某社区老年人主要日常休闲活动调查',
      unit: '%',
      note: '注：多项选择调查（共 5 项，后三项用 By contrast, the figures for C, D, and E stand at ... respectively 合并）。',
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
    templateRecipe: '大作文融合定稿 → 首段【静态柱/饼(5项)】 + 二段选【休闲/健康类】动词短语',
    slotMap: [
      { label: '① 主题词', value: "seniors' daily leisure activities / daily leisure activities" },
      { label: '② 两个动词好处(休闲健康表)', value: 'relieve daily stress  +  stay physically and mentally active' },
      { label: '③ 受益人群', value: 'elderly people' },
      { label: '④ 双主体(A复数+B)', value: 'local communities  /  families and seniors' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a bar chart, clearly illustrating** elderly residents\' major daily leisure activities in a community. **Overall,** watching TV **ranks first at** 90.8%, **followed by** taking a walk **at** 68.3%. **By contrast, the figures for** gardening, reading, **and** playing chess **stand at** 34.7%, 31.8%, **and** 18.4% **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** seniors\' daily leisure activities. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** daily leisure activities **should never be overlooked.** **To be specific,** such activities **can not only help** elderly people relieve daily stress **but also enable them to** stay physically and mentally active, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** local communities **are supposed to offer stronger support and guidance for** seniors\' daily leisure activities. **On the other hand, it is advisable for** families and seniors **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'daily leisure activities', zh: '日常休闲活动' },
      { en: 'watching TV / taking a walk', zh: '看电视 / 散步' },
      { en: 'gardening / reading / playing chess', zh: '养花 / 阅读 / 下棋' },
      { en: 'relieve daily stress / stay physically and mentally active', zh: '缓解日常压力 / 保持身心活跃' },
    ],
    antiPitfallTip:
      '防踩雷：看电视 90.8% 与散步 68.3% 差距较大，写 followed by 即可不加 closely；二段直接套【休闲/健康类】短语，避免生硬套用 watching TV！',
  },
  {
    id: 'real-2024-e2-big',
    year: 2024,
    examLabel: '2024 英语二 · 大作文',
    category: 'big',
    title: '柱状图：高校劳动实践课学生收获',
    subtype: '多选柱状图（⚠️顺序陷阱）',
    directions:
      'Write an essay based on the chart below. In your essay, you should\n1) describe and interpret the chart, and\n2) give your comments.\nWrite your answer in about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某高校劳动实践课学生主要收获调查',
      unit: '%',
      note: '注：原卷最上方是 84.8%，数值最大的是第二行“学习了相关知识 91.3%”，务必按数值从大到小写！',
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
    templateRecipe: '大作文融合定稿 → 首段【静态柱/饼】 + 二段抄首段第1/2项动词化',
    slotMap: [
      { label: '① 主题词', value: 'college labor courses / practical labor education' },
      { label: '② 两个动词好处(抄首段!)', value: 'acquire relevant knowledge  +  improve their hands-on skills' },
      { label: '③ 受益人群', value: 'college students' },
      { label: '④ 双主体(A复数+B)', value: 'universities  /  young students' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a bar chart, clearly illustrating** college students\' main gains from a labor practice course. **Overall,** acquiring relevant knowledge **ranks first at** 91.3%, **followed closely by** improving hands-on skills **at** 84.8%. **By contrast, the figures for** feeling relaxed **and** enhancing teamwork **stand at** 54.4% **and** 32.6% **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** college labor courses. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** practical labor education **should never be overlooked.** **To be specific,** such courses **can not only help** college students acquire relevant knowledge **but also enable them to** improve their hands-on skills, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** universities **are supposed to offer stronger support and guidance for** college labor courses. **On the other hand, it is advisable for** young students **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'labor practice course', zh: '劳动实践课' },
      { en: 'acquire relevant knowledge', zh: '学习相关知识（第 1 名 91.3%）' },
      { en: 'improve hands-on / practical skills', zh: '提升动手能力（第 2 名 84.8%）' },
      { en: 'feeling relaxed / enhancing teamwork', zh: '感觉心情舒畅 / 增强合作能力' },
    ],
    antiPitfallTip:
      '防踩雷：2024 原图最大项 91.3% 藏在第二行，考场先找最大数字再填 ranks first at！不会拼 hands-on skills 直接写 practical skills。',
  },
  {
    id: 'real-2023-e2-big',
    year: 2023,
    examLabel: '2023 英语二 · 大作文',
    category: 'big',
    title: '折线图：2012–2021 我国居民健康素养水平',
    subtype: '动态单折线图',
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
    templateRecipe: '大作文融合定稿 → 首段【动态折线/表】 + 二段选【休闲/健康类】动词短语',
    slotMap: [
      { label: '① 主题词', value: "residents' health literacy / public health education" },
      { label: '② 两个动词好处(休闲健康表)', value: 'prevent common diseases  +  build healthy lifestyles' },
      { label: '③ 受益人群', value: 'ordinary citizens' },
      { label: '④ 双主体(A复数+B)', value: 'relevant departments  /  individuals' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a line chart, clearly illustrating the striking changes in** Chinese residents\' health literacy level **from** 2012 **to** 2021. **During this period,** the figure **rose steadily from** 8.80% **to** 25.40%. **Meanwhile, it is particularly noteworthy that** the growth **accelerated markedly after** 2016.',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** residents\' health literacy. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** public health education **should never be overlooked.** **To be specific,** good health literacy **can not only help** ordinary citizens prevent common diseases **but also enable them to** build healthy lifestyles, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** relevant departments **are supposed to offer stronger support and guidance for** public health education. **On the other hand, it is advisable for** individuals **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'health literacy level', zh: '健康素养水平' },
      { en: 'accelerated markedly after 2016', zh: '在 2016 年之后显著加速' },
      { en: 'prevent common diseases / build healthy lifestyles', zh: '预防常见疾病 / 养成健康生活方式' },
      { en: 'relevant departments', zh: '相关部门（复数，永配 are supposed to）' },
    ],
    antiPitfallTip:
      '防踩雷：十年数据只抓起点 8.80%、终点 25.40% 和 2016 加速拐点，与动态首段模板 100% 严丝合缝！',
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
    templateRecipe: '大作文融合定稿 → 首段【动态双柱翻倍句】 + 二段选【科技/消费类】动词短语',
    slotMap: [
      { label: '① 主题词', value: 'express delivery services / modern logistics services' },
      { label: '② 两个动词好处(科技消费表)', value: 'save valuable time and energy  +  enjoy greater convenience in shopping' },
      { label: '③ 受益人群', value: 'urban and rural consumers' },
      { label: '④ 双主体(A复数+B)', value: 'express companies  /  consumers' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a bar chart, clearly illustrating the striking changes in** China\'s express delivery volume **from** 2018 **to** 2020. **During this period,** the total number **rose steadily from** 51 billion **to** 83 billion. **Meanwhile, it is particularly noteworthy that** rural express parcels **more than doubled, climbing sharply from** 12 billion **to** 30 billion.',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** express delivery services. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** modern logistics services **should never be overlooked.** **To be specific,** express delivery **can not only help** urban and rural consumers save valuable time and energy **but also enable them to** enjoy greater convenience in shopping, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** express companies **are supposed to offer stronger support and guidance for** green and efficient express delivery services. **On the other hand, it is advisable for** consumers **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'express delivery volume / rural express parcels', zh: '快递业务量 / 农村快递件数' },
      { en: 'more than doubled', zh: '翻了一倍多（12 → 30 十亿件）' },
      { en: 'save valuable time and energy / enjoy greater convenience', zh: '节省宝贵时间精力 / 享受更大便利' },
    ],
    antiPitfallTip:
      '防踩雷：单位是“10 亿件（billion）”，农村 12→30 才是 more than doubled，总体 51→83 不是翻倍！',
  },
  {
    id: 'real-2021-e2-big',
    year: 2021,
    examLabel: '2021 英语二 · 大作文',
    category: 'big',
    title: '柱状图：某市居民体育锻炼方式调查',
    subtype: '多选柱状图',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '某市居民体育锻炼方式调查',
      unit: '%',
      note: '注：多项选择调查（各项占比之和超过 100%）。',
      chartSeries: [
        {
          name: '占比',
          data: [
            { label: '独自锻炼', value: 54.3, display: '54.3%' },
            { label: '与朋友一起', value: 47.7, display: '47.7%' },
            { label: '与家人一起', value: 23.9, display: '23.9%' },
            { label: '团体活动', value: 15.8, display: '15.8%' },
          ],
        },
      ],
    },
    templateRecipe: '大作文融合定稿 → 首段【静态柱/饼】 + 二段选【休闲/健康类】动词短语',
    slotMap: [
      { label: '① 主题词', value: "residents' physical exercise / regular physical exercise" },
      { label: '② 两个动词好处(休闲健康表)', value: 'improve their physical fitness  +  relieve daily stress' },
      { label: '③ 受益人群', value: 'ordinary citizens' },
      { label: '④ 双主体(A复数+B)', value: 'local communities  /  individuals' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a bar chart, clearly illustrating** the ways residents in a certain city take physical exercise. **Overall,** exercising alone **ranks first at** 54.3%, **followed closely by** working out with friends **at** 47.7%. **By contrast, the figures for** exercising with family **and** joining group activities **stand at** 23.9% **and** 15.8% **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** residents\' physical exercise. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** regular physical exercise **should never be overlooked.** **To be specific,** flexible workouts **can not only help** ordinary citizens improve their physical fitness **but also enable them to** relieve daily stress, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** local communities **are supposed to offer stronger support and guidance for** residents\' physical exercise. **On the other hand, it is advisable for** individuals **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'exercising alone / working out with friends', zh: '独自锻炼 / 与朋友一起锻炼' },
      { en: 'exercising with family / joining group activities', zh: '与家人一起锻炼 / 参加团体活动' },
      { en: 'improve physical fitness / relieve daily stress', zh: '增强体质 / 缓解日常压力' },
    ],
    antiPitfallTip:
      '防踩雷：2021 也是总和超 100% 的多选柱状图（141.7%），用 ranks first at / the figures for ... stand at 100% 避雷！',
  },
  {
    id: 'real-2020-e2-big',
    year: 2020,
    examLabel: '2020 英语二 · 大作文',
    category: 'big',
    title: '饼状图：某高校学生手机阅读目的调查',
    subtype: '静态饼状图',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'pie_chart',
      title: '某高校学生手机阅读目的调查',
      unit: '%',
      chartSeries: [
        {
          name: '占比',
          data: [
            { label: '学习知识', value: 59.5, display: '59.5%' },
            { label: '消磨时间', value: 21.3, display: '21.3%' },
            { label: '获取信息', value: 17.0, display: '17.0%' },
            { label: '其他', value: 2.2, display: '2.2%' },
          ],
        },
      ],
    },
    templateRecipe: '大作文融合定稿 → 首段【静态饼图(pie)】 + 二段直接抄首段第1/3项动词化',
    slotMap: [
      { label: '① 主题词', value: 'mobile reading among college students / mobile reading' },
      { label: '② 两个动词好处(抄首段!)', value: 'learn useful knowledge  +  acquire timely information' },
      { label: '③ 受益人群', value: 'college students' },
      { label: '④ 双主体(A复数+B)', value: 'universities and digital platforms  /  college students' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a pie chart, clearly illustrating** the purposes of mobile reading among students in a certain university. **Overall,** learning knowledge **ranks first at** 59.5%, **followed by** killing time **at** 21.3%. **By contrast, the figures for** acquiring information **and** other purposes **stand at** 17.0% **and** 2.2% **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** mobile reading among college students. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** mobile reading **should never be overlooked.** **To be specific,** purposeful mobile reading **can not only help** college students learn useful knowledge **but also enable them to** acquire timely information, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** universities and digital platforms **are supposed to offer stronger support and guidance for** mobile reading. **On the other hand, it is advisable for** college students **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'mobile reading', zh: '手机阅读' },
      { en: 'learn useful knowledge', zh: '学习知识（直接抄自 59.5%）' },
      { en: 'acquire timely information', zh: '获取信息（直接抄自 17.0%）' },
    ],
    antiPitfallTip:
      '防踩雷：饼图开头把 bar chart 换成 pie chart；59.5% 远高于 21.3%，写 followed by 即可不加 closely！',
  },
  {
    id: 'real-2019-e2-big',
    year: 2019,
    examLabel: '2019 英语二 · 大作文',
    category: 'big',
    title: '双柱状图：2013 vs 2018 高校本科毕业生去向',
    subtype: '动态对比柱状图',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'bar_chart',
      title: '2013年与2018年某高校本科毕业生去向统计',
      unit: '%',
      chartSeries: [
        {
          name: '2013年',
          data: [
            { label: '就业', value: 68.1, display: '68.1%' },
            { label: '升学', value: 26.3, display: '26.3%' },
            { label: '创业', value: 1.3, display: '1.3%' },
          ],
        },
        {
          name: '2018年',
          data: [
            { label: '就业', value: 60.7, display: '60.7%' },
            { label: '升学', value: 34.0, display: '34.0%' },
            { label: '创业', value: 2.6, display: '2.6%' },
          ],
        },
      ],
    },
    templateRecipe: '大作文融合定稿 → 首段【动态对比柱(一降两升)】 + 二段选【教育/成长类】',
    slotMap: [
      { label: '① 主题词', value: "college graduates' diverse choices / further education and entrepreneurship" },
      { label: '② 两个动词好处(教育成长表)', value: 'develop deeper professional skills  +  seize wider career opportunities' },
      { label: '③ 受益人群', value: 'young graduates' },
      { label: '④ 双主体(A复数+B)', value: 'universities  /  college graduates' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a bar chart, clearly illustrating the striking changes in** college graduates\' choices **from** 2013 **to** 2018. **During this period,** the proportion of students hunting for a job **declined noticeably from** 68.1% **to** 60.7%. **Meanwhile, it is particularly noteworthy that** pursuing further study **rose steadily from** 26.3% **to** 34.0%, **while** starting a business **doubled from** 1.3% **to** 2.6%.',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** college graduates\' diverse choices. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** further education and entrepreneurship **should never be overlooked.** **To be specific,** such paths **can not only help** young graduates develop deeper professional skills **but also enable them to** seize wider career opportunities, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** universities **are supposed to offer stronger support and guidance for** college graduates\' career planning. **On the other hand, it is advisable for** college graduates **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'hunting for a job / pursuing further study', zh: '就业 / 升学' },
      { en: 'starting a business / doubled from 1.3% to 2.6%', zh: '创业 / 从 1.3% 翻倍至 2.6%' },
      { en: 'declined noticeably from ... to ...', zh: '从……明显下降至……' },
    ],
    antiPitfallTip:
      '防踩雷：本题一降两升（就业降 68.1%→60.7%，升学升 26.3%→34.0%，创业正好翻倍 1.3%→2.6%），下降用 declined noticeably 非常安全。',
  },
  {
    id: 'real-2018-e2-big',
    year: 2018,
    examLabel: '2018 英语二 · 大作文',
    category: 'big',
    title: '饼状图：消费者选择餐厅关注因素调查',
    subtype: '静态饼状图（5 项）',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'pie_chart',
      title: '2017年某市消费者选择餐厅时的关注因素',
      unit: '%',
      chartSeries: [
        {
          name: '占比',
          data: [
            { label: '特色', value: 36.3, display: '36.3%' },
            { label: '服务', value: 26.8, display: '26.8%' },
            { label: '环境', value: 24.2, display: '24.2%' },
            { label: '价格', value: 8.0, display: '8.0%' },
            { label: '其他', value: 4.7, display: '4.7%' },
          ],
        },
      ],
    },
    templateRecipe: '大作文融合定稿 → 首段【静态饼图(pie)】 + 二段直接回扣特色/服务/环境',
    slotMap: [
      { label: '① 主题词', value: "consumers' pursuit of quality dining / quality dining services" },
      { label: '② 两个动词好处(抄首段前3项!)', value: 'enjoy distinctive dishes and quality service  +  experience pleasant surroundings' },
      { label: '③ 受益人群', value: 'ordinary consumers' },
      { label: '④ 双主体(A复数+B)', value: 'restaurants and relevant departments  /  consumers' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a pie chart, clearly illustrating** the factors consumers consider when choosing restaurants. **Overall,** distinctive features **rank first at** 36.3%, **followed by** service **at** 26.8% **and** surroundings **at** 24.2%. **By contrast, the figures for** price **and** other factors **stand at** 8.0% **and** 4.7% **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** consumers\' pursuit of quality dining. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** quality dining services **should never be overlooked.** **To be specific,** better restaurants **can not only help** ordinary consumers enjoy distinctive dishes and quality service **but also enable them to** experience pleasant surroundings, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** restaurants and relevant departments **are supposed to offer stronger support and guidance for** quality dining services. **On the other hand, it is advisable for** consumers **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'distinctive features', zh: '特色（复数，配 rank first at 不加 s！）' },
      { en: 'service / surroundings / price', zh: '服务 / 环境 / 价格' },
      { en: 'enjoy distinctive dishes / experience pleasant surroundings', zh: '享用特色菜品 / 体验舒适环境' },
    ],
    antiPitfallTip:
      '防踩雷：distinctive features 是复数主语，首段动词用 rank first at（去掉 s）！二段直接把首段前三名（特色、服务、环境）织进去，扣题极强！',
  },
  {
    id: 'real-2017-e2-big',
    year: 2017,
    examLabel: '2017 英语二 · 大作文',
    category: 'big',
    title: '双折线图：2013–2015 我国博物馆数量与参观人数',
    subtype: '动态双折线图',
    directions:
      'Write an essay based on the chart below. In your writing, you should\n1) interpret the chart, and\n2) give your comments.\nYou should write about 150 words on the ANSWER SHEET. (15 points)',
    promptMaterial: {
      type: 'dual_chart',
      title: '2013–2015年我国博物馆数量与参观人数变化',
      chartSeries: [
        {
          name: '博物馆数量（个）',
          chartType: 'line_chart',
          unit: '个',
          data: [
            { label: '2013', value: 4165, display: '4165' },
            { label: '2014', value: 4510, display: '4510' },
            { label: '2015', value: 4692, display: '4692' },
          ],
        },
        {
          name: '参观人数（十万人次）',
          chartType: 'line_chart',
          unit: '十万人次',
          data: [
            { label: '2013', value: 6378, display: '6378' },
            { label: '2014', value: 7177, display: '7177' },
            { label: '2015', value: 7811, display: '7811' },
          ],
        },
      ],
    },
    templateRecipe: '大作文融合定稿 → 首段【动态双线齐升】 + 二段选【文化/社会类】动词短语',
    slotMap: [
      { label: '① 主题词', value: 'visiting museums / public cultural services' },
      { label: '② 两个动词好处(文化社会表)', value: 'broaden their horizons  +  enrich their spiritual life' },
      { label: '③ 受益人群', value: 'ordinary citizens' },
      { label: '④ 双主体(A复数+B)', value: 'museums and relevant departments  /  individuals' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a line chart, clearly illustrating the striking changes in** China\'s museums and museum visitors **from** 2013 **to** 2015. **During this period,** the number of museums **rose steadily from** 4,165 **to** 4,692. **Meanwhile, it is particularly noteworthy that** museum visitors **climbed sharply from** 637.8 million **to** 781.1 million.',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** visiting museums. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** public cultural services **should never be overlooked.** **To be specific,** museum visits **can not only help** ordinary citizens broaden their horizons **but also enable them to** enrich their spiritual life, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** museums and relevant departments **are supposed to offer stronger support and guidance for** public cultural services. **On the other hand, it is advisable for** individuals **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'the number of museums', zh: '博物馆数量' },
      { en: '637.8 million to 781.1 million', zh: '6.378 亿人次至 7.811 亿人次（十万=0.1 million）' },
      { en: 'broaden their horizons / enrich their spiritual life', zh: '开阔眼界 / 丰富精神生活' },
    ],
    antiPitfallTip:
      '防踩雷：原图参观人数单位是“十万人次”，6378 个十万 = 637.8 million（约 6.38 亿），千万别写成 6,378 visitors！',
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
    templateRecipe: '大作文融合定稿 → 首段【双图表】 + 二三段回扣“安全与价格”痛点',
    slotMap: [
      { label: '① 主题词', value: 'smart elderly-care robots / smart elderly care' },
      { label: '② 两个动词好处', value: 'receive reliable daily care  +  relieve family caregiving burdens' },
      { label: '③ 受益人群', value: 'aging families' },
      { label: '④ 双主体(A复数+B)', value: 'manufacturers and relevant departments  /  families' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given are two charts, clearly illustrating** consumers\' acceptance of and primary concerns about elderly-care robots. **In the left pie chart,** over 72% show full (39.3%) or partial (32.8%) acceptance, **while** 27.9% reject them. **In the right bar chart,** safety **ranks first at** 46.3%, **followed by** price **at** 24.9% **and** convenience **at** 10.7%.',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** smart elderly-care robots. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** smart elderly care **should never be overlooked.** **To be specific,** safe and affordable robots **can not only help** aging families receive reliable daily care **but also enable them to** relieve family caregiving burdens, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** manufacturers and relevant departments **are supposed to offer stronger support and safety guidance for** elderly-care robots. **On the other hand, it is advisable for** families **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'elderly-care robots / smart elderly care', zh: '养老机器人 / 智慧养老' },
      { en: 'full or partial acceptance', zh: '完全或部分接受（合计 72.1%）' },
      { en: 'safe and affordable robots / safety guidance', zh: '安全亲民的机器人 / 安全规范引导（回扣柱图痛点！）' },
    ],
    antiPitfallTip:
      '防踩雷：饼图 39.3%+32.8%=72.1% 才过半；三段首句 deserves our attention and further consideration 完美衔接“安全与价格顾虑”！',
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
    templateRecipe: '大作文融合定稿 → 首段【动态表格(Given is a table)】 + 二段选【科技/消费类】',
    slotMap: [
      { label: '① 主题词', value: 'modern household appliances / smart home devices' },
      { label: '② 两个动词好处(科技消费表)', value: 'save time on household chores  +  enjoy greater daily comfort' },
      { label: '③ 受益人群', value: 'ordinary families' },
      { label: '④ 双主体(A复数+B)', value: 'relevant companies  /  consumers' },
    ],
    templateModelEssay: {
      paragraphs: [
        '**Given is a table, clearly illustrating the striking changes in** the ownership of major household appliances per 100 households in China **from** 2014 **to** 2023. **During this period,** air conditioners **nearly doubled, climbing sharply from** 75.2 **to** 145.9. **Meanwhile, the figures for** washing machines **and** refrigerators **rose steadily from** 83.7 **and** 85.5 **to** 98.2 **and** 103.4 **respectively.**',
        '**What is presented above, apparently, reveals a noteworthy phenomenon concerning** modern household appliances. **Then, what accounts for it?** **For one thing, in recent years, contemporary society has been characterized by rising living standards and rapid social progress, which has encouraged people to pursue a better quality of life and enjoy a wider range of choices.** **For another, the practical value of** smart home devices **should never be overlooked.** **To be specific,** modern appliances **can not only help** ordinary families save time on household chores **but also enable them to** enjoy greater daily comfort, **thus contributing to their overall well-being.**',
        '**In the final analysis, I am convinced that this phenomenon deserves our attention and further consideration.** **On the one hand,** relevant companies **are supposed to offer stronger support and guidance for** green and smart household appliances. **On the other hand, it is advisable for** consumers **to make active and rational efforts in this regard so that we can build a more harmonious and vibrant society.**',
      ],
    },
    safeVocab: [
      { en: 'major household appliances', zh: '主要家用电器（上位词统称）' },
      { en: 'air conditioners / washing machines / refrigerators', zh: '空调 / 洗衣机 / 电冰箱' },
      { en: 'save time on household chores / enjoy greater daily comfort', zh: '节省家务时间 / 享受更舒适的日常生活' },
    ],
    antiPitfallTip:
      '防踩雷：题干是 table 不是 chart，开头务必用 Given is a table！',
  },
];
