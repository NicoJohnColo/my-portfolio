import React from 'react';

/**
 * Compact Neo-Comic toast notification pill for copy/dispatch feedback.
 */
const Toast = ({ toast, onDismiss }) => {
  if (!toast) return null;

  return (
    <div
      className={`comic-toast comic-toast-${toast.tone || 'success'}`}
      role="status"
      aria-live="polite"
    >
      <span className="comic-toast-dot" aria-hidden="true" />
      <span className="comic-toast-msg">{toast.message}</span>
      <button
        type="button"
        className="comic-toast-close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
};

export default React.memo(Toast);
