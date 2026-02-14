import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchProducts } from '../../features/product/api/products.mock';
import { formatPrice } from '../../features/product/utils/formatPrice';
import { Seo } from '../../shared/components/seo/Seo';
import { Breadcrumb } from '../../shared/components/ui/Breadcrumb';
import { useI18n } from '../../shared/i18n/I18nProvider';

function ProductCard({ product }) {
  return (
    <Link
      to={`/product?id=${product.id}`}
      className="text-decoration-none text-dark"
      style={{
        display: 'block',
        transition: 'transform 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div className="border rounded overflow-hidden bg-white h-100">
        <div className="position-relative" style={{ paddingTop: '125%' }}>
          <img
            src={product.image}
            alt={product.title}
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
            }}
            loading="lazy"
            decoding="async"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          />
        </div>
        <div className="p-3">
          <div className="mb-2">
            <span
              className="badge"
              style={{
                background: '#f0f0f0',
                color: '#666',
                fontSize: 11,
                fontWeight: 500,
              }}
            >
              {product.category}
            </span>
          </div>
          <h6
            className="mb-2 fw-semibold"
            style={{
              fontSize: 15,
              lineHeight: 1.4,
              minHeight: '42px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.title}
          </h6>
          <div className="fw-bold" style={{ fontSize: 18, color: '#1f1f1f' }}>
            {formatPrice(product.basePrice, product.currency)}
          </div>
        </div>
      </div>
    </Link>
  );
}

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useI18n();
  const query = searchParams.get('search') || '';

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const searchResults = searchProducts(query);
      setResults(searchResults);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const breadcrumbItems = [
    { label: t('common.home'), to: '/' },
    { label: t('search.searchResults'), to: `/search?search=${encodeURIComponent(query)}` },
  ];

  return (
    <>
      <Seo
        title={query ? `Search: ${query} | Shop Aleena` : 'Search | Shop Aleena'}
        description={`Search results for "${query}"`}
      />
      <div className="container py-5">
        <Breadcrumb items={breadcrumbItems} />

        <div className="mb-5">
          <div className="d-flex align-items-center gap-3 mb-3">
            <div className="flex-grow-1">
          <h1 className="mb-2 fw-bold" style={{ fontSize: 32, letterSpacing: '-0.02em' }}>
            {query ? (
              <>
                {t('search.searchResults')} {' '}
                <span style={{ color: '#d14b3a' }}>"{query}"</span>
              </>
            ) : (
              t('search.allProducts')
            )}
          </h1>
          <p className="text-muted mb-0" style={{ fontSize: 15 }}>
            {isLoading ? (
              <span className="d-inline-flex align-items-center gap-2">
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                {t('search.searching')}
              </span>
            ) : (
              <>
                {t('search.found')} <strong>{results.length}</strong> {results.length === 1 ? t('search.product') : t('search.products')}
              </>
            )}
          </p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="d-flex justify-content-center align-items-center py-5">
            <div className="text-center">
              <div className="spinner-border text-secondary mb-3" role="status" style={{ width: 48, height: 48 }}>
                <span className="visually-hidden">{t('common.loading')}</span>
              </div>
              <p className="text-muted mb-0" style={{ fontSize: 14 }}>{t('search.searching')}</p>
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="row g-4">
            {results.map((product) => (
              <div key={product.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="text-center py-5 px-4 border rounded"
            style={{
              background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)',
              borderColor: '#e6e6e6',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            <div className="mb-4" style={{ fontSize: 64 }}>🔍</div>
            <h3 className="mb-3 fw-semibold" style={{ fontSize: 24, color: '#1f1f1f' }}>
              {t('search.noProductsFound')}
            </h3>
            <p className="text-muted mb-4" style={{ fontSize: 15, lineHeight: 1.6 }}>
              {t('search.noProductsMatching')} <strong>"{query}"</strong>. {t('search.tryDifferentKeywords')}
            </p>
            <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
              <span className="badge" style={{ background: '#f0f0f0', color: '#666', padding: '6px 12px', fontSize: 12 }}>
                Try: "dress"
              </span>
              <span className="badge" style={{ background: '#f0f0f0', color: '#666', padding: '6px 12px', fontSize: 12 }}>
                Try: "white"
              </span>
              <span className="badge" style={{ background: '#f0f0f0', color: '#666', padding: '6px 12px', fontSize: 12 }}>
                Try: "elegant"
              </span>
            </div>
            <Link
              to="/product"
              className="btn btn-dark"
              style={{
                borderRadius: 12,
                padding: '12px 32px',
                fontSize: 15,
                fontWeight: 600,
                boxShadow: '0 4px 12px rgba(31, 31, 31, 0.15)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(31, 31, 31, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(31, 31, 31, 0.15)';
              }}
            >
              {t('search.browseAllProducts')}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

