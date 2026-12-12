// Minimal GitHub Contents API client for reading and writing one file in the vault repository.
// A fine-grained personal access token (Contents: read and write, this repository only) is kept in this browser only.
import { OWNER, REPO, BRANCH } from '../config.js';

const API = `https://api.github.com/repos/${OWNER}/${REPO}/contents`;
const enc = path => path.split('/').map(encodeURIComponent).join('/');

export class ConflictError extends Error {}
export class AuthError extends Error {}

export const TOKEN_KEY = 'vault-gh-token';
export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } };
export const setToken = value => { try { value ? localStorage.setItem(TOKEN_KEY, value) : localStorage.removeItem(TOKEN_KEY); } catch (e) { /* storage unavailable */ } };

const toBase64 = text => {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
};
const fromBase64 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), c => c.charCodeAt(0)));

const headers = token => ({ Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) });

// Returns { text, sha } or null when the file does not exist yet.
export async function getFile(path, token) {
  const res = await fetch(`${API}/${enc(path)}?ref=${BRANCH}&_=${Date.now()}`, { headers: headers(token), cache: 'no-store' });
  if (res.status === 404) return null;
  if (res.status === 401) throw new AuthError('The GitHub token was rejected. Reconnect with a new token.');
  if (res.status === 403) throw new Error('GitHub rate limit reached. Connect a token or try again later.');
  if (!res.ok) throw new Error(`GitHub returned status ${res.status}.`);
  const data = await res.json();
  return { text: fromBase64(data.content || ''), sha: data.sha };
}

// Creates or updates a file. `sha` is the version being replaced (omit when creating).
export async function putFile(path, text, sha, message, token) {
  const res = await fetch(`${API}/${enc(path)}`, {
    method: 'PUT',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content: toBase64(text), branch: BRANCH, ...(sha ? { sha } : {}) })
  });
  if (res.status === 409 || res.status === 422) throw new ConflictError('The file changed on GitHub.');
  if (res.status === 401 || res.status === 403 || res.status === 404) {
    throw new AuthError('The token cannot write to this repository. It needs Contents: Read and write.');
  }
  if (!res.ok) throw new Error(`GitHub returned status ${res.status}.`);
  const data = await res.json();
  return { sha: data.content.sha };
}

// Checks that a token can write to the repository.
export async function verifyToken(token) {
  const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}`, { headers: headers(token) });
  if (res.status === 401) throw new AuthError('GitHub rejected this token.');
  if (!res.ok) throw new Error(`GitHub returned status ${res.status}.`);
  const data = await res.json();
  if (!data.permissions || !data.permissions.push) throw new AuthError('This token can read the repository but cannot write to it.');
  return true;
}
