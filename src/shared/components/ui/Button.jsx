export function Button({ children, className = '', variant = 'primary', ...props }) {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  return (
    <button className={`${baseClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
}


