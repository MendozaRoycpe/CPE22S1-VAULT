import { describe, expect, it } from 'vitest';
import { hasWebGL2 } from './webgl.js';

const docWith = getContext => ({ createElement: () => ({ getContext }) });

describe('hasWebGL2', () => {
  it('is true when the canvas gives a webgl2 context', () => {
    expect(hasWebGL2(docWith(type => (type === 'webgl2' ? {} : null)))).toBe(true);
  });
  it('is false when no context is available', () => {
    expect(hasWebGL2(docWith(() => null))).toBe(false);
  });
  it('is false when creating the canvas throws', () => {
    expect(hasWebGL2({ createElement: () => { throw new Error('no dom'); } })).toBe(false);
  });
});
