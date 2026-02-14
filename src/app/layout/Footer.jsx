import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../shared/i18n/I18nProvider';

function IconFacebook() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function IconTwitter() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
    </svg>
  );
}

function IconSnapchat() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
    </svg>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const { t } = useI18n();

  const validateEmail = (emailValue) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim()) {
      setError(t('footer.emailRequired'));
      return;
    }
    
    if (!validateEmail(email.trim())) {
      setError(t('footer.emailInvalid'));
      return;
    }

    console.log('Newsletter subscription:', email);
    setSubmitted(true);
    setEmail('');
    setTimeout(() => {
      setSubmitted(false);
      setError('');
    }, 3000);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="d-flex gap-2 flex-column flex-md-row">
        <div className="flex-grow-1">
          <input
            type="email"
            className="form-control"
            placeholder={t('footer.enterEmail')}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            style={{
              borderRadius: 8,
              border: error ? '1px solid #dc3545' : '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: 14,
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = error ? '#dc3545' : 'rgba(255,255,255,0.4)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = error ? '#dc3545' : 'rgba(255,255,255,0.2)';
            }}
          />
          {error && (
            <div className="text-danger mt-2" style={{ fontSize: 12 }}>
              {error}
            </div>
          )}
          {submitted && (
            <div className="text-success mt-2" style={{ fontSize: 12 }}>
              {t('footer.subscriptionSuccess')}
            </div>
          )}
        </div>
        <button
          type="submit"
          className="btn"
          style={{
            borderRadius: 8,
            background: 'white',
            color: '#1f1f1f',
            fontWeight: 600,
            fontSize: 14,
            padding: '8px 20px',
            whiteSpace: 'nowrap',
          }}
        >
          {t('footer.subscribe')}
        </button>
      </form>
    </div>
  );
}

function getShopLinks(t) {
  return [
    { label: t('nav.dresses'), to: '/product', key: 'dresses' },
    { label: t('nav.tops'), to: '/product', key: 'tops' },
    { label: t('nav.occasionDresses'), to: '/product', key: 'occasionDresses' },
    { label: t('nav.kidsCollection'), to: '/product', key: 'kidsCollection' },
    { label: t('nav.aleenaHome'), to: '/product', key: 'aleenaHome' },
    { label: t('nav.shopAll'), to: '/product', key: 'shopAll' },
  ];
}

function getCustomerServiceLinks(t) {
  return [
    { label: t('footer.contactUs'), to: '/contact', key: 'contact' },
    { label: t('footer.shippingReturns'), to: '/shipping', key: 'shipping' },
    { label: t('footer.sizeGuide'), to: '/size-guide', key: 'sizeGuide' },
    { label: t('footer.faq'), to: '/faq', key: 'faq' },
    { label: t('footer.trackOrder'), to: '/track-order', key: 'trackOrder' },
    { label: t('footer.giftCards'), to: '/gift-cards', key: 'giftCards' },
  ];
}

function getAboutLinks(t) {
  return [
    { label: t('footer.about'), to: '/about', key: 'about' },
    { label: t('footer.ourStory'), to: '/story', key: 'story' },
    { label: t('footer.careers'), to: '/careers', key: 'careers' },
    { label: t('footer.sustainability'), to: '/sustainability', key: 'sustainability' },
    { label: t('footer.press'), to: '/press', key: 'press' },
  ];
}

function getLegalLinks(t) {
  return [
    { label: t('footer.privacyPolicy'), to: '/privacy', key: 'privacy' },
    { label: t('footer.termsOfService'), to: '/terms', key: 'terms' },
    { label: t('footer.cookiePolicy'), to: '/cookies', key: 'cookies' },
    { label: t('footer.refundPolicy'), to: '/refund', key: 'refund' },
  ];
}

const SOCIAL_LINKS = [
  { icon: IconFacebook, label: 'Facebook', href: 'https://facebook.com' },
  { icon: IconInstagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: IconTwitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: IconTikTok, label: 'TikTok', href: 'https://tiktok.com' },
  { icon: IconSnapchat, label: 'Snapchat', href: 'https://snapchat.com' },
];

function FooterLink({ to, label, external }) {
  const linkProps = external
    ? { href: to, target: '_blank', rel: 'noopener noreferrer' }
    : { to };

  const Component = external ? 'a' : Link;

  return (
    <Component
      {...linkProps}
      className="text-decoration-none"
      style={{
        color: 'rgba(255,255,255,0.7)',
        fontSize: 14,
        transition: 'color 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'white';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
      }}
    >
      {label}
    </Component>
  );
}

function FooterSection({ title, links }) {
  return (
    <div className="mb-4 mb-md-0">
      <h6
        className="fw-bold mb-3"
        style={{
          fontSize: 15,
          color: 'white',
          letterSpacing: '0.5px',
        }}
      >
        {title}
      </h6>
      <ul className="list-unstyled d-flex flex-column gap-2">
        {links.map((link) => (
          <li key={link.key || link.label}>
            <FooterLink to={link.to} label={link.label} external={link.external} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { t } = useI18n();
  const shopLinks = getShopLinks(t);
  const customerServiceLinks = getCustomerServiceLinks(t);
  const aboutLinks = getAboutLinks(t);
  const legalLinks = getLegalLinks(t);

  return (
    <footer
      className="bg-dark text-light"
      style={{
        background: 'linear-gradient(180deg, #1f1f1f 0%, #000 100%)',
      }}
    >
      <div className="container py-5">
        <div className="row g-4 mb-4">
          <div className="col-12 col-lg-4">
            <div className="mb-4">
              <Link
                to="/"
                className="text-decoration-none"
                style={{
                  fontSize: 32,
                  letterSpacing: 0.4,
                  fontFamily:
                    'ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif',
                  fontWeight: 600,
                  color: 'white',
                }}
              >
                Aleena
              </Link>
              <p
                className="mt-3 mb-4"
                style={{
                  fontSize: 14,
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: 1.6,
                  maxWidth: '300px',
                }}
              >
                {t('footer.discoverElegant')}
              </p>
              <div className="d-flex gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: 40,
                        height: 40,
                        background: 'rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.7)',
                        transition: 'all 0.2s ease',
                      }}
                      aria-label={social.label}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <FooterSection title={t('footer.shop')} links={shopLinks} />
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <FooterSection title={t('footer.customerService')} links={customerServiceLinks} />
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <FooterSection title={t('footer.about')} links={aboutLinks} />
          </div>

          <div className="col-12 col-md-3 col-lg-2">
            <div className="mb-4 mb-md-0">
              <h6
                className="fw-bold mb-3"
                style={{
                  fontSize: 15,
                  color: 'white',
                  letterSpacing: '0.5px',
                }}
              >
                {t('footer.newsletter')}
              </h6>
              <p
                className="mb-3"
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: 1.5,
                }}
              >
                {t('footer.subscribeDescription')}
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div
          className="border-top pt-4"
          style={{ borderColor: 'rgba(255,255,255,0.1)' }}
        >
          <div className="row align-items-center g-3">
            <div className="col-12 col-md-6">
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                  {t('footer.weAccept')}:
                </span>
                <div className="d-flex gap-2 align-items-center">
                  <div
                    className="d-flex align-items-center justify-content-center rounded"
                    style={{
                      width: 40,
                      height: 26,
                      background: 'white',
                      color: '#1f1f1f',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    VISA
                  </div>
                  <div
                    className="d-flex align-items-center justify-content-center rounded"
                    style={{
                      width: 40,
                      height: 26,
                      background: 'white',
                      color: '#1f1f1f',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    MC
                  </div>
                  <div
                    className="d-flex align-items-center justify-content-center rounded"
                    style={{
                      width: 40,
                      height: 26,
                      background: 'white',
                      color: '#1f1f1f',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    AMEX
                  </div>
                  <div
                    className="d-flex align-items-center justify-content-center rounded"
                    style={{
                      width: 40,
                      height: 26,
                      background: 'white',
                      color: '#1f1f1f',
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    MADA
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="d-flex flex-wrap gap-3 justify-content-md-end">
                {legalLinks.map((link) => (
                  <FooterLink key={link.key || link.label} to={link.to} label={link.label} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-top pt-4 mt-3"
          style={{ borderColor: 'rgba(255,255,255,0.1)' }}
        >
          <div className="row align-items-center">
            <div className="col-12 col-md-6 mb-3 mb-md-0">
              <p className="mb-0" style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                © {new Date().getFullYear()} Shop Aleena. {t('footer.allRightsReserved')}
              </p>
            </div>
            <div className="col-12 col-md-6">
              <div className="d-flex flex-wrap gap-3 justify-content-md-end">
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                  <strong>{t('footer.contact')}:</strong>{' '}
                  <a
                    href="mailto:info@shopaleena.com"
                    className="text-decoration-none"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    info@shopaleena.com
                  </a>
                </div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                  <strong>{t('footer.phone')}:</strong>{' '}
                  <a
                    href="tel:+966123456789"
                    className="text-decoration-none"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    +966 12 345 6789
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
