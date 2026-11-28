// Fails only under noUncheckedIndexedAccess: `values[0]` has the type
// `string | undefined`, because the array can be empty.
export function firstLength(values: string[]): number {
  const first = values[0];
  return first.length;
}
