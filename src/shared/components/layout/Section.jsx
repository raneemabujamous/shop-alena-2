export function Section({ children, className = '', ...props }) {
  return (
    <section className={`py-5 ${className}`} {...props}>
      {children}
    </section>
  );
}


