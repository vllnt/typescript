// Fails under react.json: noUncheckedIndexedAccess gives `labels[0]` the type
// `string | undefined`.
export function FirstLabel({ labels }: { labels: string[] }) {
  const first = labels[0];
  return <span>{first.toUpperCase()}</span>;
}
