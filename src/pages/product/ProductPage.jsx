import { ProductProvider } from '../../features/product/context/ProductProvider';
import { productMock } from '../../features/product/api/product.mock';
import { ProductGallery } from '../../features/product/components/ProductGallery';
import { PurchasePanel } from '../../features/product/components/PurchasePanel';
import { ProductDetails } from '../../features/product/components/ProductDetails';
import { AddToCartBar } from '../../features/product/components/AddToCartBar';
import { RelatedProducts } from '../../features/product/components/RelatedProducts';
import { ProductReviews } from '../../features/product/components/ProductReviews';
import { Seo } from '../../shared/components/seo/Seo';
import { Breadcrumb } from '../../shared/components/ui/Breadcrumb';
import { useI18n } from '../../shared/i18n/I18nProvider';

function getStructuredData(product) {
  const averageRating =
    product.reviews && product.reviews.length > 0
      ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
      : 0;
  const reviewCount = product.reviews?.length || 0;
  const productTitle = typeof product.title === 'object' 
    ? product.title.en
    : product.title;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productTitle,
    description: typeof product.details.description === 'object' 
      ? product.details.description.en
      : product.details.description,
    image: product.variants[0]?.hero?.src,
    brand: {
      '@type': 'Brand',
      name: 'Shop Aleena',
    },
    offers: {
      '@type': 'Offer',
      url: typeof window !== 'undefined' ? window.location.href : '',
      priceCurrency: product.currency,
      price: product.basePrice,
      availability: 'https://schema.org/InStock',
      priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    aggregateRating:
      reviewCount > 0
        ? {
            '@type': 'AggregateRating',
            ratingValue: averageRating.toFixed(1),
            reviewCount: reviewCount,
            bestRating: '5',
            worstRating: '1',
          }
        : undefined,
    review:
      product.reviews?.map((review) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: review.author,
        },
        datePublished: review.date,
        reviewBody: review.comment,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: review.rating,
          bestRating: '5',
          worstRating: '1',
        },
      })) || [],
  };
}

export function ProductPage() {
  const { t } = useI18n();
  const productTitle = typeof productMock.title === 'object' 
    ? productMock.title.en
    : productMock.title;
  
  const breadcrumbItems = [
    { label: t('common.home'), to: '/' },
    { label: t('nav.dresses'), to: '/product' },
    { label: productTitle },
  ];

  const structuredData = getStructuredData(productMock);
  const productImage = productMock.variants[0]?.hero?.src || '';
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const productDescription = typeof productMock.details.description === 'object' 
    ? productMock.details.description.en
    : productMock.details.description;

  return (
    <ProductProvider product={productMock}>
      <Seo
        title={productTitle}
        description={productDescription}
        image={productImage}
        url={currentUrl}
        type="product"
        structuredData={structuredData}
      />
      <style>
        {`
          @media (max-width: 991.98px) {
            .purchase-panel-wrapper {
              margin-top: 20px !important;
            }
          }
        `}
      </style>
      <div className="container px-0 px-md-3 py-0 py-md-4">
        <div className="px-3 px-md-0">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <div className="row g-0 g-md-5 mb-5">
          <div className="col-12 col-lg-6">
            <ProductGallery />
          </div>
          <div className="col-12 col-lg-5 px-3 px-md-3 purchase-panel-wrapper">
            <PurchasePanel />
          </div>
        </div>
        <div className="mb-5 px-3 px-md-0">
          <ProductDetails />
        </div>
        <div className="mb-5 px-3 px-md-0">
          <ProductReviews
            reviews={productMock.reviews || []}
            averageRating={
              productMock.reviews && productMock.reviews.length > 0
                ? productMock.reviews.reduce((sum, r) => sum + r.rating, 0) / productMock.reviews.length
                : 0
            }
            totalReviews={productMock.reviews?.length || 0}
          />
        </div>
        <div className="px-3 px-md-0">
          <RelatedProducts related={productMock.related} />
        </div>
      </div>
      <AddToCartBar />
    </ProductProvider>
  );
}

