import { useI18n } from '../../i18n/I18nProvider';

export function LanguageSwitcher() {
  const { language, toggleLanguage } = useI18n();

  return (
    <button
      type="button"
      className="btn btn-sm border d-flex align-items-center gap-2"
      onClick={toggleLanguage}
      style={{
        fontSize: 13,
        color: '#333',
        background: 'white',
        borderColor: '#e0e0e0',
        transition: 'all 0.2s ease',
        padding: '6px 12px',
        borderRadius: 8,
        fontWeight: 500,
        minWidth: 70,
        justifyContent: 'center',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#1f1f1f';
        e.currentTarget.style.background = '#f8f9fa';
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#e0e0e0';
        e.currentTarget.style.background = 'white';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      aria-label="Toggle language"
    >
      <span
        style={{
          fontWeight: language === 'ar' ? 700 : 400,
          color: language === 'ar' ? '#1f1f1f' : '#999',
          transition: 'all 0.2s ease',
        }}
      >
        AR
      </span>
      <span style={{ color: '#ddd', fontSize: 12 }}>|</span>
      <span
        style={{
          fontWeight: language === 'en' ? 700 : 400,
          color: language === 'en' ? '#1f1f1f' : '#999',
          transition: 'all 0.2s ease',
        }}
      >
        EN
      </span>
    </button>
  );
}

