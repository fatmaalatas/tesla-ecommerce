/**
 * Express Query ve Params değerlerinden güvenli tip okuması yapan yardımcılar.
 * 'any' kullanımı kesinlikle yasaktır.
 */

export const getStringQuery = (value: unknown): string | undefined => {
  if (typeof value === 'string') return value;
  return undefined;
};

export const getNumberQuery = (value: unknown): number | undefined => {
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? undefined : parsed;
  }
  if (typeof value === 'number') return value;
  return undefined;
};

export const getBooleanQuery = (value: unknown): boolean | undefined => {
  if (typeof value === 'string') {
    if (value.toLowerCase() === 'true') return true;
    if (value.toLowerCase() === 'false') return false;
  }
  if (typeof value === 'boolean') return value;
  return undefined;
};

export const getPageLimit = (pageVal: unknown, limitVal: unknown) => {
  const page = Math.max(1, getNumberQuery(pageVal) || 1);
  const limit = Math.max(1, Math.min(100, getNumberQuery(limitVal) || 12));
  return { page, limit };
};
