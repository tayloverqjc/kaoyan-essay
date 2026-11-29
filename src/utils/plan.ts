export interface SprintDayPlan {
  day: number;
  round: 1 | 2 | 3;
  roundName: string;
  title: string;
  focus: string;
  recommendedMode: 'study' | 'skeleton' | 'cloze' | 'first-letter' | 'recall';
  essayIds: string[];
  reviewEssayIds: string[];
  extraTasks: string[];
  estimatedMinutes: number;
}

/**
 * 20天三轮抗遗忘冲刺计划
 * 第1轮（Day 1-7）：忠实承接石雷鹏原书《7天快速提分计划》节奏，每天60分钟破冰精背
 * 第2轮（Day 8-14）：艾宾浩斯间隔滚动 + 功能句挖空与首字母阶梯回忆
 * 第3轮（Day 15-20）：中译英全盲默写 + 新大纲高危题型迁移 + 考前48小时30功能句保底定稿
 */
export const SPRINT_20_DAYS: SprintDayPlan[] = [
  // Round 1: Book's original 7-day rapid sprint
  {
    day: 1,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '小作文 01–03：通知与建议基础框架',
    focus: '先看透“寒暄 + 目的 + 建议 + 期待回复”通用骨架，消除动笔恐惧。',
    recommendedMode: 'skeleton',
    essayIds: ['small-01', 'small-02', 'small-03'],
    reviewEssayIds: [],
    extraTasks: ['按三步法完成每篇“词汇预习 → 熟读骨架 → 功能句默写”'],
    estimatedMinutes: 60,
  },
  {
    day: 2,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '小作文 04–06：感谢、邀请与道歉高频组合',
    focus: '对比 04 感谢邀请与 06 道歉建议，你会发现 60% 的功能句完全复用。',
    recommendedMode: 'skeleton',
    essayIds: ['small-04', 'small-05', 'small-06'],
    reviewEssayIds: ['small-01', 'small-02'],
    extraTasks: ['用“功能挖空”5分钟速过 Day 1 的功能句骨架'],
    estimatedMinutes: 65,
  },
  {
    day: 3,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '小作文 07–10：申请、鼓励与新大纲会议纪要',
    focus: '重点拿下 10 篇《会议纪要（新大纲）》的固定格式与高频动词，避免考场懵圈。',
    recommendedMode: 'study',
    essayIds: ['small-07', 'small-08', 'small-09', 'small-10'],
    reviewEssayIds: ['small-04', 'small-06'],
    extraTasks: ['背熟会议纪要的 Date / Place / Attendees / Summary 规范排版'],
    estimatedMinutes: 75,
  },
  {
    day: 4,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '大作文 01–03：动态变化与静态占比图表',
    focus: '吃透石雷鹏三段式“首段数据描述 + 中间段双原因 + 尾段双建议”黄金骨架。',
    recommendedMode: 'skeleton',
    essayIds: ['big-01', 'big-02', 'big-03'],
    reviewEssayIds: ['small-10'],
    extraTasks: ['背熟动态上升/波动与静态占比最高/其次的核心动词'],
    estimatedMinutes: 75,
  },
  {
    day: 5,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '大作文 04–06：AI、老龄化与求职热点图表',
    focus: '注意这三篇是 2027 考场超高频热点，把“相关表达积累”与主体段原因打通。',
    recommendedMode: 'skeleton',
    essayIds: ['big-04', 'big-05', 'big-06'],
    reviewEssayIds: ['big-01', 'big-02'],
    extraTasks: ['复盘 Day 4 的大作文开头与引出原因万能句'],
    estimatedMinutes: 75,
  },
  {
    day: 6,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '大作文 07–10：图画+图表、纯图画与新大纲材料',
    focus: '攻克英语二最新命题风向：图画+图表双材料与新大纲文字材料作文。',
    recommendedMode: 'study',
    essayIds: ['big-07', 'big-08', 'big-09', 'big-10'],
    reviewEssayIds: ['big-04', 'big-05'],
    extraTasks: ['对比图画描述句型与材料观点引述句型的复用规律'],
    estimatedMinutes: 85,
  },
  {
    day: 7,
    round: 1,
    roundName: '第 1 轮 · 破冰精背',
    title: '全书首轮收官：30功能句 + 高频词伙 + 2027样题',
    focus: '把前 6 天零散背过的加粗句子收束为 30 个万能模块，并吃透附录大纲样题。',
    recommendedMode: 'cloze',
    essayIds: ['appendix-01'],
    reviewEssayIds: ['big-07', 'big-10'],
    extraTasks: [
      '通刷“30功能句”模块，标出还不熟的句子加入错句本',
      '过一遍“高频词伙”数据变化与通用衔接词',
    ],
    estimatedMinutes: 70,
  },

  // Round 2: Active Recall & Cloze Ladder + Spaced Repetition
  {
    day: 8,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '小作文 01–04 骨架挖空与首字母脱稿',
    focus: '脱离纯朗读错觉，切换“功能挖空 → 首字母梯”强迫大脑主动提取。',
    recommendedMode: 'cloze',
    essayIds: ['small-01', 'small-02', 'small-03', 'small-04'],
    reviewEssayIds: ['appendix-01'],
    extraTasks: ['每篇至少把加粗功能句脱稿复述一遍'],
    estimatedMinutes: 55,
  },
  {
    day: 9,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '小作文 05–08 骨架挖空与首字母脱稿',
    focus: '训练“看快速构思 + 中文大意”直接口头造出英文句子的反射速度。',
    recommendedMode: 'cloze',
    essayIds: ['small-05', 'small-06', 'small-07', 'small-08'],
    reviewEssayIds: ['small-01', 'small-03'],
    extraTasks: ['开启“意群断句”与“单句点击遮盖”，把不顺口的句子反复脱稿过 3 遍'],
    estimatedMinutes: 55,
  },
  {
    day: 10,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '小作文 09–10 + 小作文必背功能句闭环',
    focus: '彻底锁死小作文全题型（书信 + 通知 + 会议纪要），形成稳定保底 8 分能力。',
    recommendedMode: 'first-letter',
    essayIds: ['small-09', 'small-10'],
    reviewEssayIds: ['small-06', 'small-07'],
    extraTasks: ['在“30功能句”页完成小作文全部功能句的遮盖自测'],
    estimatedMinutes: 55,
  },
  {
    day: 11,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '大作文 01–03 首字母阶梯复述',
    focus: '重点抓牢图表首段三句法：总述图表 → 极值/趋势变化 → 对比补充。',
    recommendedMode: 'first-letter',
    essayIds: ['big-01', 'big-02', 'big-03'],
    reviewEssayIds: ['small-10'],
    extraTasks: ['把数据变化高频词伙刷到 100% 熟练'],
    estimatedMinutes: 65,
  },
  {
    day: 12,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '大作文 04–06 首字母阶梯复述',
    focus: '训练“经济繁荣 + 科技进步 + 观念升级”三套万金油原因段落的流畅输出。',
    recommendedMode: 'first-letter',
    essayIds: ['big-04', 'big-05', 'big-06'],
    reviewEssayIds: ['big-01', 'big-03'],
    extraTasks: ['用“中译反推”手打默写 04 或 06 的中间段'],
    estimatedMinutes: 65,
  },
  {
    day: 13,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '大作文 07–08 图画+图表复合题型强化',
    focus: '确保“先描图、再述表、后联主旨”三段衔接顺滑，不漏题干任何指令。',
    recommendedMode: 'first-letter',
    essayIds: ['big-07', 'big-08'],
    reviewEssayIds: ['big-04', 'big-06'],
    extraTasks: ['对着原题插图和图表口头盲述首段'],
    estimatedMinutes: 60,
  },
  {
    day: 14,
    round: 2,
    roundName: '第 2 轮 · 挖空反推',
    title: '大作文 09–10 + 附录样题深度复盘',
    focus: '把图画作文与两篇新大纲材料作文揉碎，建立通用“引述观点 → 阐明立场”框架。',
    recommendedMode: 'first-letter',
    essayIds: ['big-09', 'big-10', 'appendix-01'],
    reviewEssayIds: ['big-07', 'big-08'],
    extraTasks: ['在“30功能句”页完成大作文全部功能句遮盖自测'],
    estimatedMinutes: 65,
  },

  // Round 3: Blind Dictation, Spelling Zero-Tolerance & Exam Simulation
  {
    day: 15,
    round: 3,
    roundName: '第 3 轮 · 闭卷实战',
    title: '小作文全盲中译英默写（上：01–05）',
    focus: '用“中译反推”打字默写并逐词纠错，把隐形拼写错误全部暴露在考前！',
    recommendedMode: 'recall',
    essayIds: ['small-01', 'small-02', 'small-03', 'small-04', 'small-05'],
    reviewEssayIds: [],
    extraTasks: ['把所有拼错超过 2 次的功能句一键收入错句本'],
    estimatedMinutes: 60,
  },
  {
    day: 16,
    round: 3,
    roundName: '第 3 轮 · 闭卷实战',
    title: '小作文全盲中译英默写（下：06–10）',
    focus: '限时 15 分钟在“考场默写”页盲写一篇小作文，检验真实输出速度。',
    recommendedMode: 'recall',
    essayIds: ['small-06', 'small-07', 'small-08', 'small-09', 'small-10'],
    reviewEssayIds: ['small-01'],
    extraTasks: ['完成 1 次 15 分钟小作文限时仿真默写（建议抽 10 会议纪要）'],
    estimatedMinutes: 60,
  },
  {
    day: 17,
    round: 3,
    roundName: '第 3 轮 · 闭卷实战',
    title: '大作文图表类核心骨架全盲默写（01–06）',
    focus: '不要求逐字背完所有话题词，但要求功能句骨架准确率 ≥ 90% 且零语法低级错。',
    recommendedMode: 'recall',
    essayIds: ['big-01', 'big-02', 'big-03', 'big-04', 'big-05', 'big-06'],
    reviewEssayIds: [],
    extraTasks: ['完成 1 次 25 分钟大作文限时仿真默写'],
    estimatedMinutes: 75,
  },
  {
    day: 18,
    round: 3,
    roundName: '第 3 轮 · 闭卷实战',
    title: '新大纲高危题型专场：会议纪要 + 图画图表 + 材料',
    focus: '集中演练最容易让普通考生手足无措的 4 种新题型，形成降维心理优势。',
    recommendedMode: 'recall',
    essayIds: ['small-10', 'big-07', 'big-08', 'big-10', 'appendix-01'],
    reviewEssayIds: ['big-09'],
    extraTasks: ['在“30功能句”拼装器里为图表/图画/材料各定稿一套专属保底模板'],
    estimatedMinutes: 70,
  },
  {
    day: 19,
    round: 3,
    roundName: '第 3 轮 · 闭卷实战',
    title: '错句急救本清零 + 高频替换词冲刺',
    focus: '集中消灭个人薄弱句与易拼错高频词（如 approximately / noteworthy / characterized）。',
    recommendedMode: 'recall',
    essayIds: ['small-06', 'big-04', 'big-05'],
    reviewEssayIds: ['big-07', 'big-10'],
    extraTasks: ['把错句急救本全部默写通关', '速刷第四章全部 7 大类高频表达'],
    estimatedMinutes: 55,
  },
  {
    day: 20,
    round: 3,
    roundName: '第 3 轮 · 闭卷实战',
    title: '考前总盘点：30功能句定心丸 + 稳态热身',
    focus: '不再贪多求全！用 45 分钟速扫 30 个万能功能句与通用衔接词，保持手感平稳进考场。',
    recommendedMode: 'skeleton',
    essayIds: ['small-01', 'small-10', 'big-01', 'big-07', 'appendix-01'],
    reviewEssayIds: [],
    extraTasks: [
      '通读个人定稿的小作文 + 大作文拼装骨架',
      '记住考场铁律：审清题干要点 → 套稳功能句 → 字迹工整不涂改',
    ],
    estimatedMinutes: 45,
  },
];

export function getDaysUntilExam(examDateStr: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = examDateStr.split('-').map(Number);
  if (!y || !m || !d) return 20;
  const target = new Date(y, m - 1, d);
  const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

export function getNextReviewDate(level: 'hard' | 'fuzzy' | 'mastered'): string {
  const now = new Date();
  const addDays = level === 'hard' ? 1 : level === 'fuzzy' ? 2 : 5;
  now.setDate(now.getDate() + addDays);
  return now.toISOString().slice(0, 10);
}
