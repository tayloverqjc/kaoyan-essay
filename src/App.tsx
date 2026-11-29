import React from 'react';
import {
  BookOpen,
  Calendar,
  Download,
  FilePenLine,
  Layers,
  Moon,
  Sparkles,
  Sun,
  Upload,
} from 'lucide-react';
import { COURSE_DATASET } from './data/courseData';
import { MasteryLevel, MemoryMode, NavTab, UserState } from './types';
import { getDaysUntilExam } from './utils/plan';
import {
  loadUserState,
  recordDictationScore,
  saveUserState,
  toggleEssayStep,
  toggleWeakSentence,
  updateEssayMastery,
} from './utils/storage';
import { SprintView } from './components/SprintView';
import { EssayStudio } from './components/EssayStudio';
import { FunctionalBankView } from './components/FunctionalBankView';
import { VocabBankView } from './components/VocabBankView';
import { ExamSimView } from './components/ExamSimView';

const NAV_ITEMS: { id: NavTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'sprint', label: '今日冲刺', shortLabel: '冲刺', icon: <Calendar size={18} /> },
  { id: 'essays', label: '20篇精背', shortLabel: '20篇', icon: <BookOpen size={18} /> },
  { id: 'functions', label: '30功能句', shortLabel: '功能句', icon: <Layers size={18} /> },
  { id: 'vocab', label: '高频词伙', shortLabel: '词伙', icon: <Sparkles size={18} /> },
  { id: 'exam', label: '考场默写', shortLabel: '默写', icon: <FilePenLine size={18} /> },
];

export default function App() {
  const [state, setState] = React.useState<UserState>(() => loadUserState());
  const [activeTab, setActiveTab] = React.useState<NavTab>('sprint');
  const [selectedEssayId, setSelectedEssayId] = React.useState<string>(
    COURSE_DATASET.essays[0]?.id || 'small-01'
  );
  const [memoryMode, setMemoryMode] = React.useState<MemoryMode>('study');
  const [showSettings, setShowSettings] = React.useState(false);
  const [importError, setImportError] = React.useState('');

  React.useEffect(() => {
    saveUserState(state);
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state]);

  const daysLeft = getDaysUntilExam(state.examDate);

  const handleOpenEssay = (essayId: string, mode?: MemoryMode) => {
    setSelectedEssayId(essayId);
    if (mode) setMemoryMode(mode);
    setActiveTab('essays');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDay = (day: number) => {
    setState((prev) => ({ ...prev, currentDay: day }));
  };

  const handleToggleDayDone = (day: number) => {
    setState((prev) => {
      const done = prev.completedDays.includes(day);
      const completedDays = done
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b);
      return { ...prev, completedDays };
    });
  };

  const handleRateMastery = (essayId: string, level: MasteryLevel) => {
    setState((prev) => updateEssayMastery(prev, essayId, level));
  };

  const handleToggleStep = (essayId: string, step: number) => {
    setState((prev) => toggleEssayStep(prev, essayId, step));
  };

  const handleRecordScore = (essayId: string, score: number) => {
    setState((prev) => recordDictationScore(prev, essayId, score));
  };

  const handleRateFunc = (key: string, level: MasteryLevel) => {
    setState((prev) => ({
      ...prev,
      funcProgress: { ...prev.funcProgress, [key]: level },
    }));
  };

  const handleToggleVocab = (key: string) => {
    setState((prev) => ({
      ...prev,
      vocabMastered: { ...prev.vocabMastered, [key]: !prev.vocabMastered[key] },
    }));
  };

  const handleToggleWeak = (id: string, sourceLabel: string, en: string, zh: string) => {
    setState((prev) => toggleWeakSentence(prev, { id, sourceLabel, en, zh }));
  };

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kaoyan-essay-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportProgress = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<UserState>;
        if (!parsed || typeof parsed !== 'object') throw new Error('invalid');
        setState((prev) => ({
          ...prev,
          ...parsed,
        }));
        setImportError('');
        setShowSettings(false);
      } catch {
        setImportError('备份文件格式不正确，请确认是本网站导出的 JSON 文件。');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <button
            type="button"
            className="brand-mark"
            onClick={() => setActiveTab('sprint')}
          >
            <span className="brand-title">Sprint 20</span>
            <span className="brand-sub">石雷鹏英二作文冲刺室</span>
          </button>

          <nav className="nav-links" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0 });
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="countdown-trigger tabular-nums"
              onClick={() => setShowSettings(true)}
              title="点击调整考研日期或导出/同步进度"
            >
              距考 <span className="countdown-days">{daysLeft}</span> 天
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  theme: prev.theme === 'light' ? 'dark' : 'light',
                }))
              }
              title={state.theme === 'light' ? '切换深夜护眼模式' : '切换日间纸感模式'}
              aria-label="切换深浅主题"
            >
              {state.theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'sprint' && (
          <SprintView
            dataset={COURSE_DATASET}
            state={state}
            onSelectDay={handleSelectDay}
            onToggleDayDone={handleToggleDayDone}
            onOpenEssay={handleOpenEssay}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0 });
            }}
          />
        )}

        {activeTab === 'essays' && (
          <EssayStudio
            dataset={COURSE_DATASET}
            state={state}
            selectedEssayId={selectedEssayId}
            memoryMode={memoryMode}
            onSelectEssay={(id) => {
              setSelectedEssayId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onChangeMode={setMemoryMode}
            onRateMastery={handleRateMastery}
            onToggleStep={handleToggleStep}
            onRecordScore={handleRecordScore}
            onToggleWeak={handleToggleWeak}
            onToggleSpelledWord={(word) =>
              setState((prev) => ({
                ...prev,
                spelledWords: {
                  ...prev.spelledWords,
                  [word]: !prev.spelledWords[word],
                },
              }))
            }
          />
        )}

        {activeTab === 'functions' && (
          <FunctionalBankView
            dataset={COURSE_DATASET}
            state={state}
            onRateFunc={handleRateFunc}
            onToggleWeak={handleToggleWeak}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabBankView
            dataset={COURSE_DATASET}
            state={state}
            onToggleVocab={handleToggleVocab}
          />
        )}

        {activeTab === 'exam' && (
          <ExamSimView
            dataset={COURSE_DATASET}
            state={state}
            onRecordScore={handleRecordScore}
            onRemoveWeak={(id) =>
              setState((prev) => ({
                ...prev,
                weakSentences: prev.weakSentences.filter((w) => w.id !== id),
              }))
            }
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-nav-bar" aria-label="移动端主导航">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(item.id);
              window.scrollTo({ top: 0 });
            }}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
      </nav>

      {/* Countdown Date & Progress Sync Modal */}
      {showSettings && (
        <div
          className="modal-backdrop"
          onClick={() => setShowSettings(false)}
          role="dialog"
          aria-modal="true"
          aria-label="备考日期与进度备份"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <h2>考研倒计时与跨设备备份</h2>
            <p>
              你的背诵打卡、掌握程度和错句本均实时保存在本地浏览器中。导出 JSON 即可在手机与电脑之间迁移进度。
            </p>

            <label
              htmlFor="exam-date-input"
              style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 6 }}
            >
              考试日期
            </label>
            <input
              id="exam-date-input"
              type="date"
              className="modal-input"
              value={state.examDate}
              onChange={(e) =>
                setState((prev) => ({ ...prev, examDate: e.target.value }))
              }
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              <button type="button" className="btn-subtle" onClick={handleExportProgress}>
                <Download size={15} />
                导出学习进度
              </button>
              <label className="btn-subtle" style={{ cursor: 'pointer' }}>
                <Upload size={15} />
                导入备份文件
                <input
                  type="file"
                  accept="application/json"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImportProgress(file);
                  }}
                />
              </label>
            </div>

            {importError && (
              <p style={{ color: 'var(--err)', marginBottom: 12 }}>{importError}</p>
            )}

            <div className="modal-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setShowSettings(false)}
              >
                完成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
