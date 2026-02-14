import { useProduct } from '../hooks/useProduct';
import { formatPrice } from '../utils/formatPrice';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';
import { useCart } from '../../../shared/hooks/useCart';
import { useI18n } from '../../../shared/i18n/I18nProvider';

export function AddToCartBar() {
  const {
    product,
    computedPrice,
    selectedSize,
    quantity,
    selectedVariantId,
    selectedVariant,
  } = useProduct();
  const { addToCart } = useCart();
  const { t } = useI18n();
  const isSmallScreen = useMediaQuery('(max-width: 767px)');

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

  if (!isSmallScreen) return null;

  return (
    <div
      className="bg-white border-top p-3 position-fixed bottom-0 start-0 end-0"
      style={{ zIndex: 1000 }}
    >
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <div className="fw-bold">{formatPrice(computedPrice, product.currency)}</div>
            {selectedSize && (
              <small className="text-muted">{t('product.size')}: {selectedSize}</small>
            )}
          </div>
          <button
            className="btn btn-primary"
            disabled={!selectedSize}
            onClick={handleAddToCart}
            style={{
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (selectedSize) {
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {t('product.addToCart')}
          </button>
        </div>
      </div>
    </div>
  );
}


