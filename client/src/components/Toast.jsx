import React, { useEffect, useState } from 'react';

const icons = {
  success: (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

const styles = {
  success: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300',
  error:   'bg-red-950/80 border-red-500/40 text-red-300',
};

const Toast = ({ toast }) => {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (toast) {
      setLeaving(false);
      setVisible(true);
    } else if (visible) {
      setLeaving(true);
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [toast]);

  if (!visible) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`
        fixed bottom-6 left-1/2 -translate-x-1/2 z-50
        flex items-center gap-3 px-5 py-3.5
        rounded-2xl border backdrop-blur-xl
        text-sm font-medium shadow-2xl
        max-w-sm w-[90vw]
        ${styles[toast?.type] || styles.success}
        ${leaving ? 'toast-exit' : 'toast-enter'}
      `}
    >
      {icons[toast?.type]}
      <span className="flex-1 leading-snug">{toast?.message}</span>
    </div>
  );
};

export default Toast;
