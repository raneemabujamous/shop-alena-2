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

function IconZoomIn() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 8v6M8 11h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconZoomOut() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
  const [zoom, setZoom] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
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
      setZoom(1);
      setTranslateX(0);
      setTranslateY(0);
      setIsDragging(false);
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
        handleReset();
      } else if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
        onNavigate(currentIndex + 1);
        handleReset();
      }
    };

    const handleWheel = (e) => {
      if (open && e.ctrlKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.15 : 0.15;
        setZoom((prev) => {
          const newZoom = Math.max(1, Math.min(4, prev + delta));
          if (newZoom === 1) {
            setTranslateX(0);
            setTranslateY(0);
          }
          return newZoom;
        });
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('keydown', handleArrowKeys);
      document.addEventListener('wheel', handleWheel, { passive: false });
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleArrowKeys);
      document.removeEventListener('wheel', handleWheel);
      document.body.style.overflow = '';
    };
  }, [open, onClose, images, currentIndex, onNavigate]);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(4, prev + 0.5));
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const newZoom = Math.max(1, prev - 0.5);
      if (newZoom === 1) {
        setTranslateX(0);
        setTranslateY(0);
      }
      return newZoom;
    });
  };

  const handleReset = () => {
    setZoom(1);
    setTranslateX(0);
    setTranslateY(0);
  };

  const handleDoubleClick = () => {
    if (zoom === 1) {
      setZoom(2);
    } else {
      handleReset();
    }
  };

  const handlePointerDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - translateX,
        y: e.clientY - translateY,
      });
    }
  };

  const handlePointerMove = (e) => {
    if (isDragging && zoom > 1) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;

      if (imageRef.current && containerRef.current) {
        const imgRect = imageRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        const maxX = (imgRect.width * zoom - containerRect.width) / 2;
        const maxY = (imgRect.height * zoom - containerRect.height) / 2;

        setTranslateX(Math.max(-maxX, Math.min(maxX, newX)));
        setTranslateY(Math.max(-maxY, Math.min(maxY, newY)));
      }
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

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
      handleReset();
    }
  };

  const handleNext = () => {
    if (images && currentIndex < images.length - 1) {
      onNavigate(currentIndex + 1);
      handleReset();
    }
  };

  if (!isVisible || !src) return null;

  const cursorStyle = zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default';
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
        cursor: cursorStyle,
        opacity: open ? 1 : 0,
        transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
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
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4 d-flex gap-2 align-items-center"
        style={{ zIndex: 10000 }}
      >
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={zoom <= 1}
          className="btn btn-light d-flex align-items-center justify-content-center"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            background: 'rgba(255,255,255,0.95)',
            opacity: zoom <= 1 ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (zoom > 1) {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.background = '#fff';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
          }}
          aria-label="Zoom out"
        >
          <IconZoomOut />
        </button>
        <div
          className="d-flex align-items-center justify-content-center"
          style={{
            minWidth: 60,
            height: 48,
            borderRadius: 24,
            background: 'rgba(255,255,255,0.95)',
            padding: '0 16px',
            fontSize: 13,
            fontWeight: 600,
            color: '#333',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {Math.round(zoom * 100)}%
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="btn btn-light d-flex align-items-center justify-content-center"
          style={{
            minWidth: 70,
            height: 48,
            borderRadius: 24,
            fontSize: 13,
            fontWeight: 600,
            transition: 'all 0.2s ease',
            border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            background: 'rgba(255,255,255,0.95)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.background = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
          }}
          aria-label="Reset zoom"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleZoomIn}
          disabled={zoom >= 4}
          className="btn btn-light d-flex align-items-center justify-content-center"
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            border: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            background: 'rgba(255,255,255,0.95)',
            opacity: zoom >= 4 ? 0.5 : 1,
          }}
          onMouseEnter={(e) => {
            if (zoom < 4) {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.background = '#fff';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
          }}
          aria-label="Zoom in"
        >
          <IconZoomIn />
        </button>
      </div>

      <div
        ref={imageRef}
        style={{
          transform: `translate(${translateX}px, ${translateY}px) scale(${zoom * imageScale})`,
          transition: isDragging
            ? 'none'
            : `transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)`,
          maxWidth: '90vw',
          maxHeight: '90vh',
          cursor: cursorStyle,
          opacity: isImageLoaded ? 1 : 0,
        }}
        onPointerDown={handlePointerDown}
        onDoubleClick={handleDoubleClick}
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
                  handleReset();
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


