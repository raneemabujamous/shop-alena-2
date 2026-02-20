import { useI18n } from '../../../shared/i18n/I18nProvider';

function IconReturn() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ width: 'clamp(16px, 4vw, 20px)', height: 'clamp(16px, 4vw, 20px)', color: '#fff', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 12h6M9 12l3-3M9 12l3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconTruck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ width: 'clamp(16px, 4vw, 20px)', height: 'clamp(16px, 4vw, 20px)', color: '#fff', flexShrink: 0 }}>
      <path
        d="M16 3H4v14h12V3ZM20 7h-4v10h4V7ZM8 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM20 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconStar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ width: 'clamp(16px, 4vw, 20px)', height: 'clamp(16px, 4vw, 20px)', color: '#fff', flexShrink: 0 }}>
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BenefitsBar() {
  const { t } = useI18n();

  return (
    <>
      <style>
        {`
          @media (min-width: 768px) {
            .benefits-bar-item {
              border-right: none !important;
            }
          }
        `}
      </style>
      <div style={{ background: '#000', color: '#fff' }}>
        <div className="container-fluid px-0">
          <div className="row g-0">
            <div className="col-4 border-end border-secondary benefits-bar-item d-flex align-items-center justify-content-center gap-1 gap-sm-2 py-3">
              <IconReturn />
              <span style={{ fontSize: 'clamp(10px, 2.5vw, 13px)', color: '#fff', whiteSpace: 'nowrap' }}>{t('product.freeReturns')}</span>
            </div>
            <div className="col-4 border-end border-secondary benefits-bar-item d-flex align-items-center justify-content-center gap-1 gap-sm-2 py-3">
              <IconTruck />
              <span style={{ fontSize: 'clamp(10px, 2.5vw, 13px)', color: '#fff', whiteSpace: 'nowrap' }}>{t('product.fastFreeDelivery')}</span>
            </div>
            <div className="col-4 d-flex align-items-center justify-content-center gap-1 gap-sm-2 py-3">
              <IconStar />
              <span style={{ fontSize: 'clamp(10px, 2.5vw, 13px)', color: '#fff', whiteSpace: 'nowrap' }}>{t('product.finestFabrics')}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

