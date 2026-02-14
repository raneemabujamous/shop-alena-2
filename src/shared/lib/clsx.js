export function clsx(...args) {
  return args
    .filter(Boolean)
    .map((arg) => {
      if (typeof arg === 'string') return arg;
      if (typeof arg === 'object') {
        return Object.keys(arg)
          .filter((key) => arg[key])
          .join(' ');
      }
      return '';
    })
    .filter(Boolean)
    .join(' ');
}


