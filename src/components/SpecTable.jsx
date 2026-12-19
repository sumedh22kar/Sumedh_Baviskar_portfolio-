export default function SpecTable({ rows }) {
  return (
    <dl className="spec">
      {rows.map(([name, items]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}
