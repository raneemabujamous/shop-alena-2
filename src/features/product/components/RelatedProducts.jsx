import { useState, useRef, useEffect } from 'react';
import { formatPrice } from '../utils/formatPrice';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';
import { useI18n } from '../../../shared/i18n/I18nProvider';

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

export function RelatedProducts({ related }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef(null);
  const autoScrollIntervalRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 576px)');
  const isTablet = useMediaQuery('(max-width: 992px)');
  const { t } = useI18n();

  const getItemsPerView = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 4;
  };

  const itemsPerView = getItemsPerView();
  const maxIndex = Math.max(0, related.length - itemsPerView);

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

  const handlePrev = () => {
    if (currentIndex === 0) return;
    const newIndex = Math.max(0, currentIndex - 1);
    scrollToIndexLocal(newIndex);
  };

  const handleNext = () => {
    if (currentIndex >= maxIndex) {
      scrollToIndexLocal(0);
    } else {
      const newIndex = Math.min(maxIndex, currentIndex + 1);
      scrollToIndexLocal(newIndex);
    }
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
    if (isPaused || related.length <= itemsPerView || maxIndex <= 0) {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
        autoScrollIntervalRef.current = null;
      }
      return;
    }

    const scrollInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex >= maxIndex ? 0 : prevIndex + 1;
        requestAnimationFrame(() => {
          scrollToIndexLocal(nextIndex);
        });
        return nextIndex;
      });
    }, 3000);

    autoScrollIntervalRef.current = scrollInterval;

    return () => {
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
        autoScrollIntervalRef.current = null;
      }
    };
  }, [isPaused, maxIndex, itemsPerView, related.length]);

  if (!related || related.length === 0) return null;

  return (
    <div className="position-relative">
      <h2 className="mb-4 fw-bold" style={{ fontSize: 24 }}>
        {t('product.youMayAlsoLike')}
      </h2>

      <div className="position-relative">
        <button
          type="button"
          onClick={handlePrev}
          className="btn btn-light border position-absolute top-50 start-0 translate-middle-y d-flex align-items-center justify-content-center slider-nav-margin"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            zIndex: 10,
            boxShadow: currentIndex === 0 ? 'none' : '0 2px 8px rgba(0,0,0,0.15)',
            transition: 'all 0.2s ease',
            background: currentIndex === 0 ? '#f5f5f5' : 'white',
            opacity: currentIndex === 0 ? 0.5 : 1,
            cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
            pointerEvents: currentIndex === 0 ? 'none' : 'auto',
          }}
          onMouseEnter={(e) => {
            if (currentIndex > 0) {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
              e.currentTarget.style.background = '#fff';
            }
          }}
          onMouseLeave={(e) => {
            if (currentIndex > 0) {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
              e.currentTarget.style.background = 'white';
            }
          }}
          aria-label="Previous products"
        >
          <IconChevronLeft />
        </button>

        <div
          ref={scrollContainerRef}
          className="d-flex gap-3 overflow-auto related-products-scroll"
          style={{
            scrollBehavior: 'smooth',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {related.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0"
              style={{ width: 200 }}
            >
              <div className="position-relative">
                <div
                  className="position-absolute top-0 start-0 m-2"
                  style={{
                    background: '#d14b3a',
                    color: 'white',
                    fontSize: 10,
                    fontWeight: 600,
                    padding: '4px 8px',
                    borderRadius: 4,
                    zIndex: 1,
                  }}
                >
                  {t('product.newArrival')}
                </div>
                <img
                  src={item.image}
                  alt={item.title}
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
                <div className="mt-2">
                  <div className="fw-semibold" style={{ fontSize: 14 }}>
                    {typeof item.title === 'object' 
                      ? item.title.en
                      : item.title}
                  </div>
                  <div className="fw-bold mt-1" style={{ fontSize: 16 }}>
                    {formatPrice(item.price, 'SAR')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="btn btn-light border position-absolute top-50 end-0 translate-middle-y d-flex align-items-center justify-content-center slider-nav-margin"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            zIndex: 10,
            boxShadow: currentIndex >= maxIndex ? 'none' : '0 2px 8px rgba(0,0,0,0.15)',
            transition: 'all 0.2s ease',
            background: currentIndex >= maxIndex ? '#f5f5f5' : 'white',
            opacity: currentIndex >= maxIndex ? 0.5 : 1,
            cursor: currentIndex >= maxIndex ? 'not-allowed' : 'pointer',
            pointerEvents: currentIndex >= maxIndex ? 'none' : 'auto',
          }}
          onMouseEnter={(e) => {
            if (currentIndex < maxIndex) {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
              e.currentTarget.style.background = '#fff';
            }
          }}
          onMouseLeave={(e) => {
            if (currentIndex < maxIndex) {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
              e.currentTarget.style.background = 'white';
            }
          }}
          aria-label="Next products"
        >
          <IconChevronRight />
        </button>
      </div>
    </div>
  );
}


