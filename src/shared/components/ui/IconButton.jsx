export function IconButton({ children, className = '', ...props }) {
  return (
    <button
      className={`btn p-0 border-0 bg-transparent d-flex align-items-center justify-content-center ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}


