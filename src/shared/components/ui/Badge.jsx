export function Badge({ children, variant = 'primary', className = '', ...props }) {
  return (
    <span className={`badge bg-${variant} ${className}`} {...props}>
      {children}
    </span>
  );
}


