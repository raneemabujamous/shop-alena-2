import { useI18n } from '../../../shared/i18n/I18nProvider';

function SaudiFlag() {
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

function IconChevron({ isRTL = false }) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        transform: isRTL ? 'scaleX(-1)' : 'none',
      }}
    >
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CurrencyPill() {
  const { language } = useI18n();
  const isRTL = language === 'ar';

  return (
    <button
      type="button"
      className="btn p-0 border-0 d-flex align-items-center"
      style={{
        height: 44,
        padding: '0 12px',
        borderRadius: 12,
        background: 'white',
        border: '1px solid #E9E9E9',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        gap: 10,
      }}
    >
      <div
        className="d-flex align-items-center justify-content-center"
        style={{
          width: 46,
          height: 30,
          borderRadius: 8,
          background: '#006C35',
        }}
      >
        <SaudiFlag />
      </div>
      <span
        style={{
          fontSize: 22,
          fontWeight: 500,
          color: '#1f1f1f',
        }}
      >
        SAR
      </span>
      <IconChevron isRTL={isRTL} />
    </button>
  );
}
