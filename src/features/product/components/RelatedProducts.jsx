import { useState, useRef, useEffect } from 'react';
import { formatPrice } from '../utils/formatPrice';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';
import { useI18n } from '../../../shared/i18n/I18nProvider';
import whiteDressCloseup from '../../../assets/images/Products/white-dress-closeup.png';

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
    if (isPaused || related.length <= itemsPerView) {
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
  }, [isPaused, currentIndex, maxIndex, itemsPerView, related.length]);

  if (!related || related.length === 0) return null;

  return (
    <div className="position-relative">
      <h2 className="mb-4 fw-bold text-center" style={{ fontSize: 24 }}>
        {t('product.youMayAlsoLike')}
      </h2>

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
                    background: 'white',
                    color: 'black',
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
                  src={whiteDressCloseup}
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
      </div>
    </div>
  );
}


