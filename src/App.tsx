import React from 'react';
import {
  BookOpen,
  Calendar,
  Cloud,
  FilePenLine,
  Layers,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { COURSE_DATASET } from './data/courseData';
import { UNIVERSAL_TEMPLATES } from './data/universalTemplates';
import { CourseDataset, MasteryLevel, MemoryMode, NavTab, SyncConfig, SyncRuntimeStatus, UserState } from './types';
import { getDaysUntilExam } from './utils/plan';
import {
  loadUserState,
  mergeUserStates,
  nextStamp,
  normalizeUserState,
  recordDictationScore,
  removeWeakSentenceById,
  saveUserState,
  toggleEssayStep,
  toggleWeakSentence,
  updateEssayMastery,
} from './utils/storage';
import {
  connectGistAccount,
  consumePairingHash,
  formatSyncTime,
  getDefaultSyncConfig,
  loadSyncConfig,
  pullAndMergeGist,
  saveSyncConfig,
} from './utils/cloudSync';
import { SprintView } from './components/SprintView';
import { EssayStudio } from './components/EssayStudio';
import { FunctionalBankView } from './components/FunctionalBankView';
import { VocabBankView } from './components/VocabBankView';
import { ExamSimView } from './components/ExamSimView';
import { SyncModal, SyncModalTab } from './components/SyncModal';

const FULL_DATASET: CourseDataset = {
  ...COURSE_DATASET,
  essays: [...UNIVERSAL_TEMPLATES, ...COURSE_DATASET.essays],
};

const NAV_ITEMS: { id: NavTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'sprint', label: '今日冲刺', shortLabel: '冲刺', icon: <Calendar size={18} /> },
  { id: 'essays', label: '模板 & 20篇', shortLabel: '模板', icon: <BookOpen size={18} /> },
  { id: 'functions', label: '30功能句', shortLabel: '功能句', icon: <Layers size={18} /> },
  { id: 'vocab', label: '高频词伙', shortLabel: '词伙', icon: <Sparkles size={18} /> },
  { id: 'exam', label: '真题默写', shortLabel: '实战', icon: <FilePenLine size={18} /> },
];

export default function App() {
  const [state, setState] = React.useState<UserState>(() => loadUserState());
  const [activeTab, setActiveTab] = React.useState<NavTab>('sprint');
  const [selectedEssayId, setSelectedEssayId] = React.useState<string>(
    UNIVERSAL_TEMPLATES[0]?.id || COURSE_DATASET.essays[0]?.id || 'small-01'
  );
  const [memoryMode, setMemoryMode] = React.useState<MemoryMode>('study');

  // Cloud Sync state & refs
  const [syncConfig, setSyncConfig] = React.useState<SyncConfig>(() => loadSyncConfig());
  const [syncStatus, setSyncStatus] = React.useState<SyncRuntimeStatus>(() => {
    const cfg = loadSyncConfig();
    if (!cfg.enabled) return 'idle';
    return cfg.dirty ? 'dirty' : 'synced';
  });
  const [syncError, setSyncError] = React.useState('');
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalInitialTab, setModalInitialTab] = React.useState<SyncModalTab>('cloud');
  const [importError, setImportError] = React.useState('');
  const [toastMsg, setToastMsg] = React.useState('');

  const stateRef = React.useRef<UserState>(state);
  const syncConfigRef = React.useRef<SyncConfig>(syncConfig);
  const inFlightRef = React.useRef(false);
  const queuedRef = React.useRef(false);
  const debounceRef = React.useRef<number | null>(null);
  const lastPullRef = React.useRef<number>(0);
  const toastTimerRef = React.useRef<number | null>(null);

  const showToast = React.useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 3200);
  }, []);

  React.useEffect(() => {
    stateRef.current = state;
    saveUserState(state);
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state]);

  React.useEffect(() => {
    syncConfigRef.current = syncConfig;
    saveSyncConfig(syncConfig);
  }, [syncConfig]);

  const runCloudSync = React.useCallback(
    async (opts?: { silent?: boolean; keepalive?: boolean }) => {
      const cfg = syncConfigRef.current;
      if (!cfg.enabled || !cfg.token || !cfg.gistId) return;

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncStatus('error');
        const msg = '当前离线，进度已存本地，联网后将自动合并同步';
        setSyncError(msg);
        if (!opts?.silent) showToast(msg);
        return;
      }

      if (inFlightRef.current) {
        queuedRef.current = true;
        return;
      }

      inFlightRef.current = true;
      setSyncStatus('syncing');
      setSyncError('');

      try {
        const res = await pullAndMergeGist(cfg, stateRef.current, {
          keepalive: opts?.keepalive,
        });
        syncConfigRef.current = res.config;
        setSyncConfig(res.config);
        lastPullRef.current = Date.now();

        if (res.localChanged) {
          stateRef.current = res.mergedState;
          setState(res.mergedState);
        }

        setSyncStatus('synced');
        if (!opts?.silent) {
          showToast(res.localChanged ? '同步完成 · 已自动合并两端最新进度' : '云端已是最新进度');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : '同步失败';
        setSyncStatus('error');
        setSyncError(msg);
        if (!opts?.silent) showToast(msg);
      } finally {
        inFlightRef.current = false;
        if (queuedRef.current) {
          queuedRef.current = false;
          if (debounceRef.current) window.clearTimeout(debounceRef.current);
          debounceRef.current = window.setTimeout(() => {
            runCloudSync({ silent: true });
          }, 500);
        }
      }
    },
    [showToast]
  );

  const scheduleAutoSync = React.useCallback(
    (delayMs = 1800) => {
      const cfg = syncConfigRef.current;
      if (!cfg.enabled || !cfg.token || !cfg.gistId) return;
      if (!cfg.dirty) {
        const dirtyCfg = { ...cfg, dirty: true };
        syncConfigRef.current = dirtyCfg;
        setSyncConfig(dirtyCfg);
      }
      if (!inFlightRef.current) setSyncStatus('dirty');
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
      debounceRef.current = window.setTimeout(() => {
        debounceRef.current = null;
        runCloudSync({ silent: true });
      }, delayMs);
    },
    [runCloudSync]
  );

  /** Wrapper for mutations that modify syncable learning progress */
  const mutateProgress = React.useCallback(
    (updater: (prev: UserState) => UserState) => {
      setState((prev) => {
        const next = updater(prev);
        stateRef.current = next;
        return next;
      });
      scheduleAutoSync(1800);
    },
    [scheduleAutoSync]
  );

  // Startup: handle QR pairing hash OR initial silent pull
  React.useEffect(() => {
    const paired = consumePairingHash();
    if (paired) {
      setSyncStatus('syncing');
      connectGistAccount(paired.token, paired.gistId, stateRef.current)
        .then(({ config, mergedState, localChanged }) => {
          syncConfigRef.current = config;
          setSyncConfig(config);
          if (localChanged) {
            stateRef.current = mergedState;
            setState(mergedState);
          }
          setSyncStatus('synced');
          setSyncError('');
          lastPullRef.current = Date.now();
          showToast('扫码绑定成功 · 已自动合并云端最新进度');
        })
        .catch((err) => {
          const msg = err instanceof Error ? err.message : '扫码绑定失败';
          setSyncStatus('error');
          setSyncError(msg);
          showToast(msg);
        });
      return;
    }

    if (syncConfigRef.current.enabled) {
      runCloudSync({ silent: true });
    }
  }, [runCloudSync, showToast]);

  // Auto-pull on returning to tab / regaining network; flush dirty state on hide
  React.useEffect(() => {
    const onVisChange = () => {
      const cfg = syncConfigRef.current;
      if (!cfg.enabled) return;
      if (document.visibilityState === 'visible') {
        if (cfg.dirty || Date.now() - lastPullRef.current > 15_000) {
          runCloudSync({ silent: true });
        }
      } else if (cfg.dirty) {
        if (debounceRef.current) {
          window.clearTimeout(debounceRef.current);
          debounceRef.current = null;
        }
        runCloudSync({ silent: true, keepalive: true });
      }
    };

    const onOnline = () => {
      if (syncConfigRef.current.enabled) {
        runCloudSync({ silent: true });
      }
    };

    document.addEventListener('visibilitychange', onVisChange);
    window.addEventListener('online', onOnline);
    return () => {
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('online', onOnline);
    };
  }, [runCloudSync]);

  const handleConnectGist = async (token: string, gistId: string) => {
    setSyncStatus('syncing');
    setSyncError('');
    try {
      const { config, mergedState, localChanged } = await connectGistAccount(
        token,
        gistId,
        stateRef.current
      );
      syncConfigRef.current = config;
      setSyncConfig(config);
      if (localChanged) {
        stateRef.current = mergedState;
        setState(mergedState);
      }
      setSyncStatus('synced');
      lastPullRef.current = Date.now();
      showToast(localChanged ? '云同步已开启 · 已自动合并两端进度' : '云同步已开启 · 可切换扫码绑定手机');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '连接失败';
      setSyncStatus('error');
      setSyncError(msg);
      throw err;
    }
  };

  const handleDisconnectGist = () => {
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    const empty = getDefaultSyncConfig();
    syncConfigRef.current = empty;
    setSyncConfig(empty);
    setSyncStatus('idle');
    setSyncError('');
    showToast('已断开云同步（本地与云端进度均保留）');
  };

  const daysLeft = getDaysUntilExam(state.examDate);

  const handleOpenEssay = (essayId: string, mode?: MemoryMode) => {
    setSelectedEssayId(essayId);
    if (mode) setMemoryMode(mode);
    setActiveTab('essays');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDay = (day: number) => {
    mutateProgress((prev) => ({ ...prev, currentDay: day, updatedAt: nextStamp(prev) }));
  };

  const handleToggleDayDone = (day: number) => {
    mutateProgress((prev) => {
      const now = nextStamp(prev);
      const done = prev.completedDays.includes(day);
      const completedDays = done
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b);
      return {
        ...prev,
        completedDays,
        completedDaysMeta: {
          ...(prev.completedDaysMeta || {}),
          [day]: { done: !done, t: now },
        },
        updatedAt: now,
      };
    });
  };

  const handleRateMastery = (essayId: string, level: MasteryLevel) => {
    mutateProgress((prev) => updateEssayMastery(prev, essayId, level));
  };

  const handleToggleStep = (essayId: string, step: number) => {
    mutateProgress((prev) => toggleEssayStep(prev, essayId, step));
  };

  const handleRecordScore = (essayId: string, score: number) => {
    mutateProgress((prev) => recordDictationScore(prev, essayId, score));
  };

  const handleRateFunc = (key: string, level: MasteryLevel) => {
    mutateProgress((prev) => {
      const now = nextStamp(prev);
      return {
        ...prev,
        funcProgress: { ...prev.funcProgress, [key]: level },
        funcUpdatedAt: { ...(prev.funcUpdatedAt || {}), [key]: now },
        updatedAt: now,
      };
    });
  };

  const handleToggleVocab = (key: string) => {
    mutateProgress((prev) => {
      const now = nextStamp(prev);
      return {
        ...prev,
        vocabMastered: { ...prev.vocabMastered, [key]: !prev.vocabMastered[key] },
        vocabUpdatedAt: { ...(prev.vocabUpdatedAt || {}), [key]: now },
        updatedAt: now,
      };
    });
  };

  const handleToggleWeak = (id: string, sourceLabel: string, en: string, zh: string) => {
    mutateProgress((prev) => toggleWeakSentence(prev, { id, sourceLabel, en, zh }));
  };

  const handleToggleSpelledWord = (word: string) => {
    mutateProgress((prev) => {
      const now = nextStamp(prev);
      return {
        ...prev,
        spelledWords: { ...prev.spelledWords, [word]: !prev.spelledWords[word] },
        spelledUpdatedAt: { ...(prev.spelledUpdatedAt || {}), [word]: now },
        updatedAt: now,
      };
    });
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
        mutateProgress((prev) => {
          const imported = normalizeUserState(parsed);
          return mergeUserStates(prev, { ...imported, updatedAt: nextStamp(prev) });
        });
        setImportError('');
        setModalOpen(false);
        showToast('备份已成功导入并合并');
      } catch {
        setImportError('备份文件格式不正确，请确认是本网站导出的 JSON 文件。');
      }
    };
    reader.readAsText(file);
  };

  const openModal = (initialTab: SyncModalTab) => {
    setModalInitialTab(initialTab);
    setModalOpen(true);
  };

  const syncLabel =
    !syncConfig.enabled
      ? '云同步'
      : syncStatus === 'syncing'
      ? '同步中'
      : syncStatus === 'error'
      ? '同步异常'
      : syncStatus === 'dirty'
      ? '待同步'
      : '已同步';

  const syncTitle = syncConfig.enabled
    ? `GitHub 云同步（@${syncConfig.login || 'Gist'}）· 上次同步：${formatSyncTime(syncConfig.lastSyncAt)}`
    : '配置 GitHub 私密 Gist 实现手机电脑自动同步';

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
              className="sync-trigger"
              onClick={() => openModal('cloud')}
              title={syncTitle}
            >
              {syncConfig.enabled ? (
                <span className={`sync-dot ${syncStatus}`} aria-hidden="true" />
              ) : (
                <Cloud size={15} />
              )}
              <span className="sync-trigger-text">{syncLabel}</span>
            </button>

            <button
              type="button"
              className="countdown-trigger tabular-nums"
              onClick={() => openModal('local')}
              title="点击调整考研日期或离线备份"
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
            dataset={FULL_DATASET}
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
            dataset={FULL_DATASET}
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
            onToggleSpelledWord={handleToggleSpelledWord}
          />
        )}

        {activeTab === 'functions' && (
          <FunctionalBankView
            dataset={FULL_DATASET}
            state={state}
            onRateFunc={handleRateFunc}
            onToggleWeak={handleToggleWeak}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabBankView
            dataset={FULL_DATASET}
            state={state}
            onToggleVocab={handleToggleVocab}
          />
        )}

        {activeTab === 'exam' && (
          <ExamSimView
            dataset={FULL_DATASET}
            state={state}
            onRecordScore={handleRecordScore}
            onRemoveWeak={(id) => mutateProgress((prev) => removeWeakSentenceById(prev, id))}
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

      {/* Cloud Sync, QR Pairing & Local Backup Modal */}
      {modalOpen && (
        <SyncModal
          initialTab={modalInitialTab}
          examDate={state.examDate}
          syncConfig={syncConfig}
          syncStatus={syncStatus}
          syncError={syncError}
          onClose={() => setModalOpen(false)}
          onChangeExamDate={(date) =>
            mutateProgress((prev) => ({ ...prev, examDate: date, updatedAt: nextStamp(prev) }))
          }
          onConnect={handleConnectGist}
          onSyncNow={() => runCloudSync({ silent: false })}
          onDisconnect={handleDisconnectGist}
          onExportJson={handleExportProgress}
          onImportJson={handleImportProgress}
          importError={importError}
        />
      )}

      {/* Subtle Toast Feedback */}
      {toastMsg && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
