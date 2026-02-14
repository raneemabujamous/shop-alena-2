import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '../../shared/context/CartProvider';
import { ToastProvider } from '../../shared/context/ToastProvider';
import { I18nProvider } from '../../shared/i18n/I18nProvider';
import { WelcomeToast } from '../../shared/components/ui/WelcomeToast';
import { useWelcomeToast } from '../../shared/hooks/useWelcomeToast';

function AppContent({ children }) {
  const { open, close } = useWelcomeToast();

  return (
    <>
      {children}
      <WelcomeToast open={open} onClose={close} />
    </>
  );
}

export function AppProviders({ children }) {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <I18nProvider>
          <ToastProvider>
            <CartProvider>
              <AppContent>{children}</AppContent>
            </CartProvider>
          </ToastProvider>
        </I18nProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

