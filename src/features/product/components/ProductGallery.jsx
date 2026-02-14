import { useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import { ImageLightbox } from '../../../shared/components/ui/ImageLightbox';

export function ProductGallery() {
  const { imagesForSelectedVariant, activeImage, setActiveImage } = useProduct();
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!activeImage) return null;

  const currentImageIndex = imagesForSelectedVariant.findIndex(
    (img) => img.id === activeImage.id
  );

  const handleMainImageClick = () => {
    setLightboxIndex(currentImageIndex);
    setIsLightboxOpen(true);
  };

  const handleThumbnailClick = (imageId) => {
    const index = imagesForSelectedVariant.findIndex((img) => img.id === imageId);
    setActiveImage(imageId);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
    setImageLoaded(false);
  };

  const handleLightboxNavigate = (index) => {
    const image = imagesForSelectedVariant[index];
    if (image) {
      setActiveImage(image.id);
      setLightboxIndex(index);
      setImageLoaded(false);
    }
  };

  return (
    <div>
      <div className="mb-3 position-relative">
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            background: '#f8f9fa',
            borderRadius: 8,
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
          src={activeImage.src}
          alt={activeImage.alt}
          className="img-fluid rounded"
          loading="eager"
          decoding="async"
          style={{
            cursor: 'pointer',
            transition: 'transform 0.3s ease, opacity 0.3s ease',
            opacity: imageLoaded ? 1 : 0,
            transform: imageLoaded ? 'scale(1)' : 'scale(0.95)',
          }}
          onClick={handleMainImageClick}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          aria-label={`View ${activeImage.alt} in lightbox`}
        />
      </div>
      <div className="d-flex gap-2 flex-wrap">
        {imagesForSelectedVariant.map((image) => {
          const isActive = activeImage.id === image.id;
          return (
            <button
              key={image.id}
              type="button"
              className={`border rounded p-0 position-relative ${
                isActive ? 'border-dark border-2' : 'border-secondary'
              }`}
              style={{
                width: '80px',
                height: '80px',
                overflow: 'hidden',
                transition: 'all 0.2s ease',
                transform: isActive ? 'scale(1.05)' : 'scale(1)',
              }}
              onClick={() => handleThumbnailClick(image.id)}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.borderColor = '#6c757d';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.borderColor = '#6c757d';
                }
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-100 h-100"
                loading="lazy"
                decoding="async"
                style={{
                  objectFit: 'cover',
                  transition: 'opacity 0.2s ease',
                }}
              />
              {isActive && (
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    border: '2px solid #000',
                    borderRadius: 4,
                    pointerEvents: 'none',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
      <ImageLightbox
        open={isLightboxOpen}
        src={activeImage.src}
        alt={activeImage.alt}
        onClose={() => setIsLightboxOpen(false)}
        images={imagesForSelectedVariant}
        currentIndex={lightboxIndex}
        onNavigate={handleLightboxNavigate}
      />
    </div>
  );
}


