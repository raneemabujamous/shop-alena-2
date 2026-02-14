import { Link } from 'react-router-dom';
import { useCart } from '../../shared/hooks/useCart';
import { formatPrice } from '../../features/product/utils/formatPrice';
import { Seo } from '../../shared/components/seo/Seo';
import { Breadcrumb } from '../../shared/components/ui/Breadcrumb';
import { useI18n } from '../../shared/i18n/I18nProvider';

function IconTrash() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconChevronLeft() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

export function CartPage() {
  const { cart, removeFromCart, updateQuantity, getTotalItems, clearCart } = useCart();
  const { t } = useI18n();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 400 ? 0 : 50;
  const total = subtotal + shipping;

  const handleQuantityChange = (itemId, newQuantity) => {
    updateQuantity(itemId, parseInt(newQuantity, 10));
  };

  const breadcrumbItems = [
    { label: t('common.home'), to: '/' },
    { label: t('cart.shoppingCart') },
  ];

  if (cart.length === 0) {
    return (
      <>
        <Seo title={`${t('cart.shoppingCart')} | Shop Aleena`} description={t('cart.shoppingCart')} />
        <div className="container py-5">
          <Breadcrumb items={breadcrumbItems} />
          <div className="text-center py-5">
            <h1 className="mb-4 fw-bold">{t('cart.emptyCart')}</h1>
            <p className="text-muted mb-4">Add some items to your cart to get started.</p>
            <Link
              to="/product"
              className="btn btn-dark"
              style={{
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {t('cart.continueShopping')}
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo title="Shopping Cart | Shop Aleena" description="Your shopping cart" />
      <div className="container py-5">
        <Breadcrumb items={breadcrumbItems} />
        <div className="d-flex align-items-center gap-3 mb-4">
          <Link
            to="/product"
            className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2"
            style={{ transition: 'all 0.2s ease' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateX(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <IconChevronLeft />
            {t('cart.continueShopping')}
          </Link>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
              <h1 className="h3 mb-0 fw-bold" style={{ fontSize: 'clamp(20px, 4vw, 28px)' }}>
                {t('cart.shoppingCart')} ({getTotalItems()})
              </h1>
              {cart.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger flex-shrink-0"
                  onClick={clearCart}
                  style={{ fontSize: 'clamp(12px, 2.5vw, 14px)' }}
                >
                  Clear Cart
                </button>
              )}
            </div>

            <div className="d-flex flex-column gap-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="border rounded p-3"
                  style={{
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div className="d-flex flex-column flex-sm-row gap-3">
                    <div
                      className="flex-shrink-0"
                      style={{
                        width: '100%',
                        maxWidth: 120,
                        height: 'clamp(120px, 25vw, 150px)',
                        borderRadius: 8,
                        overflow: 'hidden',
                        margin: '0 auto',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </div>

                    <div className="flex-grow-1 d-flex flex-column justify-content-between min-w-0">
                      <div>
                        <h5 className="mb-2 fw-bold" style={{ fontSize: 'clamp(14px, 3vw, 16px)' }}>
                          {item.title}
                        </h5>
                        <div className="d-flex flex-column gap-1 mb-2" style={{ fontSize: 'clamp(12px, 2.5vw, 14px)' }}>
                          <div>
                            <span className="text-muted">{t('product.size')}: </span>
                            <span className="fw-semibold">{item.size}</span>
                          </div>
                          <div>
                            <span className="text-muted">Price: </span>
                            <span className="fw-bold">
                              {formatPrice(item.price, item.currency)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-2 mt-3">
                        <div className="d-flex align-items-center gap-2 flex-shrink-0">
                          <label className="mb-0" style={{ fontSize: 'clamp(12px, 2.5vw, 14px)', whiteSpace: 'nowrap' }}>
                            {t('cart.quantity')}:
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleQuantityChange(item.id, e.target.value)
                            }
                            className="form-control form-control-sm"
                            style={{ width: 70, textAlign: 'center', flexShrink: 0 }}
                          />
                        </div>

                        <div className="d-flex align-items-center gap-2 gap-md-3 w-100 w-md-auto justify-content-between justify-content-md-end">
                          <div className="text-end text-md-end">
                            <div className="text-muted small" style={{ fontSize: 'clamp(11px, 2vw, 12px)' }}>
                              {t('cart.subtotal')}
                            </div>
                            <div className="fw-bold" style={{ fontSize: 'clamp(16px, 3.5vw, 18px)' }}>
                              {formatPrice(item.price * item.quantity, item.currency)}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center flex-shrink-0"
                            onClick={() => removeFromCart(item.id)}
                            style={{
                              width: 'clamp(32px, 7vw, 36px)',
                              height: 'clamp(32px, 7vw, 36px)',
                              borderRadius: '50%',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.1)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                            }}
                            aria-label={t('cart.remove')}
                          >
                            <IconTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div
              className="border rounded p-3 p-md-4"
              style={{
                position: 'sticky',
                top: 20,
              }}
            >
              <h3 className="h5 fw-bold mb-4" style={{ fontSize: 'clamp(18px, 3.5vw, 20px)' }}>
                {t('cart.orderSummary')}
              </h3>

              <div className="d-flex flex-column gap-3 mb-4">
                <div className="d-flex justify-content-between">
                  <span style={{ fontSize: 'clamp(13px, 2.5vw, 14px)' }}>{t('cart.subtotal')}</span>
                  <span className="fw-semibold" style={{ fontSize: 'clamp(13px, 2.5vw, 14px)' }}>
                    {formatPrice(subtotal, cart[0]?.currency || 'SAR')}
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span style={{ fontSize: 'clamp(13px, 2.5vw, 14px)' }}>{t('cart.shipping')}</span>
                  <span className="fw-semibold" style={{ fontSize: 'clamp(13px, 2.5vw, 14px)' }}>
                    {shipping === 0 ? (
                      <span className="text-success">{t('cart.free')}</span>
                    ) : (
                      formatPrice(shipping, cart[0]?.currency || 'SAR')
                    )}
                  </span>
                </div>
                {subtotal < 400 && (
                  <div className="alert alert-info py-2 mb-0" style={{ fontSize: 'clamp(11px, 2vw, 12px)' }}>
                    Add {formatPrice(400 - subtotal, cart[0]?.currency || 'SAR')} more for
                    free shipping
                  </div>
                )}
                <div className="border-top pt-3 d-flex justify-content-between">
                  <span className="fw-bold" style={{ fontSize: 'clamp(16px, 3.5vw, 18px)' }}>
                    {t('cart.total')}
                  </span>
                  <span className="fw-bold" style={{ fontSize: 'clamp(16px, 3.5vw, 18px)' }}>
                    {formatPrice(total, cart[0]?.currency || 'SAR')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-dark w-100 mb-3"
                style={{
                  height: 'clamp(48px, 10vw, 54px)',
                  fontSize: 'clamp(15px, 3vw, 18px)',
                  fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {t('cart.proceedToCheckout')}
              </button>

              <Link
                to="/product"
                className="btn btn-outline-dark w-100"
                style={{
                  height: 'clamp(44px, 9vw, 48px)',
                  fontSize: 'clamp(14px, 2.8vw, 16px)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {t('cart.continueShopping')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


