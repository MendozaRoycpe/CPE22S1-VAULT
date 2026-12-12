import { createElement } from 'react';
import { useReveal } from '../hooks/useReveal.js';

// Wrapper that fades and slides its content in when scrolled into view.
// `index` staggers siblings (each step delays by 60 ms).
export default function Reveal({ as = 'div', index = 0, className = '', style, children, ...rest }) {
  const ref = useReveal();
  return createElement(as, { ref, className: `reveal ${className}`.trim(), style: { '--i': index, ...style }, ...rest }, children);
}
