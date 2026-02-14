import { useState, useMemo, useEffect } from 'react';
import { ProductContext } from './productContext';

export function ProductProvider({ product, children }) {
  const firstVariant = product?.variants?.[0];
  
  const [selectedVariantId, setSelectedVariantId] = useState(
    firstVariant?.id || null
  );
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImageId, setActiveImageId] = useState(
    firstVariant?.hero?.id || null
  );

  useEffect(() => {
    if (product?.variants?.length > 0) {
      const firstVariant = product.variants[0];
      if (!selectedVariantId || !product.variants.find(v => v.id === selectedVariantId)) {
        setSelectedVariantId(firstVariant.id);
        setActiveImageId(firstVariant.hero?.id || null);
      }
    }
  }, [product, selectedVariantId]);

  const selectedVariant = useMemo(() => {
    if (!product?.variants || !selectedVariantId) return null;
    return product.variants.find((v) => v.id === selectedVariantId) || null;
  }, [product?.variants, selectedVariantId]);

  const imagesForSelectedVariant = useMemo(() => {
    if (!selectedVariant) return [];
    return [selectedVariant.hero, ...selectedVariant.gallery];
  }, [selectedVariant]);

  const activeImage = useMemo(() => {
    if (activeImageId) {
      return imagesForSelectedVariant.find((img) => img.id === activeImageId);
    }
    return selectedVariant?.hero || null;
  }, [activeImageId, imagesForSelectedVariant, selectedVariant]);

  const computedPrice = useMemo(() => {
    if (!selectedVariant || !product?.basePrice) return product?.basePrice || 0;
    return selectedVariant.priceOverride ?? product.basePrice;
  }, [selectedVariant, product?.basePrice]);

  const setVariant = (id) => {
    if (!product?.variants) return;
    setSelectedVariantId(id);
    const variant = product.variants.find((v) => v.id === id);
    if (variant) {
      setActiveImageId(variant.hero?.id || null);
      setSelectedSize(null);
      setQuantity(1);
    }
  };

  const setActiveImage = (id) => {
    setActiveImageId(id);
  };

  const setSize = (size) => {
    setSelectedSize(size);
  };

  const incrementQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrementQty = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const setQty = (num) => {
    const value = parseInt(num, 10);
    if (!isNaN(value) && value >= 1) {
      setQuantity(value);
    }
  };

  const value = {
    product,
    selectedVariantId,
    selectedVariant,
    selectedSize,
    quantity,
    activeImageId,
    activeImage,
    imagesForSelectedVariant,
    computedPrice,
    setVariant,
    setActiveImage,
    setSize,
    incrementQty,
    decrementQty,
    setQty,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}


