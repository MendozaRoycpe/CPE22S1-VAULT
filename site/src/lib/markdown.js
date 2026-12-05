// Markdown preview: marked (GFM tables, lists) + DOMPurify, plus Obsidian extras
// (front matter removal, [[wikilinks]], and > [!callout] blocks).
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({ gfm: true, breaks: false });

function preprocess(md) {
  return md
    .replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '')                                  // YAML front matter
    .replace(/!\[\[([^\]]+)\]\]/g, (_, name) => `\`${name}\``)               // embeds shown as text
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<span class="wikilink">$2</span>')
    .replace(/\[\[([^\]]+)\]\]/g, '<span class="wikilink">$1</span>');
}

// Turn "> [!info] Title" blockquotes into styled callout boxes.
function decorateCallouts(root) {
  root.querySelectorAll('blockquote').forEach(quote => {
    const first = quote.querySelector('p');
    const match = first && first.textContent.match(/^\[!(\w+)\][+-]?\s*(.*)/);
    if (!match) return;
    const kind = match[1].toLowerCase();
    const box = document.createElement('div');
    box.className = `callout ${kind}`;
    const title = document.createElement('p');
    title.className = 'callout-title';
    title.textContent = match[2].split('\n')[0] || kind;
    first.innerHTML = first.innerHTML.replace(/^\[![^\]]+\][+-]?[^\n<]*(<br>|\n)?/, '');
    if (!first.textContent.trim()) first.remove();
    box.append(title, ...quote.childNodes);
    quote.replaceWith(box);
  });
}

export function renderMarkdown(md) {
  const html = DOMPurify.sanitize(marked.parse(preprocess(md)), { USE_PROFILES: { html: true } });
  const holder = document.createElement('div');
  holder.innerHTML = html;
  decorateCallouts(holder);
  holder.querySelectorAll('a[href]').forEach(a => {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });
  return holder.innerHTML;
}
