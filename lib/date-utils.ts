const DATE_ONLY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function formatDateLocalYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateUtcYmd(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '';
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateInputValue(value: Date | string): string {
  if (typeof value === 'string') {
    if (DATE_ONLY_REGEX.test(value)) return value;
    return formatDateUtcYmd(value);
  }

  return formatDateLocalYmd(value);
}
