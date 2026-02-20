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

function IconThumbsUp() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ width: 'clamp(16px, 4vw, 20px)', height: 'clamp(16px, 4vw, 20px)', color: '#fff', flexShrink: 0 }}>
      <path
        d="M7 10v11M2 12v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2M22 8h-4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 10l3-3V2a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v5l3 3"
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
    <div style={{ background: '#000', color: '#fff' }}>
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className="col-4 border-end border-secondary d-flex align-items-center justify-content-center gap-1 gap-sm-2 py-3">
            <IconReturn />
            <span style={{ fontSize: 'clamp(10px, 2.5vw, 13px)', color: '#fff', whiteSpace: 'nowrap' }}>{t('product.freeReturns')}</span>
          </div>
          <div className="col-4 border-end border-secondary d-flex align-items-center justify-content-center gap-1 gap-sm-2 py-3">
            <IconTruck />
            <span style={{ fontSize: 'clamp(10px, 2.5vw, 13px)', color: '#fff', whiteSpace: 'nowrap' }}>{t('product.fastFreeDelivery')}</span>
          </div>
          <div className="col-4 d-flex align-items-center justify-content-center gap-1 gap-sm-2 py-3">
            <IconThumbsUp />
            <span style={{ fontSize: 'clamp(10px, 2.5vw, 13px)', color: '#fff', whiteSpace: 'nowrap' }}>{t('product.finestFabrics')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

