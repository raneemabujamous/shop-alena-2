import { useProduct } from '../hooks/useProduct';

export function VariantPicker() {
  const { product, selectedVariantId, setVariant } = useProduct();

  return (
    <div className="d-flex flex-column" style={{ gap: 10 }}>
      <label className="fw-bold" style={{ fontSize: 14 }}>
        Color
      </label>
      <div className="d-flex flex-wrap" style={{ gap: 10 }}>
        {product.variants.map((variant) => {
          const active = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => setVariant(variant.id)}
              className="btn"
              style={{
                borderRadius: 20,
                padding: '6px 16px',
                border: active ? 'none' : '1px solid #d9d9d9',
                background: active ? '#d4edda' : 'white',
                color: active ? '#155724' : '#333',
                fontSize: 14,
                fontWeight: active ? 600 : 400,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.borderColor = '#6c757d';
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.borderColor = '#d9d9d9';
                }
              }}
            >
              {variant.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}


