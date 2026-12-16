// Generic dialog used by the settings menu (phone QR, local model guide).
import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons.jsx';

export default function Modal({ title, onClose, children, wide }) {
  const closeRef = useRef(null);
  useEffect(() => { closeRef.current?.focus(); }, []);
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal${wide ? ' modal-wide' : ''}`}>
        <div className="modal-head">
          <div className="modal-title"><strong>{title}</strong></div>
          <button className="btn-ghost btn-icon" type="button" aria-label="Close" ref={closeRef} onClick={onClose}><CloseIcon size={16} /></button>
        </div>
        <div className="modal-body modal-plain">{children}</div>
      </div>
    </div>
  );
}
