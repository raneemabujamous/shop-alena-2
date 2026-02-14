import { useEffect, useState } from 'react';

function IconCheck() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    setTimeout(() => setIsAnimating(true), 10);

    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 300);
  };

  if (!isVisible) return null;

  const bgColor = type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1';
  const textColor = type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460';
  const iconColor = type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8';

  return (
    <div
      className="position-fixed top-0 start-50 translate-middle-x d-flex align-items-center gap-3 p-3 rounded shadow-lg"
      style={{
        zIndex: 10000,
        background: bgColor,
        color: textColor,
        minWidth: '300px',
        maxWidth: '500px',
        marginTop: '20px',
        transform: isAnimating
          ? 'translateX(-50%) translateY(0)'
          : 'translateX(-50%) translateY(-20px)',
        opacity: isAnimating ? 1 : 0,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      role="alert"
      aria-live="polite"
    >
      <div
        className="d-flex align-items-center justify-content-center rounded-circle"
        style={{
          width: 32,
          height: 32,
          background: iconColor,
          color: 'white',
          flexShrink: 0,
        }}
      >
        <IconCheck />
      </div>
      <div className="flex-grow-1" style={{ fontSize: 14, fontWeight: 500 }}>
        {message}
      </div>
      <button
        type="button"
        className="btn p-0 border-0 bg-transparent d-flex align-items-center justify-content-center"
        onClick={handleClose}
        aria-label="Close"
        style={{
          width: 24,
          height: 24,
          color: textColor,
          opacity: 0.7,
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '1';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '0.7';
        }}
      >
        <IconClose />
      </button>
    </div>
  );
}

