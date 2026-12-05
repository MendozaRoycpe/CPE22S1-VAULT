import { useState } from 'react';
import { REPO_URL, BRANCH } from '../config.js';

const CLONE_CMD = `git clone ${REPO_URL}.git`;

export function LocalModels() {
  const [label, setLabel] = useState('Copy');
  const copy = async () => {
    try { await navigator.clipboard.writeText(CLONE_CMD); setLabel('Copied!'); }
    catch (e) { setLabel('Copy failed'); }
    setTimeout(() => setLabel('Copy'), 1800);
  };
  const steps = [
    'Clone the repository onto the machine running your local tools.',
    'Select one course folder, or the whole vault, as the document source.',
    'Let the tool parse and index supported files; verify its format settings.',
    'Ask focused questions and cross-check answers against the original files.'
  ];
  return (
    <section className="panel" id="local-models" aria-labelledby="models-title">
      <h3 id="models-title">Using files with local models</h3>
      <p className="panel-desc">This repository is a structured file collection. A local model or RAG tool can index these folders before answering questions.</p>
      <ol className="steps">
        {steps.map((text, i) => <li key={i}><span className="step-num">{i + 1}</span><span>{text}</span></li>)}
      </ol>
      <div className="clone-box">
        <code>{CLONE_CMD}</code>
        <button className="copy-btn" type="button" onClick={copy}>{label}</button>
      </div>
    </section>
  );
}

export function QuickAccess() {
  const links = [
    ['Browse repository root', REPO_URL],
    ['Recent commits & updates', `${REPO_URL}/commits/${BRANCH}`],
    ['Read the vault guide', `${REPO_URL}/blob/${BRANCH}/README.md`],
    ['Get Obsidian', 'https://obsidian.md/']
  ];
  return (
    <section className="panel" aria-labelledby="shortcuts-title">
      <h3 id="shortcuts-title">Quick access</h3>
      <p className="panel-desc">Open repository resources and companion tools.</p>
      <div className="quick-links">
        {links.map(([label, href]) => (
          <a className="quick-link" key={href} href={href} target="_blank" rel="noopener noreferrer">
            <span>{label}</span><span>↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
