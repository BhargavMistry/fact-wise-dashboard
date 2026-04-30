export function formatCurrency(value: number, currency = 'INR') {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatDate(value: string | Date) {
  const dt = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(dt.getTime())) return typeof value === 'string' ? value : ''
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(dt)
}
