import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nProvider';

function IconChevronRight() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function IconChevronLeft() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

export function Breadcrumb({ items }) {
  if (!items || items.length === 0) return null;

  const SeparatorIcon = IconChevronRight;

  return (
    <nav aria-label="breadcrumb" className="mb-4 d-none d-md-block">
      <ol 
        className="breadcrumb mb-0 d-flex align-items-center flex-wrap" 
        style={{ 
          fontSize: 14,
          flexDirection: 'row',
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li
              key={index}
              className={`breadcrumb-item ${isLast ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              {isLast ? (
                <span style={{ color: '#333' }}>{item.label}</span>
              ) : (
                <Link
                  to={item.to}
                  className="text-decoration-none"
                  style={{ color: '#666' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#000';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#666';
                  }}
                >
                  {item.label}
                </Link>
              )}
              {!isLast && (
                <span className="mx-2 d-flex align-items-center" style={{ color: '#999' }}>
                  <SeparatorIcon />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}


