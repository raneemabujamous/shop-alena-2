import { useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import { formatPrice } from '../utils/formatPrice';
import { useCart } from '../../../shared/hooks/useCart';
import { useI18n } from '../../../shared/i18n/I18nProvider';

function IconTag({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 12.2V6.8A3.3 3.3 0 0 1 6.8 3.5h5.4l8.3 8.3a2 2 0 0 1 0 2.8l-5.9 5.9a2 2 0 0 1-2.8 0L3.5 12.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.6 8.6h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PurchasePanel() {
  const {
    product,
    computedPrice,
    selectedSize,
    setSize,
    selectedVariant,
    selectedVariantId,
    imagesForSelectedVariant,
    activeImageId,
    setActiveImage,
    quantity,
  } = useProduct();
  const { addToCart } = useCart();
  const { t } = useI18n();
  const [selectedCity, setSelectedCity] = useState('Riyadh');

  const sizes = selectedVariant?.sizes || product?.variants?.[0]?.sizes || [];
  
  const cities = ['Riyadh', 'Jeddah', 'Dammam'];
  
  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedVariant) return;

    const productTitle = typeof product.title === 'object' 
      ? product.title.en
      : product.title;
    
    addToCart({
      productId: product.id,
      variantId: selectedVariantId,
      size: selectedSize,
      quantity: quantity,
      price: computedPrice,
      title: productTitle,
      image: selectedVariant.hero.src,
      currency: product.currency,
    });
  };

  return (
    <div className="d-flex flex-column" style={{ gap: 18 }}>
      <div className="d-flex align-items-start justify-content-between">
        <h1
          className="m-0"
          style={{
            fontFamily: 'Satoshi Variable, sans-serif',
            fontWeight: 400,
            fontSize: 22,
            lineHeight: '100%',
            letterSpacing: '0%',
            color: '#212121',
            width: 271,
            height: 54,
            opacity: 1,
          }}
        >
          {typeof product.title === 'object' 
            ? product.title.en
            : product.title}
        </h1>
        <div
          style={{
            fontFamily: 'Satoshi Variable, sans-serif',
            fontWeight: 400,
            fontStyle: 'normal',
            fontSize: 22,
            lineHeight: '100%',
            letterSpacing: '0%',
           
            height: 24,
            opacity: 1,
           
          }}
        >
          {formatPrice(computedPrice, product.currency)}
        </div>
      </div>

      <div className="d-flex flex-column" style={{ gap: 10 }}>
        <label className="fw-bold" style={{ fontSize: 14 }}>
          {t('product.size')}
        </label>
        <div className="d-flex flex-wrap" style={{ gap: 10 }}>
          {sizes.map((s) => {
            const active = s === selectedSize;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className="btn"
                style={{
                  width: 52,
                  height: 44,
                  borderRadius: 6,
                  border: '1px solid #d9d9d9',
                  background: active ? '#1f1f1f' : 'white',
                  color: active ? 'white' : '#1f1f1f',
                  fontSize: 14,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.borderColor = '#000';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.borderColor = '#d9d9d9';
                    e.currentTarget.style.transform = 'scale(1)';
                  }
                }}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="btn w-100"
        style={{
          height: 54,
          borderRadius: 6,
          border: '1.5px solid #1f1f1f',
          background: 'white',
          fontWeight: 600,
          fontSize: 18,
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#f8f9fa';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'white';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        {t('product.buyItNow')}
      </button>

      <button
        type="button"
        className="btn w-100"
        disabled={!selectedSize}
        onClick={handleAddToCart}
        style={{
          height: 54,
          borderRadius: 6,
          border: '1.5px solid #1f1f1f',
          background: '#1f1f1f',
          color: 'white',
          fontWeight: 600,
          fontSize: 18,
          opacity: selectedSize ? 1 : 0.6,
          transition: 'all 0.2s ease',
          cursor: selectedSize ? 'pointer' : 'not-allowed',
        }}
        onMouseEnter={(e) => {
          if (selectedSize) {
            e.currentTarget.style.background = '#000';
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
          }
        }}
        onMouseLeave={(e) => {
          if (selectedSize) {
            e.currentTarget.style.background = '#1f1f1f';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }
        }}
        onMouseDown={(e) => {
          if (selectedSize) {
            e.currentTarget.style.transform = 'translateY(0)';
          }
        }}
      >
        {t('product.addToCart')}
      </button>

      <div className="d-flex" style={{ gap: 10 }}>
        {imagesForSelectedVariant?.slice(0, 3).map((img) => {
          const active = img.id === activeImageId;
          return (
            <button
              key={img.id}
              type="button"
              onClick={() => setActiveImage(img.id)}
              className="p-0 border-0 bg-transparent"
              style={{
                width: 150,
                height: 180,
                borderRadius: 8,
                overflow: 'hidden',
                outline: active ? '2px solid #2b74ff' : '1px solid #e6e6e6',
                outlineOffset: 0,
                transition: 'all 0.2s ease',
                transform: active ? 'scale(1.02)' : 'scale(1)',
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
              aria-label="Select product image"
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease',
                }}
              />
            </button>
          );
        })}
      </div>

     

      <div
        className="d-flex align-items-start"
        style={{
          background: '#f6eee7',
          borderRadius: 8,
          padding: 14,
          gap: 10,
        }}
      >
        <div className="mt-1">
          <IconTag />
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.35 }}>
          {t('product.forDiscount')} <span className="fw-semibold">NEW</span>
        </div>
      </div>

      <div
        style={{
          background: '#f5f5f5',
          borderRadius: 10,
          padding: 14,
        }}
      >
        <div
          className="d-flex align-items-center justify-content-between"
          style={{
            background: 'white',
            borderRadius: 10,
            padding: 12,
            border: '1px solid #e6e6e6',
          }}
        >
          <div style={{ fontSize: 14, color: '#333' }}>
            {t('product.deliveryWithin')}
          </div>
          <div className="dropdown">
            <button
              className="btn btn-sm border d-flex align-items-center gap-2"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{
                borderRadius: 8,
                padding: '8px 10px',
                fontSize: 14,
                background: 'white',
              }}
            >
              {selectedCity} <span className="text-muted">▼</span>
            </button>
            <ul className="dropdown-menu">
              {cities.map((city) => (
                <li key={city}>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => handleCityChange(city)}
                    style={{
                      fontWeight: city === selectedCity ? 600 : 400,
                    }}
                  >
                    {city}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            marginTop: 10,
            background: 'white',
            borderRadius: 10,
            padding: 12,
            border: '1px solid #e6e6e6',
            fontSize: 14,
            color: '#333',
          }}
        >
          {t('product.freeReturn')}
        </div>
      </div>

      <div style={{ fontSize: 13 }}>
        <div className="fw-semibold" style={{ marginBottom: 4 }}>
          {t('product.availableIn')}:
        </div>
        <div style={{ color: '#333' }}>
          {t('product.nakheelMall')} - {t('product.location2')} - {t('product.location3')} - {t('product.location4')}
        </div>
      </div>
    </div>
  );
}


