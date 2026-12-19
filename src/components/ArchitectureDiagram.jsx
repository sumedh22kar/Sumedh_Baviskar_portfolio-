const BOX_HEIGHT = 52;

function StackBoxes({ names, main }) {
  return (
    <div>
      {names.map((name) => <b key={name} className={name === main ? 'main' : undefined}>{name}</b>)}
    </div>
  );
}

export default function ArchitectureDiagram({ diagram }) {
  const { title, description, height, boxes, arrows, lines, notes, stack } = diagram;
  return (
    <figure className="diagram">
      <svg viewBox={`-2 -2 1004 ${height + 4}`} role="img" aria-labelledby="arch-title arch-desc">
        <title id="arch-title">{title}</title>
        <desc id="arch-desc">{description}</desc>
        <defs>
          <marker id="arrow" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="8" markerHeight="8" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 0L8 4L0 8z" />
          </marker>
        </defs>
        {arrows.map((d) => <path key={d} className="wire" d={d} markerEnd="url(#arrow)" />)}
        {lines.map((d) => <path key={d} className="wire" d={d} />)}
        {notes.map(([text, x, y]) => <text key={text} className="note" x={x} y={y}>{text}</text>)}
        {boxes.map(([label, x, y, width, kind]) => (
          <g key={`${x} ${y}`} className={kind}>
            <rect x={x} y={y} width={width} height={BOX_HEIGHT} rx="4" />
            <text x={x + width / 2} y={y + BOX_HEIGHT / 2 + 6} textAnchor="middle">{label}</text>
          </g>
        ))}
      </svg>

      {/* Same diagram, stacked for narrow screens */}
      <ol className="diagram-stack">
        {stack.map((row) => (
          <li key={row.boxes?.join() ?? 'groups'}>
            {row.boxes && <StackBoxes names={row.boxes} main={row.main} />}
            {row.groups?.map(([caption, names]) => (
              <div key={caption} className="diagram-group">
                <span>{caption}</span>
                <StackBoxes names={names} />
              </div>
            ))}
          </li>
        ))}
      </ol>
    </figure>
  );
}
