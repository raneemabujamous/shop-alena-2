import { Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layout/RootLayout';
import { ProductPage } from '../pages/product/ProductPage';
import { CartPage } from '../pages/cart/CartPage';
import { SearchResultsPage } from '../pages/search/SearchResultsPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/product" replace />} />
      <Route
        path="/product"
        element={
          <RootLayout>
            <ProductPage />
          </RootLayout>
        }
      />
      <Route
        path="/search"
        element={
          <RootLayout>
            <SearchResultsPage />
          </RootLayout>
        }
      />
      <Route
        path="/cart"
        element={
          <RootLayout>
            <CartPage />
          </RootLayout>
        }
      />
    </Routes>
  );
}


