import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nProvider';

function IconClose() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DecorativeCircle({ size, top, left, right, bottom, delay = 0 }) {
  return (
    <div
      className="position-absolute rounded-circle"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, rgba(209, 75, 58, 0.1) 0%, rgba(209, 75, 58, 0.05) 100%)',
        top: top,
        left: left,
        right: right,
        bottom: bottom,
        animation: `fadeInScale 0.8s ease-out ${delay}s both`,
        pointerEvents: 'none',
      }}
    />
  );
}

export function WelcomeToast({ open, onClose }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const { t } = useI18n();

  useEffect(() => {
    if (open) {
      setIsVisible(true);
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [open]);

  const handleExploreProducts = () => {
    onClose();
    setTimeout(() => {
      navigate('/product');
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <>
      <style>
        {`
          @keyframes fadeInScale {
            from {
              opacity: 0;
              transform: scale(0.8);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
        `}
      </style>
      <div
        className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
        style={{
          zIndex: 10000,
          background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 50%, #f8f9fa 100%)',
          pointerEvents: 'auto',
          padding: '60px 24px',
          opacity: isAnimating ? 1 : 0,
          transition: 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
        }}
        role="dialog"
        aria-modal="true"
        aria-live="polite"
      >
        <DecorativeCircle size={300} top="-100px" right="-100px" delay={0.2} />
        <DecorativeCircle size={200} bottom="-50px" left="-50px" delay={0.4} />
        <DecorativeCircle size={150} top="20%" left="5%" delay={0.6} />
        <DecorativeCircle size={100} bottom="15%" right="8%" delay={0.8} />

        <button
          type="button"
          className="btn p-0 border-0 bg-transparent d-flex align-items-center justify-content-center position-absolute"
          onClick={onClose}
          aria-label="Close"
          style={{
            top: '40px',
            right: '40px',
            width: 44,
            height: 44,
            color: '#666',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            zIndex: 10001,
            borderRadius: '50%',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#1f1f1f';
            e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
            e.currentTarget.style.backgroundColor = 'rgba(31, 31, 31, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#666';
            e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <IconClose />
        </button>

        <div
          className="d-flex flex-column align-items-center justify-content-center"
          style={{
            width: '100%',
            maxWidth: '900px',
            textAlign: 'center',
            transform: isAnimating ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
            opacity: isAnimating ? 1 : 0,
            transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            className="mb-4"
            style={{
              animation: isAnimating ? 'float 3s ease-in-out infinite' : 'none',
              animationDelay: '1s',
            }}
          >
            <span style={{ fontSize: 'clamp(48px, 8vw, 80px)', display: 'block' }}>🧵</span>
          </div>

          <h1
            className="mb-4 fw-bold"
            style={{
              fontSize: 'clamp(36px, 6vw, 64px)',
              color: '#1f1f1f',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              fontFamily:
                'ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif',
            }}
          >
            {t('welcome.title')}
          </h1>

          <div
            className="mb-4"
            style={{
              width: '80px',
              height: '3px',
              background: 'linear-gradient(90deg, transparent, #d14b3a, transparent)',
              borderRadius: '2px',
              margin: '0 auto',
            }}
          />

          <p
            className="mb-3"
            style={{
              fontSize: 'clamp(18px, 2.5vw, 22px)',
              color: '#555',
              lineHeight: 1.7,
              maxWidth: '680px',
              margin: '0 auto',
              fontWeight: 400,
            }}
          >
            {t('welcome.description')}
          </p>

          <p
            className="mb-5"
            style={{
              fontSize: 'clamp(14px, 1.8vw, 16px)',
              color: '#888',
              lineHeight: 1.6,
              maxWidth: '500px',
              margin: '0 auto',
            }}
          >
            {t('welcome.tip')}
          </p>

          <button
            type="button"
            className="btn"
            onClick={handleExploreProducts}
            style={{
              height: 60,
              fontSize: 'clamp(16px, 2vw, 18px)',
              fontWeight: 600,
              padding: '14px 56px',
              borderRadius: '12px',
              background: '#1f1f1f',
              color: '#ffffff',
              border: 'none',
              letterSpacing: '0.02em',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 4px 16px rgba(31, 31, 31, 0.15)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(31, 31, 31, 0.25)';
              e.currentTarget.style.background = '#2a2a2a';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(31, 31, 31, 0.15)';
              e.currentTarget.style.background = '#1f1f1f';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
          >
            {t('welcome.exploreProducts')}
          </button>
        </div>
      </div>
    </>
  );
}


