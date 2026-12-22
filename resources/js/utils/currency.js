export const money = (
  amount,
  currency = 'QAR',
  minimumFractionDigits = 2,
  locale = 'en-QA'
) => {
  const safeCurrency = currency || 'QAR';
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: safeCurrency,
    currencyDisplay: 'code',
    minimumFractionDigits,
  });

  return formatter.format((Number(amount) || 0) / 100).replace(/\u00A0/g, ' ');
};
