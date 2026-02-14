import { useContext } from 'react';
import { ProductContext } from '../context/productContext';

export function useProduct() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within ProductProvider');
  }
  return context;
}


