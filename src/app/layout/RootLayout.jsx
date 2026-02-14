import { Header } from './Header';
import { Footer } from './Footer';

export function RootLayout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1" style={{ marginBottom: '60px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

