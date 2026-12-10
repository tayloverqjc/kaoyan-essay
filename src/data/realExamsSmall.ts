import { RealExamPrompt } from './boosterPack';

/**
 * 2017–2026 近 10 年考研英语二小作文完整真题（全部 10 道）
 * 每一道题均严格按我们的「小作文唯一通用模板（格式外壳 + 二段指令积木）」生成套用配方与完整蓝字骨架范文！
 */
export const REAL_SMALL_EXAMS: RealExamPrompt[] = [
  {
    id: 'real-2026-e2-small',
    year: 2026,
    examLabel: '2026 英语二 · 小作文',
    category: 'small',
    title: '邮件回复：回应好友来华旅游视频',
    subtype: '私人邮件（谈感受+提问）',
    directions:
      'Suppose your friend Jack has shared with you a video of his family\'s travel in China. Write an email to tell him\n1) how you feel about the video, and\n2) your wish to learn more about their travel.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name in your email; Use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【谈感受+提问(26)】',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear Jack, ... Yours, Li Ming' },
      { label: '② 首段抄题', value: "the video of your family's travel in China" },
      { label: '③ 二段积木', value: 'impressed by 感受 + 三连排比 + curious 两个万能问题' },
    ],
    templateModelEssay: {
      salutation: 'Dear Jack,',
      paragraphs: [
        '**It is so great to** receive the video of your family\'s travel in China. **I am writing for the purpose of** sharing my feelings about the video **and** learning more details about your journey.',
        '**To begin with, I was deeply impressed by** the warm smiles of your family and the wonderful scenes shown in your video. **Moreover, watching it can bring me great opportunities to** appreciate different customs, **arouse my passion for** exploring new places, **and help me** relax after busy study. **Besides, I am quite curious to learn more about** your trip, **such as** which city impressed you most **and** what local snacks you tried.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'be deeply impressed by', zh: '对……印象深刻' },
      { en: 'wonderful scenes / breathtaking scenery', zh: '精彩画面 / 令人惊叹的风景' },
      { en: 'local snacks', zh: '当地小吃' },
      { en: 'Yours, / Best wishes,', zh: '写给好友最得体的落款' },
    ],
    antiPitfallTip:
      '防踩雷：写给好友 Jack 的回信，首段用 It is so great to...，严禁套用通知官腔！',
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
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【活动介绍/邀请(25)】（100%原模板！）',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear John, ... Yours, Li Ming' },
      { label: '② 首段抄题', value: 'a short play based on a classic Chinese novel' },
      { label: '③ 二段积木', value: 'is scheduled to 时间地点 + is characterized by + 三连排比' },
    ],
    templateModelEssay: {
      salutation: 'Dear John,',
      paragraphs: [
        '**I hope everything is going well with you.** **I am writing for the purpose of** introducing a short play based on a classic Chinese novel **and** inviting you to take part in it.',
        '**To begin with,** this short play, adapted from Journey to the West, **is scheduled to take place at** 19:00 next Saturday **in the Center of Students\' Activities and last for** approximately two hours. **In addition, it is characterized by** a variety of engaging parts, **including** vivid dialogues and traditional costumes. **Moreover, participating in it can bring you great opportunities to** experience Chinese culture, **arouse your passion for** classic literature, **and help you** make new friends.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'a short play based on a classic Chinese novel', zh: '改编自中国古典名著的短剧（抄题！）' },
      { en: 'vivid dialogues and traditional costumes', zh: '生动的对白与传统服饰' },
      { en: 'experience Chinese culture', zh: '体验中国文化' },
    ],
    antiPitfallTip:
      '防踩雷：这是你主动发信邀请，首段必须用 I hope everything is going well with you，千万别写成回信 "Thanks for your email"！',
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
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【计划/提建议(24)】（100%原模板！）',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear Jack, ... Yours, Li Ming' },
      { label: '② 首段抄题', value: 'our survey on the protection of old houses in an ancient town' },
      { label: '③ 二段积木', value: 'advisable 查资料 → supposed to 拍照采访 → finally 总结报告 + 三连排比' },
    ],
    templateModelEssay: {
      salutation: 'Dear Jack,',
      paragraphs: [
        '**I hope everything is going well with you.** **I am writing for the purpose of** putting forward my plan for our survey on the protection of old houses in the ancient town **and** asking for your opinion.',
        '**To begin with, it is advisable for** us **to** search online for relevant background information before setting off. **In addition, we are supposed to** focus on key details such as taking photos and interviewing local residents, **and finally** summarize our findings into a clear report. **Moreover, doing so can bring us great opportunities to** broaden our horizons, **arouse our passion for** cultural preservation, **and help us** complete the survey efficiently.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'the protection of old houses', zh: '老宅保护（抄题！）' },
      { en: 'interview local residents', zh: '采访当地居民' },
      { en: 'summarize our findings into a clear report', zh: '将调研结果汇总成清晰报告' },
    ],
    antiPitfallTip:
      '防踩雷：计划类题目切忌空喊口号，用咱们模板的“出发前查资料 → 实地拍照采访 → 汇总报告”三步走稳拿高分档！',
  },
  {
    id: 'real-2023-e2-small',
    year: 2023,
    examLabel: '2023 英语二 · 小作文',
    category: 'small',
    title: '邮件建议：艺术展与机器人展二选一推荐',
    subtype: '建议邮件（提建议+给理由）',
    directions:
      'An art exhibition and a robot show are to be held on Sunday, and your friend David asks you which one he should go to. Write him an email to\n1) make a suggestion, and\n2) give your reason(s).\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not use your own name. Use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【计划/提建议】+【活动特征】混搭',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear David, ... Yours, Li Ming' },
      { label: '② 首段抄题', value: 'making a suggestion between the art exhibition and the robot show' },
      { label: '③ 二段积木', value: 'it is advisable for you to choose + is characterized by + 三连排比理由' },
    ],
    templateModelEssay: {
      salutation: 'Dear David,',
      paragraphs: [
        '**It is so great to** hear from you. **I am writing for the purpose of** making a suggestion on which event to attend on Sunday **and** explaining my reasons.',
        '**To begin with, it is advisable for** you **to** choose the robot show rather than the art exhibition. **In addition, this show is characterized by** a variety of engaging parts, **including** smart home robots and interactive displays. **Moreover, attending it can bring you great opportunities to** learn about cutting-edge technology, **arouse your passion for** scientific innovation, **and help you** gain a unique and memorable experience.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'the robot show / the art exhibition', zh: '机器人展 / 艺术展（抄题！）' },
      { en: 'interactive displays', zh: '互动展示' },
      { en: 'scientific innovation', zh: '科技创新' },
    ],
    antiPitfallTip:
      '防踩雷：二选一建议信一定要在二段第 1 句明确表态选哪一个（推荐机器人展或艺术展均可，选更好写词的那个！）。',
  },
  {
    id: 'real-2022-e2-small',
    year: 2022,
    examLabel: '2022 英语二 · 小作文',
    category: 'small',
    title: '邮件邀请：邀留学生参加校园美食节',
    subtype: '邀请邮件（⚠️落款 Zhang Wei）',
    directions:
      'Suppose you are planning a campus food festival. Write an email to the international students in your university to\n1) introduce the food festival, and\n2) invite them to participate.\nWrite your answer in about 100 words on the ANSWER SHEET.\nDo not sign your own name at the end of the letter. Use "Zhang Wei" instead. Do not write the address. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【活动介绍/邀请(25)】（⚠️改落款 Zhang Wei！）',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear International Students, ... Yours, Zhang Wei（⚠️不是 Li Ming！）' },
      { label: '② 首段抄题', value: 'introducing a campus food festival and inviting you to participate' },
      { label: '③ 二段积木', value: '活动时间地点 + is characterized by 传统小吃 + 三连排比' },
    ],
    templateModelEssay: {
      salutation: 'Dear International Students,',
      paragraphs: [
        '**I hope everything is going well with you.** **I am writing for the purpose of** introducing a campus food festival **and** inviting you to participate in it.',
        '**To begin with,** this food festival **is scheduled to take place at** 14:00 next Saturday **in the Center of Students\' Activities and last for** approximately three hours. **In addition, it is characterized by** a variety of engaging parts, **including** tasting traditional Chinese snacks and learning cooking skills. **Moreover, participating in it can bring you great opportunities to** experience Chinese food culture, **arouse your passion for** campus life, **and help you** make new friends.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Zhang Wei',
    },
    safeVocab: [
      { en: 'campus food festival', zh: '校园美食节（抄题！）' },
      { en: 'traditional Chinese snacks', zh: '中国传统小吃' },
      { en: 'Chinese food culture', zh: '中国饮食文化' },
    ],
    antiPitfallTip:
      '防踩雷：2022 真题指定署名为 "Zhang Wei"（不是 Li Ming！），考场一定要扫一眼 Directions 末尾的指定署名！',
  },
  {
    id: 'real-2021-e2-small',
    year: 2021,
    examLabel: '2021 英语二 · 小作文',
    category: 'small',
    title: '邮件邀请：邀留学生 Jack 参加线上会议',
    subtype: '邀请邮件（邀请+告知细节）',
    directions:
      'Suppose you are organizing an online meeting. Write an email to Jack, an international student, to\n1) invite him to participate, and\n2) tell him the details.\nYou should write neatly on the ANSWER SHEET. Do not use your own name. Use "Li Ming" instead. Do not write your address. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【活动介绍/邀请(25)】（地点改线上平台！）',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear Jack, ... Yours, Li Ming' },
      { label: '② 首段抄题', value: 'inviting you to participate in an online meeting and sharing the details' },
      { label: '③ 二段积木', value: 'is scheduled to take place online + is characterized by + 三连排比' },
    ],
    templateModelEssay: {
      salutation: 'Dear Jack,',
      paragraphs: [
        '**I hope everything is going well with you.** **I am writing for the purpose of** inviting you to participate in an online meeting **and** telling you the relevant details.',
        '**To begin with,** this online meeting on cross-cultural learning **is scheduled to take place at** 19:00 next Friday **via our campus video platform and last for** approximately two hours. **In addition, it is characterized by** a variety of engaging parts, **including** keynote speeches and open discussions. **Moreover, participating in it can bring you great opportunities to** share your insights, **arouse your passion for** cultural exchange, **and help you** make new friends.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'via our campus video platform', zh: '通过校园视频平台（线上活动别写实体教室！）' },
      { en: 'keynote speeches and open discussions', zh: '主题发言与自由讨论' },
      { en: 'cultural exchange', zh: '文化交流' },
    ],
    antiPitfallTip:
      '防踩雷：题干是 online meeting（线上会议），千万别顺手默写 "in the Center of Students\' Activities"，把地点换成 via our campus video platform（或 online）！',
  },
  {
    id: 'real-2020-e2-small',
    year: 2020,
    examLabel: '2020 英语二 · 小作文',
    category: 'small',
    title: '邮件说明：向留学生介绍历史古迹并给游览建议',
    subtype: '介绍+建议邮件',
    directions:
      'Suppose you are planning a tour of a historical site for a group of international students. Write an email to\n1) say something about the site, and\n2) give some tips for the tour.\nYou should write about 100 words on the ANSWER SHEET. Do not use your own name at the end of the email. Use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【书信】 + 二段【活动特征】+【计划建议】拼接',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear International Students, ... Yours, Li Ming' },
      { label: '② 首段抄题', value: 'introducing our tour of a historical site and giving some tips' },
      { label: '③ 二段积木', value: 'is characterized by 古迹特色 + it is advisable for you to 游览建议 + 三连排比' },
    ],
    templateModelEssay: {
      salutation: 'Dear International Students,',
      paragraphs: [
        '**I hope everything is going well with you.** **I am writing for the purpose of** introducing our planned tour of the Great Wall **and** giving you some practical tips.',
        '**To begin with,** this famous historical site **is characterized by** a long history and breathtaking scenery, **including** ancient watchtowers and winding stone walls. **In addition, it is advisable for** you **to** wear comfortable shoes, bring enough water, **and** follow the tour guide closely for safety. **Moreover, joining this tour can bring you great opportunities to** experience Chinese history, **arouse your passion for** traditional culture, **and help you** gain a memorable experience.',
        '**I am looking forward to** hearing from you soon. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'the Great Wall / historical site', zh: '长城 / 历史古迹（选最好拼写的名胜！）' },
      { en: 'wear comfortable shoes', zh: '穿舒适的鞋子（最万能旅游小贴士）' },
      { en: 'follow the tour guide closely', zh: '紧跟导游' },
    ],
    antiPitfallTip:
      '防踩雷：选古迹时别挑难拼的兵马俑，直接写 the Great Wall 或 the Palace Museum，贴士写“穿舒服鞋+带水+跟导游”，零拼写失误！',
  },
  {
    id: 'real-2019-e2-small',
    year: 2019,
    examLabel: '2019 英语二 · 小作文',
    category: 'small',
    title: '邮件回复：向史密斯教授建议城市交通辩论赛主题与安排',
    subtype: '方案建议邮件（⚠️落款 Zhang Wei）',
    directions:
      'Suppose Professor Smith asks you to plan a debate on the theme of city traffic. Write him an email to\n1) suggest a topic with your reasons, and\n2) give your arrangements.\nYou should write about 100 words neatly on the ANSWER SHEET. Do not use your own name at the end of the email. Use "Zhang Wei" instead. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【正式书信（Yours sincerely）】 + 二段【建议+时间地点】',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear Professor Smith, ... Yours sincerely, Zhang Wei（⚠️）' },
      { label: '② 首段抄题', value: 'suggesting a topic for the debate on city traffic and sharing my arrangements' },
      { label: '③ 二段积木', value: 'advisable 建议辩题 + is scheduled to 时间地点 + 三连排比' },
    ],
    templateModelEssay: {
      salutation: 'Dear Professor Smith,',
      paragraphs: [
        '**I hope everything is going well with you.** **I am writing for the purpose of** suggesting a topic for our debate on city traffic **and** presenting my arrangements.',
        '**To begin with, it is advisable for** us **to** choose "Should private cars be restricted in downtown areas?" since traffic jams closely affect everyone\'s daily life. **In addition,** the debate **is scheduled to take place at** 15:00 next Friday **in the Center of Students\' Activities and last for** approximately two hours. **Moreover, holding it can bring students great opportunities to** sharpen their thinking, **arouse their passion for** green transportation, **and help them** voice practical solutions.',
        '**I am looking forward to** your favorable reply. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours sincerely,',
      signature: 'Zhang Wei',
    },
    safeVocab: [
      { en: 'green transportation', zh: '绿色出行 / 公共交通' },
      { en: 'traffic jams', zh: '交通拥堵' },
      { en: 'Yours sincerely,', zh: '写给教授的正式礼貌落款' },
    ],
    antiPitfallTip:
      '防踩雷：收件人是教授（落款用 Yours sincerely,），且本题指定署名为 "Zhang Wei"（不是 Li Ming！）。',
  },
  {
    id: 'real-2018-e2-small',
    year: 2018,
    examLabel: '2018 英语二 · 小作文',
    category: 'small',
    title: '道歉邮件：取消行程无法拜访史密斯教授并约下次',
    subtype: '道歉信（冷门信件 1 句替换示范）',
    directions:
      'Suppose you have to cancel your travel plan and will not be able to visit Professor Smith. Write him an email to\n1) apologize and explain the situation, and\n2) suggest a future meeting.\nYou should write about 100 words neatly on the ANSWER SHEET. Do not use your own name at the end of the email. Use "Li Ming" instead. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【正式书信】 + 底部【道歉信 1 句替换条】',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear Professor Smith, ... Yours sincerely, Li Ming' },
      { label: '② 首段改 sorry', value: 'I am deeply sorry to tell you that I have to cancel my travel plan' },
      { label: '③ 二段积木', value: '道歉解释（准备重要考试） + To make up for this 建议下次见面时间' },
    ],
    templateModelEssay: {
      salutation: 'Dear Professor Smith,',
      paragraphs: [
        '**I am deeply sorry to** tell you that I have to cancel my travel plan and will not be able to visit you as scheduled. **I am writing for the purpose of** expressing my sincere apology **and** suggesting a future meeting.',
        '**To begin with,** I have been exceedingly busy preparing for an important postgraduate examination, **so I am afraid I cannot make it** this time. **To make up for this, it is advisable for** us **to** reschedule our meeting for next month, when my exams will be over. **In addition,** I truly value this chance, as talking with you **can bring me great opportunities to** broaden my horizons **and help me** improve my academic research.',
        '**I am looking forward to** your favorable reply. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours sincerely,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'express my sincere apology', zh: '表达我诚挚的歉意' },
      { en: 'reschedule our meeting', zh: '重新安排我们的会面' },
      { en: 'to make up for this', zh: '为了弥补此事' },
    ],
    antiPitfallTip:
      '防踩雷：道歉信绝对不能以 "I hope everything is going well / It is so great to" 开心开场，首句务必换成 I am deeply sorry to...！',
  },
  {
    id: 'real-2017-e2-small',
    year: 2017,
    examLabel: '2017 英语二 · 小作文',
    category: 'small',
    title: '回复邮件：接受威廉姆斯教授邀请做中国文化讲座',
    subtype: '回复接受邀请（接受+介绍要点）',
    directions:
      'Suppose you are invited by Professor Williams to give a presentation about Chinese culture to a group of international students. Write a reply to\n1) accept the invitation, and\n2) introduce the key points of your presentation.\nYou should write about 100 words on the ANSWER SHEET. Do not use your own name. Use "Li Ming" instead. Do not write your address. (10 points)',
    promptMaterial: { type: 'none' },
    templateRecipe: '小作文模板 → 外壳【正式书信】 + 二段【活动特征+三连排比】',
    slotMap: [
      { label: '① 称呼落款', value: 'Dear Professor Williams, ... Yours sincerely, Li Ming' },
      { label: '② 首段抄题', value: 'accepting your kind invitation and introducing the key points of my presentation' },
      { label: '③ 二段积木', value: 'is characterized by 三大文化要点 + 三连排比意义' },
    ],
    templateModelEssay: {
      salutation: 'Dear Professor Williams,',
      paragraphs: [
        '**It is so great to** receive your kind invitation to give a presentation about Chinese culture. **I am writing for the purpose of** gladly accepting your invitation **and** introducing the key points of my presentation.',
        '**To begin with,** my presentation **is characterized by** three engaging parts, **including** traditional Chinese festivals, classic literature, and daily food culture. **In addition,** I plan to use vivid pictures and short videos so that the international students can follow easily. **Moreover, attending it can bring them great opportunities to** understand Chinese traditions, **arouse their passion for** cultural exchange, **and help them** enjoy campus life in China.',
        '**I am looking forward to** your favorable reply. **Please let me know if you have any suggestions or questions.**',
      ],
      closing: 'Yours sincerely,',
      signature: 'Li Ming',
    },
    safeVocab: [
      { en: 'gladly accept your invitation', zh: '欣然接受您的邀请' },
      { en: 'traditional Chinese festivals', zh: '中国传统节日' },
      { en: 'daily food culture', zh: '日常饮食文化' },
    ],
    antiPitfallTip:
      '防踩雷：本题是回复接受邀请（不是主动发信），首段用 It is so great to receive your kind invitation，落款给教授用 Yours sincerely,！',
  },
];
