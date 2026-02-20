import { useState, useEffect, useRef } from 'react';

function IconClose() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function IconChevronLeft() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ImageLightbox({ open, src, alt, onClose, images, currentIndex, onNavigate }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [imageScale, setImageScale] = useState(0.9);
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (open) {
      setIsVisible(true);
      setImageScale(0.9);
      setTimeout(() => setImageScale(1), 50);
    } else {
      setTimeout(() => setIsVisible(false), 400);
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      setIsImageLoaded(false);
    }
  }, [open, src]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };

    const handleArrowKeys = (e) => {
      if (!open || !images || images.length <= 1) return;
      
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
        onNavigate(currentIndex + 1);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('keydown', handleArrowKeys);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleArrowKeys);
      document.body.style.overflow = '';
    };
  }, [open, onClose, images, currentIndex, onNavigate]);


  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleImageLoad = () => {
    setIsImageLoaded(true);
  };

  const handlePrev = () => {
    if (images && currentIndex > 0) {
      onNavigate(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (images && currentIndex < images.length - 1) {
      onNavigate(currentIndex + 1);
    }
  };

  if (!isVisible || !src) return null;

  const hasMultipleImages = images && images.length > 1;
  const canGoPrev = hasMultipleImages && currentIndex > 0;
  const canGoNext = hasMultipleImages && currentIndex < images.length - 1;

  return (
    <div
      ref={containerRef}
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{
        background: 'rgba(0, 0, 0, 0.95)',
        zIndex: 9999,
        opacity: open ? 1 : 0,
        transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {!isImageLoaded && (
        <div
          className="position-absolute d-flex align-items-center justify-content-center"
          style={{
            zIndex: 10001,
          }}
        >
          <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      <div
        className="position-absolute top-0 end-0 m-3"
        style={{ zIndex: 10000 }}
      >
        <button
          type="button"
          onClick={onClose}
          className="btn btn-light d-flex align-items-center justify-content-center"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            background: 'rgba(255,255,255,0.95)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
            e.currentTarget.style.background = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
          }}
          aria-label="Close lightbox"
        >
          <IconClose />
        </button>
      </div>

      {canGoPrev && (
        <button
          type="button"
          onClick={handlePrev}
          className="btn btn-light position-absolute start-0 top-50 translate-middle-y d-flex align-items-center justify-content-center ms-3"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            background: 'rgba(255,255,255,0.95)',
            zIndex: 10000,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            e.currentTarget.style.background = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
          }}
          aria-label="Previous image"
        >
          <IconChevronLeft />
        </button>
      )}

      {canGoNext && (
        <button
          type="button"
          onClick={handleNext}
          className="btn btn-light position-absolute end-0 top-50 translate-middle-y d-flex align-items-center justify-content-center me-3"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            background: 'rgba(255,255,255,0.95)',
            zIndex: 10000,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            e.currentTarget.style.background = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
          }}
          aria-label="Next image"
        >
          <IconChevronRight />
        </button>
      )}

      <div
        ref={imageRef}
        style={{
          transform: `scale(${imageScale})`,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          maxWidth: '90vw',
          maxHeight: '90vh',
          opacity: isImageLoaded ? 1 : 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          onLoad={handleImageLoad}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            userSelect: 'none',
            pointerEvents: 'none',
            transition: 'opacity 0.3s ease',
          }}
          draggable="false"
        />
      </div>

      {hasMultipleImages && (
        <div
          className="position-absolute bottom-0 start-50 translate-middle-x mb-5 d-flex gap-2"
          style={{ zIndex: 10000 }}
        >
          {images.map((img, idx) => (
            <div
              key={idx}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: idx === currentIndex ? '#fff' : 'rgba(255,255,255,0.5)',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (idx !== currentIndex) {
                  onNavigate(idx);
                }
              }}
              aria-label={`Go to image ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}


