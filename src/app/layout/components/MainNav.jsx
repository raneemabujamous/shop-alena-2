import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clsx } from '../../../shared/lib/clsx';
import { IconSearch, IconCart } from '../../../shared/components/ui/icons';
import { useCart } from '../../../shared/hooks/useCart';
import { useI18n } from '../../../shared/i18n/I18nProvider';

function getNavLinks(t) {
  return [
    { label: t('nav.dresses'), to: '/product', key: 'dresses' },
    { label: t('nav.tops'), to: '/product', key: 'tops' },
    { label: t('nav.occasionDresses'), to: '/product', key: 'occasionDresses' },
    { label: t('nav.kidsCollection'), to: '/product', key: 'kidsCollection' },
    { label: t('nav.aleenaHome'), to: '/product', key: 'aleenaHome' },
    { label: t('nav.shopAll'), to: '/product', active: true, key: 'shopAll' },
  ];
}

const LINK_BASE_CLASS = 'text-decoration-none text-body';

function NavLink({ to, label, active, className, ...props }) {
  return (
    <Link
      to={to}
      className={clsx(LINK_BASE_CLASS, className)}
      style={{
        fontSize: 12,
        color: active ? '#d14b3a' : undefined,
      }}
      {...props}
    >
      {label}
    </Link>
  );
}

function Logo() {
  return (
    <div className="flex-grow-1 d-flex justify-content-center position-absolute start-50 translate-middle-x" style={{ width: 'auto' }}>
      <Link
        to="/"
        className="text-decoration-none text-dark"
        style={{
          fontSize: 28,
          letterSpacing: 0.4,
          fontFamily:
            'ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif',
          fontWeight: 600,
        }}
      >
        Aleena
      </Link>
    </div>
  );
}

function DesktopNav() {
  const { t } = useI18n();
  const navLinks = getNavLinks(t);

  return (
    <nav className="d-none d-lg-flex align-items-center gap-3" style={{ marginLeft: -10 }}>
      {navLinks.map((link) => {
        const { key, ...linkProps } = link;
        return <NavLink key={key} {...linkProps} />;
      })}
    </nav>
  );
}

function MobileNavTrigger() {
  return (
    <button
      className="btn btn-sm border rounded-2 px-2"
      type="button"
      data-bs-toggle="offcanvas"
      data-bs-target="#mobileMenu"
      aria-controls="mobileMenu"
    >
      ☰
    </button>
  );
}

function MobileActions() {
  const { getTotalItems } = useCart();
  const { t } = useI18n();
  const totalItems = getTotalItems();

  return (
    <div className="d-flex align-items-center gap-3" >
      <Link
        to="/product"
        className="btn p-0 border-0 bg-transparent text-body d-flex align-items-center"
        aria-label={t('common.account')}
      >
        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </Link>
      <Link
        to="/cart"
        className="btn p-0 border-0 bg-transparent text-body position-relative d-flex align-items-center"
        aria-label={t('common.cart')}
      >
        <IconCart />
        {totalItems > 0 && (
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{
              fontSize: 10,
              padding: '2px 5px',
              minWidth: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        )}
      </Link>
    </div>
  );
}

function DesktopActions({ onSearchClick }) {
  const { getTotalItems } = useCart();
  const { t } = useI18n();
  const totalItems = getTotalItems();

  return (
    <div className="d-none d-lg-flex align-items-center gap-4">
      <Link to="/product" className={clsx(LINK_BASE_CLASS)} style={{ fontSize: 13 }}>
        {t('common.account')}
      </Link>
      <button
        className="btn p-0 border-0 bg-transparent text-body d-flex align-items-center gap-2"
        type="button"
        onClick={onSearchClick}
      >
        <span style={{ fontSize: 13 }}>{t('common.search')}</span>
        <IconSearch />
      </button>
      <Link
        to="/cart"
        className="btn p-0 border-0 bg-transparent text-body d-flex align-items-center gap-2 position-relative text-decoration-none"
      >
        <span style={{ fontSize: 13 }}>{t('common.cart')}</span>
        <IconCart />
        {totalItems > 0 && (
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{
              fontSize: 10,
              padding: '2px 5px',
              minWidth: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        )}
      </Link>
    </div>
  );
}

function MobileMenu() {
  const { t } = useI18n();
  const navLinks = getNavLinks(t);

  return (
    <div
      className="offcanvas offcanvas-start"
      tabIndex="-1"
      id="mobileMenu"
      aria-labelledby="mobileMenuLabel"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="mobileMenuLabel">
          Menu
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label={t('common.close')}
        />
      </div>
      <div className="offcanvas-body">
        <div className="d-flex flex-column gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.to}
              className="text-decoration-none text-body"
              data-bs-dismiss="offcanvas"
              style={{ fontSize: 16, color: link.active ? '#d14b3a' : undefined }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function IconClose() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function MobileSearchBar({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { t } = useI18n();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      navigate(`/search?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleCameraClick = () => {
    console.log('Camera clicked');
  };

  return (
    <div className="d-lg-none border-top mt-2">
      <div className=" py-2 ">
        <form onSubmit={handleSubmit} className="d-flex align-items-center gap-2">
          <div className="flex-grow-1 position-relative">
            <input
              type="text"
              className="form-control"
              placeholder={t('search.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                height: 40,
                fontSize: 14,
                borderRadius: 8,
                border: '1px solid #000',
                paddingLeft: 12,
                paddingRight: 50,
                background: '#ffffff',
              }}
            />
            <div
              className="position-absolute top-50 end-0 translate-middle-y d-flex align-items-center gap-2"
              style={{
                paddingRight: 12,
              }}
            >
              <button
                type="submit"
                className="btn p-0 border-0 bg-transparent d-flex align-items-center"
                style={{ color: '#000' }}
                aria-label={t('common.search')}
              >
                <IconSearch />
              </button>
            </div>
          </div>
          <button
            type="button"
            className="btn p-0 border-0 bg-transparent d-flex align-items-center"
            onClick={handleCameraClick}
            style={{ color: '#000', flexShrink: 0 }}
            aria-label="Camera search"
          >
            <IconCamera />
          </button>
        </form>
      </div>
    </div>
  );
}

function SearchBar({ isOpen, onClose, onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { t } = useI18n();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      navigate(`/search?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      setSearchQuery('');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          @keyframes slideDown {
            from {
              transform: translateY(-30px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          @keyframes scaleIn {
            from {
              transform: scale(0.95);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
      <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          zIndex: 1049,
          background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.3) 100%)',
          animation: 'fadeIn 0.25s ease-out',
          backdropFilter: 'blur(4px)',
        }}
        onClick={onClose}
      />
      <div
        className="position-fixed top-0 start-0 w-100"
        style={{
          zIndex: 1050,
          background: 'linear-gradient(180deg, #ffffff 0%, #fafafa 100%)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          animation: 'slideDown 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        }}
      >
        <div className="container py-4">
          <form onSubmit={handleSubmit} className="d-flex align-items-center gap-3">
            <div className="flex-grow-1 position-relative">
              <div
                className="position-absolute top-50 start-0 translate-middle-y d-flex align-items-center justify-content-center search-icon-position"
                style={{
                  width: 24,
                  height: 24,
                  color: '#999',
                  pointerEvents: 'none',
                  transition: 'color 0.2s ease',
                }}
              >
                <IconSearch />
              </div>
              <input
                type="text"
                className="form-control search-input-padding"
                placeholder={t('search.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const icon = e.currentTarget.previousElementSibling;
                  if (icon) {
                    icon.style.color = e.target.value ? '#1f1f1f' : '#999';
                  }
                }}
                onKeyDown={handleKeyDown}
                autoFocus
                style={{
                  height: 56,
                  fontSize: 17,
                  borderRadius: 16,
                  border: '2px solid #e0e0e0',
                  background: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  fontWeight: 400,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#1f1f1f';
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(31, 31, 31, 0.12)';
                  e.currentTarget.style.transform = 'scale(1.01)';
                  const icon = e.currentTarget.previousElementSibling;
                  if (icon) {
                    icon.style.color = '#1f1f1f';
                  }
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.background = '#ffffff';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
                  e.currentTarget.style.transform = 'scale(1)';
                  const icon = e.currentTarget.previousElementSibling;
                  if (icon && !e.target.value) {
                    icon.style.color = '#999';
                  }
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="btn p-0 border-0 bg-transparent position-absolute top-50 end-0 translate-middle-y d-flex align-items-center justify-content-center search-clear-position"
                  onClick={() => setSearchQuery('')}
                  style={{
                    width: 24,
                    height: 24,
                    color: '#999',
                    borderRadius: '50%',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#1f1f1f';
                    e.currentTarget.style.background = '#f5f5f5';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#999';
                    e.currentTarget.style.background = 'transparent';
                  }}
                  aria-label="Clear search"
                >
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <button
              type="submit"
              className="btn d-flex align-items-center justify-content-center"
              style={{
                height: 56,
                minWidth: 120,
                borderRadius: 16,
                background: '#1f1f1f',
                color: 'white',
                fontWeight: 600,
                fontSize: 15,
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(31, 31, 31, 0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#000';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(31, 31, 31, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#1f1f1f';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(31, 31, 31, 0.2)';
              }}
            >
              {t('common.search')}
            </button>
            <button
              type="button"
              className="btn border-0 bg-transparent d-flex align-items-center justify-content-center"
              onClick={onClose}
              aria-label={t('common.close')}
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                color: '#666',
                transition: 'all 0.2s ease',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#1f1f1f';
                e.currentTarget.style.backgroundColor = '#f5f5f5';
                e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#666';
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
              }}
            >
              <IconClose />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export function MainNav() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
  };

  const handleSearch = (query) => {
    console.log('Searching for:', query);
  };

  return (
    <>
      <style>
        {`
          @media (min-width: 992px) {
            .main-nav-container {
              margin-bottom: 1rem !important;
            }
          }
        `}
      </style>
      <div className="border-bottom bg-white">
        <div className="container py-1 px-md-0 main-nav-container" style={{ paddingBottom: '30px' }}>
          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-lg-flex align-items-center flex-grow-1">
              <DesktopNav />
            </div>

            <div className="d-flex d-lg-none align-items-center">
              <MobileNavTrigger />
            </div>

            <Logo />

            <div className="d-none d-lg-flex align-items-center flex-grow-1 justify-content-end">
              <DesktopActions onSearchClick={handleSearchClick} />
            </div>

            <div className="d-flex d-lg-none align-items-center flex-grow-1 justify-content-end">
              <MobileActions />
            </div>
          </div>

          <MobileSearchBar onSearch={handleSearch} />

          <MobileMenu />
        </div>
      </div>
      <SearchBar
        isOpen={isSearchOpen}
        onClose={handleSearchClose}
        onSearch={handleSearch}
      />
    </>
  );
}

