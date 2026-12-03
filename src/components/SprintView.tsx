import React from 'react';
import { ArrowRight, CheckCircle2, Flame, ShieldAlert } from 'lucide-react';
import { CourseDataset, MemoryMode, NavTab, UserState } from '../types';
import { SPRINT_20_DAYS, getDaysUntilExam } from '../utils/plan';
import { BOOSTER_VOCAB_CATEGORIES } from '../data/boosterPack';

interface SprintViewProps {
  dataset: CourseDataset;
  state: UserState;
  onSelectDay: (day: number) => void;
  onToggleDayDone: (day: number) => void;
  onOpenEssay: (essayId: string, mode?: MemoryMode) => void;
  onNavigate: (tab: NavTab) => void;
}

const MASTERY_LABEL: Record<string, string> = {
  unseen: '未开始',
  hard: '陌生',
  fuzzy: '模糊',
  mastered: '已掌握',
};

const MODE_LABEL: Record<MemoryMode, string> = {
  study: '精读对照',
  skeleton: '骨架透视',
  cloze: '功能挖空',
  'first-letter': '首字母梯',
  recall: '中译反推',
};

export const SprintView: React.FC<SprintViewProps> = ({
  dataset,
  state,
  onSelectDay,
  onToggleDayDone,
  onOpenEssay,
  onNavigate,
}) => {
  const plan = SPRINT_20_DAYS.find((d) => d.day === state.currentDay) || SPRINT_20_DAYS[0];
  const daysLeft = getDaysUntilExam(state.examDate);

  const essayMap = React.useMemo(() => {
    const map = new Map(dataset.essays.map((e) => [e.id, e]));
    return map;
  }, [dataset.essays]);

  const todayEssays = plan.essayIds
    .map((id) => essayMap.get(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  // Combine scheduled Ebbinghaus reviews with any essay marked 'hard' or 'fuzzy'
  const dynamicReviewIds = React.useMemo(() => {
    const set = new Set<string>(plan.reviewEssayIds);
    const todayStr = new Date().toISOString().slice(0, 10);
    Object.entries(state.essayProgress).forEach(([id, rec]) => {
      if (plan.essayIds.includes(id)) return;
      if (rec.level === 'hard' || (rec.nextReview && rec.nextReview <= todayStr && rec.level !== 'mastered')) {
        set.add(id);
      }
    });
    return Array.from(set).slice(0, 5);
  }, [plan, state.essayProgress]);

  const reviewEssays = dynamicReviewIds
    .map((id) => essayMap.get(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const masteredEssayCount = dataset.essays.filter(
    (e) => state.essayProgress[e.id]?.level === 'mastered'
  ).length;
  const touchedEssayCount = dataset.essays.filter(
    (e) => state.essayProgress[e.id] && state.essayProgress[e.id].level !== 'unseen'
  ).length;

  const totalFuncCount =
    dataset.functionalBank.small.reduce((a, g) => a + g.sentences.length, 0) +
    dataset.functionalBank.big.reduce((a, g) => a + g.sentences.length, 0);
  const masteredFuncCount = Object.values(state.funcProgress).filter((v) => v === 'mastered').length;

  const totalVocabCount = [...dataset.vocabCategories, ...BOOSTER_VOCAB_CATEGORIES].reduce(
    (acc, c) => acc + c.subgroups.reduce((s, g) => s + g.items.length, 0),
    0
  );
  const masteredVocabCount = Object.values(state.vocabMastered).filter(Boolean).length;

  const overallPercent = Math.round(
    ((state.completedDays.length / 20) * 0.4 +
      (masteredEssayCount / Math.max(dataset.essays.length, 1)) * 0.4 +
      (masteredFuncCount / Math.max(totalFuncCount, 1)) * 0.2) *
      100
  );

  const isDayDone = state.completedDays.includes(plan.day);

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title tabular-nums">Day {plan.day} · {plan.title}</h1>
          <p className="page-subtitle">
            不要一次吞下 20 篇全文。先记住每篇加粗的万能功能句骨架，其余只是话题词替换。
          </p>
        </div>
        {todayEssays.length > 0 && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => onOpenEssay(todayEssays[0].id, plan.recommendedMode)}
          >
            开始今日第一篇（{MODE_LABEL[plan.recommendedMode]}）
            <ArrowRight size={16} />
          </button>
        )}
      </header>

      <div className="sprint-grid">
        <section className="sheet">
          <div className="day-strip-header">
            <h2 className="sheet-section-title" style={{ marginBottom: 0 }}>
              20 天三轮抗遗忘进度表
            </h2>
            <span className="mission-meta tabular-nums" style={{ margin: 0 }}>
              {plan.roundName} · 预计 {plan.estimatedMinutes} 分钟
            </span>
          </div>

          <div className="day-grid-20" role="tablist" aria-label="20天冲刺日程">
            {SPRINT_20_DAYS.map((item) => {
              const active = item.day === plan.day;
              const done = state.completedDays.includes(item.day);
              return (
                <button
                  key={item.day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`day-cell tabular-nums ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => onSelectDay(item.day)}
                  title={`Day ${item.day}：${item.title}`}
                >
                  D{item.day}
                </button>
              );
            })}
          </div>

          <div className="mission-block">
            <p className="mission-meta">
              今日建议模式：{MODE_LABEL[plan.recommendedMode]} · {plan.roundName}
            </p>
            <p className="mission-focus">{plan.focus}</p>

            <h3 className="sheet-section-title">今日主线范文（{todayEssays.length} 篇）</h3>
            <ul className="mission-list">
              {todayEssays.map((essay) => {
                const prog = state.essayProgress[essay.id];
                const level = prog?.level || 'unseen';
                const stepsDone = prog?.completedSteps?.length || 0;
                return (
                  <li key={essay.id} className="mission-row">
                    <div className="mission-row-info">
                      <p className="mission-row-title">
                        {essay.category === 'small'
                          ? `小作文 ${String(essay.number).padStart(2, '0')}`
                          : essay.category === 'big'
                          ? `大作文 ${String(essay.number).padStart(2, '0')}`
                          : '附录样题'}{' '}
                        · {essay.title}
                      </p>
                      <p className="mission-row-meta tabular-nums">
                        {essay.subtype} · {essay.essay.wordCount || 150} 词 · 三步法完成 {stepsDone}/3
                        {essay.isNewSyllabus ? ' · 2027 新大纲重点' : ''}
                      </p>
                    </div>
                    <div className="mission-row-actions">
                      <span className="status-dot-label">
                        <span className={`status-dot ${level}`} />
                        {MASTERY_LABEL[level]}
                      </span>
                      <button
                        type="button"
                        className="text-link-btn"
                        onClick={() => onOpenEssay(essay.id, plan.recommendedMode)}
                      >
                        进入背诵
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            {reviewEssays.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <h3 className="sheet-section-title">
                  抗遗忘滚动复习（{reviewEssays.length} 篇）
                </h3>
                <ul className="mission-list">
                  {reviewEssays.map((essay) => {
                    const level = state.essayProgress[essay.id]?.level || 'unseen';
                    return (
                      <li key={essay.id} className="mission-row">
                        <div className="mission-row-info">
                          <p className="mission-row-title">{essay.title}</p>
                          <p className="mission-row-meta">
                            建议用“功能挖空”或“首字母梯”快速提取骨架，3 分钟过一遍
                          </p>
                        </div>
                        <div className="mission-row-actions">
                          <span className="status-dot-label">
                            <span className={`status-dot ${level}`} />
                            {MASTERY_LABEL[level]}
                          </span>
                          <button
                            type="button"
                            className="text-link-btn"
                            onClick={() => onOpenEssay(essay.id, 'cloze')}
                          >
                            挖空复盘
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {plan.extraTasks.length > 0 && (
              <ul className="extra-task-list">
                {plan.extraTasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginTop: 18 }}>
              <button
                type="button"
                className={isDayDone ? 'btn-subtle' : 'btn-primary'}
                onClick={() => onToggleDayDone(plan.day)}
              >
                <CheckCircle2 size={16} />
                {isDayDone ? `已完成 Day ${plan.day} 打卡（点击撤销）` : `标记 Day ${plan.day} 全部完成`}
              </button>
              {plan.day < 20 && (
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => onSelectDay(plan.day + 1)}
                >
                  预览明天 Day {plan.day + 1}
                </button>
              )}
            </div>
          </div>
        </section>

        <aside className="sprint-aside">
          <section className="sheet">
            <h2 className="sheet-section-title">冲刺全局进度</h2>
            <p className="mission-meta tabular-nums">
              综合备考就绪度 {overallPercent}% · 距考还剩 {daysLeft} 天
            </p>
            <div className="progress-bar-track" aria-hidden="true">
              <div className="progress-bar-fill" style={{ width: `${Math.min(100, overallPercent)}%` }} />
            </div>

            <div className="stat-lines">
              <div className="stat-line">
                <span className="stat-line-label">20 天计划已打卡</span>
                <span className="stat-line-val tabular-nums">{state.completedDays.length} / 20 天</span>
              </div>
              <div className="stat-line">
                <span className="stat-line-label">全书范文掌握（含附录样题）</span>
                <span className="stat-line-val tabular-nums">
                  {masteredEssayCount} 熟 / {touchedEssayCount} 已学 / {dataset.essays.length} 篇
                </span>
              </div>
              <div className="stat-line">
                <span className="stat-line-label">第三章必背功能句</span>
                <span className="stat-line-val tabular-nums">
                  {masteredFuncCount} / {totalFuncCount} 句
                </span>
              </div>
              <div className="stat-line">
                <span className="stat-line-label">第四章高频写作词伙</span>
                <span className="stat-line-val tabular-nums">
                  {masteredVocabCount} / {totalVocabCount} 条
                </span>
              </div>
              <div className="stat-line">
                <span className="stat-line-label">错句急救本待消灭</span>
                <span className="stat-line-val tabular-nums">{state.weakSentences.length} 条</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => onNavigate('functions')}
              >
                <Flame size={15} />
                焦虑救命入口：直接背 30 组万能功能句并拼装模板
              </button>
              {state.weakSentences.length > 0 && (
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => onNavigate('exam')}
                >
                  <ShieldAlert size={15} />
                  打开错句急救本（{state.weakSentences.length} 条待默写）
                </button>
              )}
            </div>
          </section>

          <section className="sheet">
            <h2 className="sheet-section-title">原书“范文背诵三步法”</h2>
            <ol className="method-steps">
              <li className="method-step">
                <span className="method-step-num tabular-nums">1</span>
                <div>
                  <h3>审题并扫清生词</h3>
                  <p>先看题干、图表与“词汇预习”，不让生词打断整句语感。</p>
                </div>
              </li>
              <li className="method-step">
                <span className="method-step-num tabular-nums">2</span>
                <div>
                  <h3>骨架透视与阶梯回忆</h3>
                  <p>按“快速构思”切块，依次用骨架透视、功能挖空、首字母梯迫使大脑提取。</p>
                </div>
              </li>
              <li className="method-step">
                <span className="method-step-num tabular-nums">3</span>
                <div>
                  <h3>中译反推默写功能句</h3>
                  <p>只看中文手打默写，系统逐词纠错，考场绝不因低级拼写失分。</p>
                </div>
              </li>
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
};
