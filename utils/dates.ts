export function formatDate(date: Date, locale = 'en-AU'): string {
  return date.toLocaleDateString(locale);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function today(): Date {
  return new Date();
}

export function isoDate(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}