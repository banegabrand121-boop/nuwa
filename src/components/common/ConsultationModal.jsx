import React, { createContext, useContext, useRef } from 'react';
import { X } from 'lucide-react';
import ConsultationForm from './ConsultationForm';

const ConsultationModalContext = createContext(null);
const DIALOG_ID = 'nuwa-consultation-dialog';
const HEADING_ID = 'nuwa-consultation-dialog-heading';

export function ConsultationModalProvider({ children }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  function openConsultation(opener) {
    const dialog = dialogRef.current;
    if (!dialog?.showModal) {
      window.location.assign('/contact');
      return;
    }

    if (!dialog.open) {
      openerRef.current = opener;
      dialog.showModal();
    }
  }

  function restoreFocus() {
    openerRef.current?.focus({ preventScroll: true });
    openerRef.current = null;
  }

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  }

  return (
    <ConsultationModalContext.Provider value={openConsultation}>
      {children}
      <dialog
        id={DIALOG_ID}
        ref={dialogRef}
        className="nuwa-consultation-dialog"
        aria-labelledby={HEADING_ID}
        onClick={closeOnBackdrop}
        onClose={restoreFocus}
      >
        <header className="nuwa-consultation-dialog-header">
          <h2 id={HEADING_ID}>Book a consultation</h2>
          <button
            type="button"
            className="nuwa-consultation-dialog-close"
            aria-label="Close consultation form"
            onClick={() => dialogRef.current.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <ConsultationForm headingId={HEADING_ID} title={null} />
      </dialog>
    </ConsultationModalContext.Provider>
  );
}

export function ConsultationTrigger({ children, className, onClick, returnFocusRef }) {
  const openConsultation = useContext(ConsultationModalContext);

  function handleClick(event) {
    const opener = returnFocusRef?.current ?? event.currentTarget;
    onClick?.();
    openConsultation(opener);
  }

  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-controls={DIALOG_ID} onClick={handleClick}>
      {children}
    </button>
  );
}
