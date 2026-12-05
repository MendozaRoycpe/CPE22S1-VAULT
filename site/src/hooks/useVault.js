// Loads the file list (manifest first, GitHub API as fallback) and exposes a reload function.
import { useCallback, useEffect, useState } from 'react';
import { loadVault } from '../lib/vault.js';

export function useVault() {
  const [state, setState] = useState({ status: 'loading', files: [], label: 'Connecting…', error: '' });

  const load = useCallback(async (preferLive = false) => {
    setState(s => ({ ...s, status: 'loading', label: 'Loading…', error: '' }));
    try {
      const { files, label } = await loadVault(preferLive);
      setState({ status: 'ready', files, label, error: '' });
    } catch (error) {
      setState({ status: 'error', files: [], label: 'File list unavailable', error: error.message || 'Unable to load the file list.' });
    }
  }, []);

  useEffect(() => { load(false); }, [load]);
  return { ...state, reload: () => load(true) };
}
