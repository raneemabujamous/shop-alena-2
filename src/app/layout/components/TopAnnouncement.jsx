import { CurrencyPill } from './CurrencyPill';
import { useI18n } from '../../../shared/i18n/I18nProvider';

function FlagIcon({ country = 'gb' }) {
  if (country === 'sa') {
    return (
      <svg width={20} height={14} viewBox="0 0 20 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <rect width="20" height="14" fill="#006C35" />
        <path d="M10 3.5L8.5 6h3L10 3.5z" fill="#fff" />
        <path d="M8.5 6L10 8.5 11.5 6H8.5z" fill="#fff" />
        <path d="M10 6l-1.5-2.5L10 6z" fill="#fff" />
        <path d="M10 6l1.5 2.5L10 6z" fill="#fff" />
        <path d="M3 7h14" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3 7l2-1.5M3 7l2 1.5" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M17 7l-2-1.5M17 7l-2 1.5" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M9.5 5.5h1v3h-1v-3z" fill="#006C35" />
        <path d="M9.5 5.5l0.5 0.5h-1l0.5-0.5z" fill="#006C35" />
        <path d="M9.5 8.5l0.5-0.5h-1l0.5 0.5z" fill="#006C35" />
      </svg>
    );
  }
  return (
    <svg width={20} height={14} viewBox="0 0 20 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0h20v2.33H0V0z" fill="#fff" />
      <path d="M0 11.67h20V14H0v-2.33z" fill="#fff" />
      <path d="M0 0l20 14M20 0L0 14" stroke="#fff" strokeWidth="1.2" />
      <path d="M0 0l20 14M20 0L0 14" stroke="#C8102E" strokeWidth="0.7" />
      <path d="M10 0v14M0 7h20" stroke="#fff" strokeWidth="2.33" />
      <path d="M10 0v14M0 7h20" stroke="#C8102E" strokeWidth="1.4" />
    </svg>
  );
}

export function TopAnnouncement() {
  const { t } = useI18n();

  return (
    <>
      <style>
        {`
          .top-announcement-wrapper {
            border-bottom: 1px solid #dee2e6;
          }
          @media (max-width: 767.98px) {
            .top-announcement-wrapper {
              border-bottom: none !important;
            }
          }
        `}
      </style>
      <div className="bg-white top-announcement-wrapper">
        <div className="container d-flex align-items-center justify-content-between py-2">
          <div className="d-none d-md-block" style={{ width: 180 }} />
        <div className="text-center flex-grow-1 d-none d-md-block" style={{ fontSize: 13 }}>
          {t('product.forDiscount')} <span className="fw-semibold">NEW!</span>
        </div>
        <div
          className="d-none d-md-flex align-items-center gap-3"
          style={{ width: 180 }}
        >
          <CurrencyPill />
          <div className="dropdown">
            <button
              type="button"
              className="btn btn-sm p-0 border-0 bg-transparent text-body dropdown-toggle d-flex align-items-center gap-1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{
                fontSize: 12,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#000';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = undefined;
              }}
            >
              <FlagIcon country="gb" />
              English
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button
                  className="dropdown-item d-flex align-items-center gap-2 active"
                  type="button"
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  <FlagIcon country="gb" />
                  English
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item d-flex align-items-center gap-2"
                  type="button"
                  style={{
                    fontSize: 12,
                    fontWeight: 400,
                  }}
                >
                  <FlagIcon country="sa" />
                  العربية
                </button>
              </li>
            </ul>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}

