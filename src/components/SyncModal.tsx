import React from 'react';
import {
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  Link2Off,
  QrCode,
  RefreshCw,
  Upload,
  X,
} from 'lucide-react';
import { SyncConfig, SyncRuntimeStatus } from '../types';
import { buildPairingUrl, formatSyncTime } from '../utils/cloudSync';
import { qrToSvg } from '../utils/qr';

export type SyncModalTab = 'cloud' | 'qr' | 'local';

interface SyncModalProps {
  initialTab: SyncModalTab;
  examDate: string;
  syncConfig: SyncConfig;
  syncStatus: SyncRuntimeStatus;
  syncError: string;
  onClose: () => void;
  onChangeExamDate: (date: string) => void;
  onConnect: (token: string, gistId: string) => Promise<void>;
  onSyncNow: () => Promise<void>;
  onDisconnect: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  importError: string;
}

const GITHUB_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=Sprint20+Kaoyan+Essay+Sync';

export const SyncModal: React.FC<SyncModalProps> = ({
  initialTab,
  examDate,
  syncConfig,
  syncStatus,
  syncError,
  onClose,
  onChangeExamDate,
  onConnect,
  onSyncNow,
  onDisconnect,
  onExportJson,
  onImportJson,
  importError,
}) => {
  const [tab, setTab] = React.useState<SyncModalTab>(initialTab);
  const [tokenInput, setTokenInput] = React.useState('');
  const [gistIdInput, setGistIdInput] = React.useState('');
  const [connecting, setConnecting] = React.useState(false);
  const [localErr, setLocalErr] = React.useState('');
  const [copiedPair, setCopiedPair] = React.useState(false);

  const pairingUrl = React.useMemo(
    () => (syncConfig.enabled ? buildPairingUrl(syncConfig) : ''),
    [syncConfig]
  );

  const qrSvgMarkup = React.useMemo(() => {
    if (!pairingUrl) return '';
    try {
      return qrToSvg(pairingUrl, { margin: 3, dark: '#0F172A', light: '#FFFFFF' });
    } catch {
      return '';
    }
  }, [pairingUrl]);

  const handleSubmitConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalErr('');
    if (!tokenInput.trim()) {
      setLocalErr('请先粘贴具备 gist 权限的 GitHub Token。');
      return;
    }
    setConnecting(true);
    try {
      await onConnect(tokenInput.trim(), gistIdInput.trim());
      setTokenInput('');
      setGistIdInput('');
    } catch (err) {
      setLocalErr(err instanceof Error ? err.message : '连接失败，请重试');
    } finally {
      setConnecting(false);
    }
  };

  const handleCopyPairing = () => {
    if (!pairingUrl) return;
    navigator.clipboard?.writeText(pairingUrl).then(() => {
      setCopiedPair(true);
      setTimeout(() => setCopiedPair(false), 1800);
    });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="多端云同步与备考设置"
    >
      <div className="modal-sheet sync-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sync-modal-head">
          <h2>手机电脑同步与备考设置</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭弹窗">
            <X size={16} />
          </button>
        </div>

        <div className="segmented" role="tablist" style={{ width: '100%', marginBottom: 18 }}>
          {(
            [
              ['cloud', '云端同步'],
              ['qr', '手机扫码绑定'],
              ['local', '日期与备份'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`segmented-item ${tab === id ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'cloud' && (
          <div>
            {syncConfig.enabled ? (
              <div className="sync-connected-box">
                <div className="sync-status-row">
                  <span className={`sync-dot ${syncStatus}`} />
                  <strong>
                    已开启 GitHub 私密 Gist 自动同步
                    {syncConfig.login ? `（@${syncConfig.login}）` : ''}
                  </strong>
                </div>
                <p className="sync-meta-line tabular-nums">
                  上次同步：{formatSyncTime(syncConfig.lastSyncAt)} · 私密文件：
                  <code>kaoyan-essay-progress.json</code>
                </p>
                <p className="sync-meta-line">
                  任何一端打卡、标熟、增删错句本后 1.8 秒自动合并推送；切回页面自动拉取最新进度，离线也不会丢失。
                </p>

                {syncError && <p className="sync-error-msg">{syncError}</p>}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={syncStatus === 'syncing'}
                    onClick={() => onSyncNow()}
                  >
                    <RefreshCw size={15} />
                    {syncStatus === 'syncing' ? '同步合并中…' : '立即同步'}
                  </button>
                  <button
                    type="button"
                    className="btn-subtle"
                    onClick={() => setTab('qr')}
                  >
                    <QrCode size={15} />
                    生成手机配对码
                  </button>
                  <button
                    type="button"
                    className="btn-subtle"
                    style={{ color: 'var(--err)' }}
                    onClick={onDisconnect}
                  >
                    <Link2Off size={15} />
                    断开绑定
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitConnect}>
                <p className="sync-desc">
                  使用你自己的 GitHub <strong>私密 Gist</strong> 存储学习进度，免费且无第三方服务器。若之前已为{' '}
                  <code>kaoyan-vocab</code> 创建过带 <code>gist</code> 权限的 Token，<strong>直接复用同一个 Token</strong> 即可（会自动建独立文件，互不冲突）。
                </p>

                <div style={{ marginBottom: 14 }}>
                  <a
                    href={GITHUB_TOKEN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-btn"
                  >
                    <ExternalLink size={14} />
                    前往 GitHub 一键创建仅含 gist 权限的 Token
                  </a>
                </div>

                <label htmlFor="gist-token-input" className="sync-field-label">
                  GitHub Personal Access Token（需勾选 gist 权限）
                </label>
                <input
                  id="gist-token-input"
                  type="password"
                  autoComplete="off"
                  className="modal-input"
                  placeholder="粘贴 ghp_... 或 github_pat_..."
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                />

                <label htmlFor="gist-id-input" className="sync-field-label">
                  指定 Gist ID（选填，留空会自动查找或新建私密 Gist）
                </label>
                <input
                  id="gist-id-input"
                  type="text"
                  autoComplete="off"
                  className="modal-input"
                  placeholder="通常留空即可"
                  value={gistIdInput}
                  onChange={(e) => setGistIdInput(e.target.value)}
                />

                {(localErr || syncError) && (
                  <p className="sync-error-msg">{localErr || syncError}</p>
                )}

                <div className="modal-actions">
                  <button type="submit" className="btn-primary" disabled={connecting}>
                    <Cloud size={15} />
                    {connecting ? '正在验证并同步…' : '连接并开启自动同步'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {tab === 'qr' && (
          <div>
            {!syncConfig.enabled ? (
              <div style={{ padding: '12px 0' }}>
                <p className="sync-desc">
                  请先在「云端同步」标签页粘贴一次 GitHub Token 完成绑定。绑定成功后，这里会自动在本地生成配对二维码，手机扫一下即可免输 Token 秒连。
                </p>
                <button type="button" className="btn-primary" onClick={() => setTab('cloud')}>
                  去配置云端同步
                </button>
              </div>
            ) : (
              <div className="qr-panel">
                <p className="sync-desc" style={{ marginBottom: 14 }}>
                  用手机相机或浏览器扫描下方二维码打开网页，会自动完成绑定并立即合并两端进度（二维码 100% 在本机生成，打开后会自动清除地址栏隐私参数）。
                </p>

                {qrSvgMarkup && (
                  <div
                    className="qr-box"
                    dangerouslySetInnerHTML={{ __html: qrSvgMarkup }}
                  />
                )}

                <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
                  <button type="button" className="btn-subtle" onClick={handleCopyPairing}>
                    {copiedPair ? <Check size={15} /> : <Copy size={15} />}
                    {copiedPair ? '配对链接已复制' : '复制配对链接发给自己'}
                  </button>
                </div>

                <p className="sync-privacy-note">
                  安全提示：此二维码包含你的私密同步凭证，请仅限本人设备使用，切勿截图外传。
                </p>
              </div>
            )}
          </div>
        )}

        {tab === 'local' && (
          <div>
            <p className="sync-desc">
              调整考研倒计时日期，或在无网络环境下手动导出/导入 JSON 进度文件做离线备份。
            </p>

            <label htmlFor="exam-date-input" className="sync-field-label">
              考试日期
            </label>
            <input
              id="exam-date-input"
              type="date"
              className="modal-input"
              value={examDate}
              onChange={(e) => onChangeExamDate(e.target.value)}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <button type="button" className="btn-subtle" onClick={onExportJson}>
                <Download size={15} />
                导出学习进度 JSON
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
                    if (file) onImportJson(file);
                  }}
                />
              </label>
            </div>

            {importError && <p className="sync-error-msg">{importError}</p>}
          </div>
        )}
      </div>
    </div>
  );
};
