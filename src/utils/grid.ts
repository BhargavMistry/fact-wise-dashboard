import type { ValueFormatterParams } from 'ag-grid-community'

export function makeNumberFormatter<T>(format: (value: number) => string) {
  return (p: ValueFormatterParams<T, number | null | undefined>) =>
    typeof p.value === 'number' ? format(p.value) : ''
}
