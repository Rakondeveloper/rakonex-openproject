export const getDirection = (locale = 'en') => {
  return locale.startsWith('ar') ? 'rtl' : 'ltr';
};

export const formatLocalizedNumber = (value, locale = 'en-QA', options = {}) => {
  return new Intl.NumberFormat(locale, options).format(Number(value) || 0);
};

export const formatLocalizedDate = (dateValue, locale = 'en-QA', options = {}) => {
  if (!dateValue) return '';
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'Asia/Qatar',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...options,
  }).format(new Date(dateValue));
};
