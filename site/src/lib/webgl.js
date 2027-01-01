// Decides whether the 3D tree can run. Anything else gets the flat page.
export function hasWebGL2(doc = typeof document === 'undefined' ? null : document) {
  try {
    if (!doc) return false;
    return !!doc.createElement('canvas').getContext('webgl2');
  } catch (e) {
    return false;
  }
}

export const prefersReducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const treeMode = () => (hasWebGL2() && !prefersReducedMotion() ? 'tree' : 'flat');
