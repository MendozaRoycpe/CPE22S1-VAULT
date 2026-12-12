// Fixed scroll helpers: a top progress bar and a back-to-top button.
export default function ScrollUI({ showTop }) {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <button type="button" className={`to-top${showTop ? ' is-shown' : ''}`} aria-label="Back to top" tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15" /></svg>
      </button>
    </>
  );
}
