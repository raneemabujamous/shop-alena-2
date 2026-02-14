import { clsx } from '../../lib/clsx';

export function Container({ children, fluid = false, className, ...props }) {
  return (
    <div
      className={clsx(fluid ? 'container-fluid' : 'container', className)}
      {...props}
    >
      {children}
    </div>
  );
}

