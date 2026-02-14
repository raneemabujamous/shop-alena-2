export function Skeleton({ width, height, className = '', ...props }) {
  return (
    <div
      className={`bg-secondary bg-opacity-25 rounded ${className}`}
      style={{
        width: width || '100%',
        height: height || '1rem',
        animation: 'pulse 1.5s ease-in-out infinite',
      }}
      {...props}
    />
  );
}


