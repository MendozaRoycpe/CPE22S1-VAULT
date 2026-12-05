// Vault data helpers: GitHub URLs, file classification, and loading the file list.
import { OWNER, REPO, BRANCH, REPO_URL } from '../config.js';

const encPath = path => path.split('/').map(encodeURIComponent).join('/');
export const treeUrl = path => `${REPO_URL}/tree/${BRANCH}/${encPath(path)}`;
export const blobUrl = path => `${REPO_URL}/blob/${BRANCH}/${encPath(path)}`;
export const rawUrl = path => `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/${encPath(path)}`;

export function formatBytes(bytes) {
  if (typeof bytes !== 'number' || Number.isNaN(bytes)) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) { value /= 1024; i++; }
  return `${value.toFixed(value >= 100 ? 0 : 1)} ${units[i]}`;
}

export function getExt(path) {
  const name = path.split('/').pop() || '';
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

const DOC_EXTS = new Set(['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'csv', 'txt', 'rtf']);
const CODE_EXTS = new Set(['py', 'c', 'cpp', 'h', 'hpp', 'js', 'ts', 'html', 'css', 'json', 'yaml', 'yml', 'sql', 'sh', 'java', 'ino', 'xml']);
export const IMG_EXTS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp']);
export const TEXT_PREVIEW_EXTS = new Set(['md', 'txt', 'csv', 'json', 'yaml', 'yml', 'py', 'c', 'cpp', 'h', 'hpp', 'js', 'ts', 'html', 'css', 'sql', 'sh', 'java', 'ino', 'xml']);

export function classifyFile(ext) {
  if (ext === 'md') return 'md';
  if (DOC_EXTS.has(ext)) return 'doc';
  if (CODE_EXTS.has(ext)) return 'code';
  if (IMG_EXTS.has(ext)) return 'img';
  return 'other';
}

const isHidden = path => path.split('/').some(part => part.startsWith('.'));

// Turn raw tree entries ({path, size, date?}) into the file objects the UI uses.
export function toFiles(entries) {
  return entries
    .filter(e => e.type === 'blob' && !isHidden(e.path))
    .map(e => {
      const ext = getExt(e.path);
      return { path: e.path, size: e.size || 0, ext, category: classifyFile(ext), date: e.date ? new Date(e.date) : null };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

// The manifest is built by the deploy workflow (no API rate limit).
async function fromManifest() {
  const response = await fetch('vault-manifest.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Site manifest returned status ${response.status}.`);
  const data = await response.json();
  if (!Array.isArray(data.tree) || !data.tree.length) throw new Error('Site manifest is empty.');
  const when = data.generated
    ? new Date(data.generated).toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Manila' })
    : '';
  return { files: toFiles(data.tree), label: when ? `Synced with site build · ${when}` : 'Synced with site build' };
}

// The GitHub API is the live fallback (limited to about 60 requests per hour per visitor).
async function fromApi() {
  const response = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/git/trees/${BRANCH}?recursive=1`,
    { headers: { Accept: 'application/vnd.github+json' } }
  );
  if (response.status === 403) throw new Error('GitHub API rate limit reached. Try again later or browse directly on GitHub.');
  if (!response.ok) throw new Error(`GitHub API returned status ${response.status}.`);
  const data = await response.json();
  if (data.truncated) throw new Error('Repository tree response was truncated by GitHub.');
  return { files: toFiles(data.tree || []), label: 'Live from GitHub' };
}

// Normal load: manifest first. Refresh: live API first. Each falls back to the other.
export async function loadVault(preferLive = false) {
  const sources = preferLive ? [fromApi, fromManifest] : [fromManifest, fromApi];
  let lastError = null;
  for (const source of sources) {
    try { return await source(); } catch (error) { lastError = error; }
  }
  throw lastError || new Error('Unable to load the file list.');
}
