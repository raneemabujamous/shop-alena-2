import { useState, useRef, useEffect } from 'react';
import { useProduct } from '../hooks/useProduct';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';
import whiteDressHero from '../../../assets/images/Products/white-dress-hero.png';
import whiteDressSide from '../../../assets/images/Products/white-dress-side.png';
import whiteDressCloseUp from '../../../assets/images/Products/white-dress-closeup.png';
import whiteDressDetail from '../../../assets/images/Products/white-dress-detail.png';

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
    <svg width={46} height={46} viewBox="0 0 40 46" fill="none" aria-hidden="true">
      <path
        d="M8 4l24 19-24 19V4z"
        fill="white"
        fillOpacity="0.9"
      />
    </svg>
  );
}

export function ProductGallery() {
  const { imagesForSelectedVariant, activeImage, setActiveImage } = useProduct();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef(null);
  const autoScrollIntervalRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 576px)');
  const isTablet = useMediaQuery('(max-width: 992px)');

  const galleryImages = [
    {
      id: 'white-dress-closeup',
      src: whiteDressCloseUp,
      alt: 'White Dress - Close Up',
    },
    {
      id: 'white-dress-hero',
      src: whiteDressHero,
      alt: 'White Dress - Front View',
    },
    {
      id: 'white-dress-side',
      src: whiteDressSide,
      alt: 'White Dress - Side View',
    },
    {
      id: 'white-dress-detail',
      src: whiteDressDetail,
      alt: 'White Dress - Detail',
    },
  ];

  const [activeGalleryImage, setActiveGalleryImage] = useState(galleryImages[0]);

  if (!galleryImages || galleryImages.length === 0) return null;

  const getItemsPerView = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 5;
  };

  const itemsPerView = getItemsPerView();
  const maxIndex = Math.max(0, galleryImages.length - itemsPerView);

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
    if (isPaused || galleryImages.length <= itemsPerView) {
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
  }, [isPaused, currentIndex, maxIndex, itemsPerView, galleryImages.length]);

  const handleThumbnailClick = (image) => {
    setActiveGalleryImage(image);
    setImageLoaded(false);
  };


  return (
    <div className="position-relative">
      <div className="mb-4 position-relative" style={{ width: '100%', borderRadius: isMobile ? 0 : 8, overflow: 'hidden' }}>
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            background: '#f8f9fa',
            borderRadius: isMobile ? 0 : 8,
            opacity: imageLoaded ? 0 : 1,
            transition: 'opacity 0.3s ease',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        >
          <div className="spinner-border text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        <img
          key={activeGalleryImage.id}
          src={activeGalleryImage.src}
          alt={activeGalleryImage.alt}
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'cover',
            display: 'block',
            borderRadius: isMobile ? 0 : 8,
            transition: 'opacity 0.3s ease',
            opacity: imageLoaded ? 1 : 0,
          }}
          loading="eager"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          aria-label={activeGalleryImage.alt}
        />
      </div>

      <div className="position-relative d-flex justify-content-center">
        <div
          ref={scrollContainerRef}
          className="d-flex gap-3 overflow-auto related-products-scroll"
          style={{
            scrollBehavior: 'smooth',
            maxWidth: '100%',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {galleryImages.map((image, index) => {
            const isActive = activeGalleryImage.id === image.id;
            const isFirst = index === 0;
            return (
              <div
                key={image.id}
                className="flex-shrink-0 position-relative"
                style={{ width: 120 }}
              >
                <button
                  type="button"
                  onClick={() => handleThumbnailClick(image)}
                  className="btn p-0 bg-transparent w-100"
                  style={{
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <div className="position-relative">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: 120,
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


