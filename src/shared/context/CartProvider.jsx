import { useState, useEffect, useContext } from 'react';
import { CartContext } from './cartContext';
import { ToastContext } from './ToastContext';

const CART_STORAGE_KEY = 'shopaleena_cart';

function loadCartFromStorage() {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    console.error('Failed to save cart to localStorage');
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadCartFromStorage());
  const toastContext = useContext(ToastContext);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (cartItem) =>
          cartItem.productId === item.productId &&
          cartItem.variantId === item.variantId &&
          cartItem.size === item.size
      );

      if (existingIndex >= 0) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += item.quantity;
        if (toastContext?.showToast) {
          toastContext.showToast(
            `${item.title} quantity updated in cart`,
            'success',
            3000
          );
        }
        return updated;
      }

      if (toastContext?.showToast) {
        toastContext.showToast(
          `${item.title} added to cart`,
          'success',
          3000
        );
      }
      return [...prevCart, { ...item, id: Date.now().toString() }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => {
      const item = prevCart.find((i) => i.id === itemId);
      if (item && toastContext?.showToast) {
        toastContext.showToast(`${item.title} removed from cart`, 'success', 3000);
      }
      return prevCart.filter((item) => item.id !== itemId);
    });
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}


