import { describe, expect, it } from 'vitest';
import { syncSummary } from './planner.js';

const s = (state, extra = {}) => ({ state, message: `${state} message`, at: '', ...extra });

describe('syncSummary', () => {
  it('reports an auth problem from either list first', () => {
    expect(syncSummary(s('ok'), s('auth'), 'tok').state).toBe('auth');
    expect(syncSummary(s('error'), s('auth'), 'tok').state).toBe('error');
  });
  it('reports syncing when nothing is wrong', () => {
    expect(syncSummary(s('ok'), s('syncing'), 'tok').state).toBe('syncing');
  });
  it('with a token and nothing wrong, uses the tasks status', () => {
    expect(syncSummary(s('ok', { at: '10:00' }), s('ok'), 'tok')).toEqual(s('ok', { at: '10:00' }));
  });
  it('without a token says the data is saved in this browser only', () => {
    const r = syncSummary(s('idle'), s('idle'), '');
    expect(r.state).toBe('local');
    expect(r.message).toMatch(/this browser only/i);
  });
});
