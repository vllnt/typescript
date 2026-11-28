// Fails under nextjs.json: exactOptionalPropertyTypes rejects an explicit
// `undefined` for the optional `title` prop.
function Heading({ title }: { title?: string }) {
  return <h1>{title ?? "Untitled"}</h1>;
}

export default function Page() {
  return <Heading title={undefined} />;
}
