import { useState, useRef, useEffect } from 'react';
import { useProduct } from '../hooks/useProduct';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';

function scrollToIndexHelper(container, index, itemWidth) {
  if (!container) return;
  const scrollPosition = index * itemWidth;
  const maxScroll = container.scrollWidth - container.clientWidth;
  const clampedPosition = Math.max(0, Math.min(scrollPosition, maxScroll));
  
  container.scrollTo({
    left: clampedPosition,
    behavior: 'smooth',
  });
}

function IconPlay() {
  return (
    <svg width={40} height={46} viewBox="0 0 40 46" fill="none" aria-hidden="true">
      <path
        d="M8 4l24 19-24 19V4z"
        fill="white"
        fillOpacity="0.9"
      />
    </svg>
  );
}

export function VariantPicker() {
  const { product, selectedVariantId, setVariant, selectedVariant } = useProduct();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef(null);
  const autoScrollIntervalRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 576px)');
  const isTablet = useMediaQuery('(max-width: 992px)');

  const getItemsPerView = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 4;
  };

  const itemsPerView = getItemsPerView();
  const maxIndex = Math.max(0, product.variants.length - itemsPerView);

  const scrollToIndexLocal = (index) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const firstItem = container.querySelector('.flex-shrink-0');
    if (!firstItem) return;
    
    const itemRect = firstItem.getBoundingClientRect();
    const gap = 12;
    const itemWidth = itemRect.width + gap;
    scrollToIndexHelper(container, index, itemWidth);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    const nextIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    scrollToIndexLocal(nextIndex);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const container = scrollContainerRef.current;
      const firstItem = container.querySelector('.flex-shrink-0');
      if (!firstItem) return;
      
      const scrollPosition = container.scrollLeft;
      const itemRect = firstItem.getBoundingClientRect();
      const gap = 12;
      const itemWidth = itemRect.width + gap;
      const newIndex = Math.round(scrollPosition / itemWidth);
      const clampedIndex = Math.max(0, Math.min(newIndex, maxIndex));
      
      setCurrentIndex((prevIndex) => {
        if (prevIndex !== clampedIndex) {
          return clampedIndex;
        }
        return prevIndex;
      });
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || product.variants.length <= itemsPerView) {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
        autoScrollIntervalRef.current = null;
      }
      return;
    }

    const scrollInterval = setInterval(() => {
      handleNext();
    }, 3000);

    autoScrollIntervalRef.current = scrollInterval;

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
        autoScrollIntervalRef.current = null;
      }
    };
  }, [isPaused, currentIndex, maxIndex, itemsPerView, product.variants.length]);

  if (!product?.variants || product.variants.length === 0) return null;

  const selectedVariantHero = selectedVariant?.hero;

  return (
    <div className="position-relative">
      {selectedVariantHero && (
        <div className="mb-4 position-relative" style={{ width: '100%', height: 500, borderRadius: 8, overflow: 'hidden', minHeight: 500, maxHeight: 500 }}>
          <img
            src={selectedVariantHero.src}
            alt={selectedVariantHero.alt || 'Selected variant'}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              position: 'absolute',
              top: 0,
              left: 0,
            }}
          />
        </div>
      )}

      <div className="position-relative">
        <div
          ref={scrollContainerRef}
          className="d-flex gap-3 overflow-auto related-products-scroll"
          style={{
            scrollBehavior: 'smooth',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {product.variants.map((variant, index) => {
            const active = variant.id === selectedVariantId;
            const isFirst = index === 0;
            return (
              <div
                key={variant.id}
                className="flex-shrink-0 position-relative"
                style={{ width: 200 }}
              >
                <button
                  type="button"
                  onClick={() => setVariant(variant.id)}
                  className="btn p-0 border-0 bg-transparent w-100"
                  style={{
                    borderRadius: 8,
                    overflow: 'hidden',
                    outline: active ? '2px solid #2b74ff' : '1px solid #e6e6e6',
                    outlineOffset: 0,
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.outline = '2px solid #6c757d';
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.outline = '1px solid #e6e6e6';
                      e.currentTarget.style.transform = 'scale(1)';
                    }
                  }}
                >
                  <div className="position-relative">
                    <img
                      src={variant.hero?.src}
                      alt={variant.hero?.alt || variant.label}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: 250,
                        objectFit: 'cover',
                        borderRadius: 8,
                        transition: 'transform 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                    {isFirst && (
                      <div
                        className="position-absolute top-50 start-50 translate-middle d-flex align-items-center justify-content-center"
                        style={{
                          zIndex: 2,
                        }}
                      >
                        <IconPlay />
                      </div>
                    )}
                  </div>
                </button>
                <div className="mt-2 text-center">
                  <div className="fw-semibold" style={{ fontSize: 14 }}>
                    {variant.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


