export function isAmount(value: string) {
  return /^\d{1,4}$/.test(value)
}
