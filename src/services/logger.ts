const isDev = import.meta.env.DEV;

export const logger = {
  info: (message: string, meta?: Record<string, unknown>) => {
    if (isDev && typeof console !== 'undefined') {
      console.info(message, meta ?? '');
    }
  },
  warn: (message: string, meta?: Record<string, unknown>) => {
    if (isDev && typeof console !== 'undefined') {
      console.warn(message, meta ?? '');
    }
  },
  error: (message: string, meta?: Record<string, unknown>) => {
    if (isDev && typeof console !== 'undefined') {
      console.error(message, meta ?? '');
    }
  },
};
