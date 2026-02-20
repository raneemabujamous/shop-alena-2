import { useState, useEffect } from 'react';
import { useProduct } from '../hooks/useProduct';
import { useI18n } from '../../../shared/i18n/I18nProvider';

function IconStar({ filled = false, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function StarRating({ rating, onRatingChange, interactive = false }) {
  return (
    <div className="d-flex align-items-center" style={{ gap: 4, flexWrap: 'wrap' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="btn p-0 border-0 bg-transparent flex-shrink-0"
          onClick={() => interactive && onRatingChange && onRatingChange(star)}
          disabled={!interactive}
          style={{
            color: star <= rating ? '#ffc107' : '#e0e0e0',
            cursor: interactive ? 'pointer' : 'default',
            padding: 0,
            lineHeight: 1,
            minWidth: 'auto',
            width: 'auto',
            height: 'auto',
          }}
          onMouseEnter={(e) => {
            if (interactive) {
              const hoverRating = parseInt(e.currentTarget.getAttribute('data-star'));
              const stars = e.currentTarget.parentElement.querySelectorAll('button');
              stars.forEach((s, idx) => {
                if (idx + 1 <= hoverRating) {
                  s.style.color = '#ffc107';
                } else {
                  s.style.color = '#e0e0e0';
                }
              });
            }
          }}
          onMouseLeave={(e) => {
            if (interactive) {
              const stars = e.currentTarget.parentElement.querySelectorAll('button');
              stars.forEach((s, idx) => {
                if (idx + 1 <= rating) {
                  s.style.color = '#ffc107';
                } else {
                  s.style.color = '#e0e0e0';
                }
              });
            }
          }}
          data-star={star}
        >
          <IconStar filled={star <= rating} size={18} />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  const { t } = useI18n();
  const colors = [
    'linear-gradient(135deg, #d14b3a 0%, #ff6b5a 100%)',
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  ];
  const colorIndex = review.author.charCodeAt(0) % colors.length;
  const avatarColor = colors[colorIndex];

  return (
    <div
      className="border rounded p-4 mb-4"
      style={{
        borderColor: '#e8e8e8',
        background: '#ffffff',
        transition: 'all 0.3s ease',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#d0d0d0';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#e8e8e8';
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div className="d-flex flex-column flex-sm-row align-items-start justify-content-between mb-3 gap-2">
        <div className="flex-grow-1 w-100">
          <div className="d-flex align-items-center gap-3 mb-2">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
              style={{
                width: 48,
                height: 48,
                background: avatarColor,
                fontSize: 18,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
              }}
            >
              {review.author.charAt(0).toUpperCase()}
            </div>
            <div className="flex-grow-1 min-w-0">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                <div className="fw-semibold" style={{ fontSize: 16, color: '#1f1f1f' }}>
                  {review.author}
                </div>
                {review.verified && (
                  <span
                    className="badge d-flex align-items-center gap-1 flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)',
                      color: '#155724',
                      fontSize: 10,
                      padding: '3px 8px',
                      borderRadius: 12,
                      fontWeight: 600,
                    }}
                  >
                    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {t('reviews.verifiedPurchase')}
                  </span>
                )}
              </div>
              <div className="text-muted" style={{ fontSize: 13 }}>
                {typeof review.date === 'object' 
                  ? review.date.en
                  : review.date}
              </div>
            </div>
          </div>
        </div>
        <div className="w-100 w-sm-auto flex-shrink-0">
          <StarRating rating={review.rating} />
        </div>
      </div>
      {review.size && (
        <div className="mb-3">
          <span
            className="badge"
            style={{
              background: '#f0f0f0',
              color: '#666',
              fontSize: 12,
              padding: '5px 10px',
              borderRadius: 6,
              fontWeight: 500,
            }}
          >
            {t('product.size')}: {review.size}
          </span>
        </div>
      )}
      <p className="mb-0" style={{ fontSize: 15, lineHeight: 1.7, color: '#444' }}>
        {review.comment}
      </p>
    </div>
  );
}

const REVIEWS_STORAGE_KEY = 'shopaleena_product_reviews';

function loadReviewsFromStorage(productId) {
  try {
    const stored = localStorage.getItem(`${REVIEWS_STORAGE_KEY}_${productId}`);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveReviewsToStorage(productId, reviews) {
  try {
    localStorage.setItem(`${REVIEWS_STORAGE_KEY}_${productId}`, JSON.stringify(reviews));
  } catch {
    console.error('Failed to save reviews to localStorage');
  }
}

export function ProductReviews({ reviews: initialReviews = [], averageRating: initialAverageRating = 0, totalReviews: initialTotalReviews = 0 }) {
  const { product } = useProduct();
  const { t } = useI18n();
  const [showForm, setShowForm] = useState(false);
  const [reviews, setReviews] = useState(() => {
    const savedReviews = product?.id ? loadReviewsFromStorage(product.id) : [];
    return [...initialReviews, ...savedReviews];
  });
  const [formData, setFormData] = useState({
    rating: 0,
    comment: '',
    author: '',
    size: '',
  });
  const [errors, setErrors] = useState({
    rating: '',
    author: '',
    comment: '',
  });

  useEffect(() => {
    if (product?.id) {
      const savedReviews = loadReviewsFromStorage(product.id);
      setReviews([...initialReviews, ...savedReviews]);
    }
  }, [product?.id, initialReviews]);

  useEffect(() => {
    if (product?.id && reviews.length > initialReviews.length) {
      const newReviews = reviews.filter((r) => !initialReviews.some((ir) => ir.id === r.id));
      if (newReviews.length > 0) {
        saveReviewsToStorage(product.id, newReviews);
      }
    }
  }, [reviews, product?.id, initialReviews]);

  const validateForm = () => {
    const newErrors = {
      rating: '',
      author: '',
      comment: '',
    };

    if (formData.rating === 0) {
      newErrors.rating = t('reviews.ratingRequired');
    }

    if (!formData.author.trim()) {
      newErrors.author = t('reviews.nameRequired');
    } else if (formData.author.trim().length < 2) {
      newErrors.author = t('reviews.nameMinLength');
    }

    if (!formData.comment.trim()) {
      newErrors.comment = t('reviews.commentRequired');
    } else if (formData.comment.trim().length < 10) {
      newErrors.comment = t('reviews.commentMinLength');
    }

    setErrors(newErrors);
    return !newErrors.rating && !newErrors.author && !newErrors.comment;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      author: formData.author.trim(),
      rating: formData.rating,
      comment: formData.comment.trim(),
      date: t('reviews.justNow'),
      size: formData.size || undefined,
      verified: false,
    };

    setReviews((prevReviews) => {
      const updated = [newReview, ...prevReviews];
      if (product?.id) {
        const savedReviews = loadReviewsFromStorage(product.id);
        saveReviewsToStorage(product.id, [newReview, ...savedReviews]);
      }
      return updated;
    });
    setFormData({ rating: 0, comment: '', author: '', size: '' });
    setErrors({ rating: '', author: '', comment: '' });
    setShowForm(false);
  };

  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
      : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    return { star, count, percentage };
  });

  return (
    <div className="py-4">
      <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-5">
        <div className="flex-grow-1 w-100">
          <h3 className="mb-3 fw-bold text-center" style={{ fontSize: 28, letterSpacing: '-0.02em' }}>
            {t('reviews.customerReviews')}
          </h3>
          <div className="d-flex flex-wrap align-items-center gap-4">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                style={{
                  width: 64,
                  height: 64,
                  background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
                  boxShadow: '0 4px 12px rgba(255, 193, 7, 0.3)',
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 700, color: '#fff' }}>
                  {averageRating.toFixed(1)}
                </span>
              </div>
              <div className="min-w-0">
                <div className="mb-1">
                  <StarRating rating={Math.round(averageRating)} />
                </div>
                <div>
                  <span className="text-muted" style={{ fontSize: 14 }}>
                    {t('reviews.basedOn')} <strong>{totalReviews}</strong> {totalReviews === 1 ? t('reviews.review') : t('reviews.reviews')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="btn flex-shrink-0"
          onClick={() => setShowForm(!showForm)}
          style={{
            borderRadius: 12,
            padding: '12px 28px',
            fontSize: 15,
            fontWeight: 600,
            background: '#1f1f1f',
            color: 'white',
            border: 'none',
            boxShadow: '0 4px 12px rgba(31, 31, 31, 0.15)',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#000';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(31, 31, 31, 0.25)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#1f1f1f';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(31, 31, 31, 0.15)';
          }}
        >
          {t('reviews.writeReview')}
        </button>
      </div>

      {showForm && (
        <div
          className="mb-5 p-5 border rounded"
          style={{
            background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)',
            borderColor: '#e0e0e0',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
          }}
        >
          <h5 className="mb-4 fw-semibold" style={{ fontSize: 20, color: '#1f1f1f' }}>
            {t('reviews.writeReview')}
          </h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label fw-semibold mb-3" style={{ fontSize: 14, color: '#333' }}>
                {t('reviews.yourRating')}
              </label>
              <div style={{ padding: '12px', background: '#f8f9fa', borderRadius: 12 }}>
                <StarRating
                  rating={formData.rating}
                  onRatingChange={(rating) => {
                    setFormData({ ...formData, rating });
                    if (errors.rating) {
                      setErrors({ ...errors, rating: '' });
                    }
                  }}
                  interactive
                />
              </div>
              {errors.rating && (
                <div className="text-danger mt-2" style={{ fontSize: 13 }}>
                  {errors.rating}
                </div>
              )}
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold mb-2" style={{ fontSize: 14, color: '#333' }}>
                {t('reviews.yourName')}
              </label>
              <input
                type="text"
                className="form-control"
                value={formData.author}
                onChange={(e) => {
                  setFormData({ ...formData, author: e.target.value });
                  if (errors.author) {
                    setErrors({ ...errors, author: '' });
                  }
                }}
                placeholder={t('reviews.enterName')}
                style={{
                  borderRadius: 10,
                  border: errors.author ? '2px solid #dc3545' : '2px solid #e0e0e0',
                  padding: '12px 16px',
                  fontSize: 15,
                  transition: 'all 0.2s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = errors.author ? '#dc3545' : '#1f1f1f';
                  e.currentTarget.style.boxShadow = errors.author 
                    ? '0 0 0 3px rgba(220, 53, 69, 0.1)' 
                    : '0 0 0 3px rgba(31, 31, 31, 0.05)';
                }}
                onBlur={(e) => {
                  if (formData.author.trim() && formData.author.trim().length < 2) {
                    setErrors({ ...errors, author: t('reviews.nameMinLength') });
                  }
                  e.currentTarget.style.borderColor = errors.author ? '#dc3545' : '#e0e0e0';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                required
              />
              {errors.author && (
                <div className="text-danger mt-2" style={{ fontSize: 13 }}>
                  {errors.author}
                </div>
              )}
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold mb-2" style={{ fontSize: 14, color: '#333' }}>
                {t('reviews.sizePurchased')}
              </label>
              <select
                className="form-select"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                style={{
                  borderRadius: 10,
                  border: '2px solid #e0e0e0',
                  padding: '12px 16px',
                  fontSize: 15,
                  transition: 'all 0.2s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#1f1f1f';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(31, 31, 31, 0.05)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <option value="">{t('reviews.selectSize')}</option>
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold mb-2" style={{ fontSize: 14, color: '#333' }}>
                {t('reviews.yourReview')}
              </label>
              <textarea
                className="form-control"
                rows={5}
                value={formData.comment}
                onChange={(e) => {
                  setFormData({ ...formData, comment: e.target.value });
                  if (errors.comment) {
                    setErrors({ ...errors, comment: '' });
                  }
                }}
                placeholder={t('reviews.shareExperience')}
                style={{
                  borderRadius: 10,
                  border: errors.comment ? '2px solid #dc3545' : '2px solid #e0e0e0',
                  padding: '12px 16px',
                  fontSize: 15,
                  transition: 'all 0.2s ease',
                  resize: 'vertical',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = errors.comment ? '#dc3545' : '#1f1f1f';
                  e.currentTarget.style.boxShadow = errors.comment 
                    ? '0 0 0 3px rgba(220, 53, 69, 0.1)' 
                    : '0 0 0 3px rgba(31, 31, 31, 0.05)';
                }}
                onBlur={(e) => {
                  if (formData.comment.trim() && formData.comment.trim().length < 10) {
                    setErrors({ ...errors, comment: t('reviews.commentMinLength') });
                  }
                  e.currentTarget.style.borderColor = errors.comment ? '#dc3545' : '#e0e0e0';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                required
              />
              {errors.comment && (
                <div className="text-danger mt-2" style={{ fontSize: 13 }}>
                  {errors.comment}
                </div>
              )}
            </div>
            <div className="d-flex gap-3">
              <button
                type="submit"
                className="btn"
                style={{
                  borderRadius: 10,
                  padding: '12px 28px',
                  fontSize: 15,
                  fontWeight: 600,
                  background: '#1f1f1f',
                  color: 'white',
                  border: 'none',
                  boxShadow: '0 4px 12px rgba(31, 31, 31, 0.15)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#000';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(31, 31, 31, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#1f1f1f';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(31, 31, 31, 0.15)';
                }}
              >
                {t('reviews.submitReview')}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ rating: 0, comment: '', author: '', size: '' });
                  setErrors({ rating: '', author: '', comment: '' });
                }}
                style={{
                  borderRadius: 10,
                  padding: '12px 28px',
                  fontSize: 15,
                  fontWeight: 500,
                  background: 'transparent',
                  color: '#666',
                  border: '2px solid #e0e0e0',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#999';
                  e.currentTarget.style.color = '#333';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.color = '#666';
                }}
              >
                {t('common.cancel')}
              </button>
            </div>
          </form>
        </div>
      )}

      {totalReviews > 0 && (
        <div className="row mb-4">
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <div className="border rounded p-4" style={{ background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)', borderColor: '#e8e8e8', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }}>
              <div className="mb-3">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <span className="small">5 {t('reviews.stars')}</span>
                  <span className="small text-muted">{ratingDistribution[0].count}</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                  <div
                    className="progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: `${ratingDistribution[0].percentage}%` }}
                  />
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <span className="small">4 {t('reviews.stars')}</span>
                  <span className="small text-muted">{ratingDistribution[1].count}</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                  <div
                    className="progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: `${ratingDistribution[1].percentage}%` }}
                  />
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <span className="small">3 {t('reviews.stars')}</span>
                  <span className="small text-muted">{ratingDistribution[2].count}</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                  <div
                    className="progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: `${ratingDistribution[2].percentage}%` }}
                  />
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <span className="small">2 {t('reviews.stars')}</span>
                  <span className="small text-muted">{ratingDistribution[3].count}</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                  <div
                    className="progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: `${ratingDistribution[3].percentage}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <span className="small">1 {t('reviews.star')}</span>
                  <span className="small text-muted">{ratingDistribution[4].count}</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                  <div
                    className="progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: `${ratingDistribution[4].percentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-8">
            <div
              className="reviews-scroll-container border rounded p-4"
              style={{
                maxHeight: '600px',
                overflowY: 'auto',
                background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)',
                borderColor: '#e8e8e8',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
              }}
            >
              {reviews.map((review, index) => (
                <ReviewCard key={index} review={review} />
              ))}
            </div>
          </div>
        </div>
      )}

      {totalReviews === 0 && (
        <div
          className="text-center py-5 border rounded"
          style={{
            background: '#fafafa',
            borderColor: '#e6e6e6',
          }}
        >
          <p className="text-muted mb-3" style={{ fontSize: 16 }}>
            {t('reviews.noReviews')}
          </p>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => setShowForm(true)}
            style={{
              borderRadius: 8,
              padding: '10px 24px',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {t('reviews.writeFirstReview')}
          </button>
        </div>
      )}
    </div>
  );
}

