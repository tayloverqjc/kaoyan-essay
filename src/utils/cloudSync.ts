import { SyncConfig, UserState } from '../types';
import { mergeUserStates, normalizeUserState, stateFingerprint } from './storage';

const SYNC_CONFIG_KEY = 'shileipeng_kaoyan_essay_sync_v1';
const GIST_FILENAME = 'kaoyan-essay-progress.json';
const GIST_DESCRIPTION = 'Sprint 20 · 石雷鹏考研英语二作文冲刺进度（私密同步）';
const PAIR_HASH_PREFIX = '#ke_sync=';

export function getDefaultSyncConfig(): SyncConfig {
  return {
    enabled: false,
    token: '',
    gistId: '',
    login: '',
    lastSyncAt: 0,
    dirty: false,
  };
}

export function loadSyncConfig(): SyncConfig {
  try {
    const raw = localStorage.getItem(SYNC_CONFIG_KEY);
    if (!raw) return getDefaultSyncConfig();
    const c = JSON.parse(raw) as Partial<SyncConfig>;
    return {
      enabled: Boolean(c.enabled && c.token && c.gistId),
      token: typeof c.token === 'string' ? c.token : '',
      gistId: typeof c.gistId === 'string' ? c.gistId : '',
      login: typeof c.login === 'string' ? c.login : '',
      lastSyncAt: Number(c.lastSyncAt) || 0,
      dirty: Boolean(c.dirty),
    };
  } catch {
    return getDefaultSyncConfig();
  }
}

export function saveSyncConfig(cfg: SyncConfig): void {
  try {
    localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

export function extractGistId(input: string): string {
  const val = String(input || '').trim();
  if (!val) return '';
  const match = val.match(/gist\.github\.com\/(?:[^/]+\/)?([a-f0-9]{16,64})/i);
  if (match) return match[1];
  return val.replace(/^\/+|\/+$/g, '');
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function buildPairingUrl(cfg: SyncConfig): string {
  if (!cfg.token || !cfg.gistId || typeof window === 'undefined') return '';
  const payload = toBase64Url(JSON.stringify({ t: cfg.token, g: cfg.gistId }));
  return `${window.location.origin}${window.location.pathname}${PAIR_HASH_PREFIX}${payload}`;
}

export function consumePairingHash(): { token: string; gistId: string } | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  if (!hash.startsWith(PAIR_HASH_PREFIX)) return null;
  try {
    const raw = hash.slice(PAIR_HASH_PREFIX.length);
    const parsed = JSON.parse(fromBase64Url(raw)) as { t?: string; g?: string };
    const token = String(parsed?.t || '').trim();
    const gistId = extractGistId(String(parsed?.g || ''));
    // Immediately scrub sensitive pairing hash from address bar & history
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    if (!token || !gistId) return null;
    return { token, gistId };
  } catch {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    return null;
  }
}

export function formatSyncTime(ts: number): string {
  if (!ts) return '尚未同步';
  const diff = Date.now() - ts;
  if (diff < 60_000) return '刚刚';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`;
  const d = new Date(ts);
  const now = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  if (d.toDateString() === now.toDateString()) return `今天 ${hh}:${mm}`;
  return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${hh}:${mm}`;
}

interface GistFile {
  content?: string;
  truncated?: boolean;
  raw_url?: string;
}

interface GistResponse {
  id: string;
  public?: boolean;
  updated_at?: string;
  owner?: { login?: string };
  files?: Record<string, GistFile>;
}

async function ghFetch<T>(
  path: string,
  token: string,
  opts?: { method?: string; body?: unknown; keepalive?: boolean }
): Promise<T> {
  const method = (opts?.method || 'GET').toUpperCase();
  let url = path.startsWith('http') ? path : `https://api.github.com${path}`;
  if (method === 'GET' && url.includes('api.github.com')) {
    url += (url.includes('?') ? '&' : '?') + '_=' + Date.now();
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (opts?.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  let res: Response;
  try {
    res = await fetch(url, {
      method,
      headers,
      body: opts?.body !== undefined ? JSON.stringify(opts.body) : undefined,
      keepalive: Boolean(opts?.keepalive),
    });
  } catch {
    throw new Error('网络连接失败，请检查网络或代理（当前进度已安全保存在本地）');
  }

  const scopesHeader = res.headers.get('X-OAuth-Scopes');
  const hasScopes = typeof scopesHeader === 'string' && scopesHeader.trim() !== '';

  if (!res.ok) {
    let msg = '';
    try {
      const errJson = (await res.json()) as { message?: string };
      if (errJson?.message) msg = errJson.message;
    } catch {
      // ignore
    }
    if (res.status === 401) {
      throw new Error('Token 无效或已过期，请重新生成并勾选 gist 权限');
    }
    if (res.status === 403) {
      if (hasScopes && !scopesHeader!.split(/[,\s]+/).includes('gist')) {
        throw new Error('该 Token 未勾选 gist 权限，请重新创建并勾选 gist');
      }
      throw new Error(
        msg.toLowerCase().includes('rate limit')
          ? 'GitHub API 请求频率受限，稍后将自动重试'
          : '权限不足，请确认 Token 具备 gist 权限'
      );
    }
    if (res.status === 404) {
      throw new Error('找不到对应的私密 Gist（可能已被删除），请断开后留空重连');
    }
    throw new Error(msg ? `GitHub 接口异常（${res.status}）：${msg}` : `同步失败（HTTP ${res.status}）`);
  }

  if (hasScopes && !scopesHeader!.split(/[,\s]+/).includes('gist')) {
    throw new Error('该 Token 未勾选 gist 权限，请在 GitHub 勾选 gist 后重试');
  }

  return (res.status === 204 ? null : await res.json()) as T;
}

function serializeForCloud(state: UserState): string {
  const { theme: _ignoreTheme, ...syncable } = normalizeUserState(state);
  return JSON.stringify(syncable, null, 2);
}

async function readGistState(gist: GistResponse): Promise<UserState | null> {
  const file = gist.files?.[GIST_FILENAME];
  if (!file) return null;
  let raw = file.content || '';
  if (file.truncated && file.raw_url) {
    const res = await fetch(file.raw_url);
    if (!res.ok) throw new Error('读取云端进度文件失败');
    raw = await res.text();
  }
  if (!raw.trim()) return null;
  try {
    return normalizeUserState(JSON.parse(raw) as Partial<UserState>);
  } catch {
    throw new Error('云端进度文件 JSON 损坏，请检查 GitHub Gist 修订历史');
  }
}

export async function connectGistAccount(
  rawToken: string,
  rawGistId: string,
  localState: UserState
): Promise<{ config: SyncConfig; mergedState: UserState; localChanged: boolean }> {
  const token = rawToken.trim();
  const customGistId = extractGistId(rawGistId);
  if (!token) throw new Error('请先粘贴具备 gist 权限的 GitHub Token');

  let targetGist: GistResponse | null = null;

  if (customGistId) {
    targetGist = await ghFetch<GistResponse>(`/gists/${encodeURIComponent(customGistId)}`, token);
  } else {
    const gists = await ghFetch<GistResponse[]>('/gists?per_page=100', token);
    const matches = (Array.isArray(gists) ? gists : []).filter(
      (g) => g?.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME)
    );
    matches.sort((a, b) => {
      if (Boolean(a.public) !== Boolean(b.public)) return a.public ? 1 : -1;
      return String(b.updated_at || '').localeCompare(String(a.updated_at || ''));
    });
    if (matches.length > 0) {
      targetGist = await ghFetch<GistResponse>(`/gists/${encodeURIComponent(matches[0].id)}`, token);
    }
  }

  let gistId = '';
  let login = '';
  let mergedState = localState;
  let localChanged = false;

  if (targetGist) {
    gistId = targetGist.id;
    login = targetGist.owner?.login || '';
    const remoteState = await readGistState(targetGist);
    if (remoteState) {
      mergedState = mergeUserStates(localState, remoteState);
      localChanged = stateFingerprint(localState) !== stateFingerprint(mergedState);
      const remoteChanged = stateFingerprint(remoteState) !== stateFingerprint(mergedState);
      if (remoteChanged) {
        await ghFetch<GistResponse>(`/gists/${encodeURIComponent(gistId)}`, token, {
          method: 'PATCH',
          body: {
            description: GIST_DESCRIPTION,
            files: { [GIST_FILENAME]: { content: serializeForCloud(mergedState) } },
          },
        });
      }
    } else {
      await ghFetch<GistResponse>(`/gists/${encodeURIComponent(gistId)}`, token, {
        method: 'PATCH',
        body: {
          description: GIST_DESCRIPTION,
          files: { [GIST_FILENAME]: { content: serializeForCloud(localState) } },
        },
      });
    }
  } else {
    const created = await ghFetch<GistResponse>('/gists', token, {
      method: 'POST',
      body: {
        description: GIST_DESCRIPTION,
        public: false,
        files: { [GIST_FILENAME]: { content: serializeForCloud(localState) } },
      },
    });
    gistId = created.id;
    login = created.owner?.login || '';
  }

  const config: SyncConfig = {
    enabled: true,
    token,
    gistId,
    login,
    lastSyncAt: Date.now(),
    dirty: false,
  };
  saveSyncConfig(config);
  return { config, mergedState, localChanged };
}

export async function pullAndMergeGist(
  cfg: SyncConfig,
  localState: UserState,
  opts?: { keepalive?: boolean }
): Promise<{ config: SyncConfig; mergedState: UserState; localChanged: boolean; remoteChanged: boolean }> {
  if (!cfg.enabled || !cfg.token || !cfg.gistId) {
    return { config: cfg, mergedState: localState, localChanged: false, remoteChanged: false };
  }

  const gist = await ghFetch<GistResponse>(`/gists/${encodeURIComponent(cfg.gistId)}`, cfg.token);
  const login = gist.owner?.login || cfg.login;
  const remoteState = await readGistState(gist);

  const mergedState = remoteState ? mergeUserStates(localState, remoteState) : localState;
  const localChanged = stateFingerprint(localState) !== stateFingerprint(mergedState);
  const remoteChanged = !remoteState || stateFingerprint(remoteState) !== stateFingerprint(mergedState);

  if (remoteChanged) {
    const body = {
      description: GIST_DESCRIPTION,
      files: { [GIST_FILENAME]: { content: serializeForCloud(mergedState) } },
    };
    const canKeepalive = Boolean(opts?.keepalive && JSON.stringify(body).length < 55_000);
    await ghFetch<GistResponse>(`/gists/${encodeURIComponent(cfg.gistId)}`, cfg.token, {
      method: 'PATCH',
      body,
      keepalive: canKeepalive,
    });
  }

  const nextCfg: SyncConfig = {
    ...cfg,
    login,
    lastSyncAt: Date.now(),
    dirty: false,
  };
  saveSyncConfig(nextCfg);
  return { config: nextCfg, mergedState, localChanged, remoteChanged };
}
