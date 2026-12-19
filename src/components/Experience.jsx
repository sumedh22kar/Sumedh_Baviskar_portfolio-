const work = [
  {
    date: 'Apr 2026 to present',
    title: 'Independent full stack developer',
    org: 'BroDm, self-employed',
    points: [
      'Built and launched a multi-tenant SaaS for Instagram DM automation and in-chat commerce, from storefront and cart to orders, shipping and refunds.',
      'Designed a prepaid AI credit wallet that holds credits before each AI call and confirms them after, with a full transaction record.',
      'Built an asynchronous webhook pipeline with Redis Streams, AES-256-GCM token encryption and HMAC-SHA256 webhook checks.',
      'Cut API latency from 1,940 ms to 17 ms with MySQL indexes, Redis caching, HikariCP tuning and three backend replicas behind Nginx.',
      'Set up GitHub Actions with automated tests, migration checks, separate staging and production deploys, approval and rollback.',
    ],
  },
  {
    date: 'Jan to Apr 2025',
    title: 'Web developer intern',
    org: 'Creazione Software',
    points: [
      'Worked in a team building a purchase and selling management system covering procurement, inventory, sales and billing.',
      'Built supplier and customer management, product cataloguing and purchase order features with Java, MySQL, HTML5 and CSS3.',
      'Worked on the inventory tracking and sales order and billing modules.',
    ],
  },
  {
    date: 'Oct 2023',
    title: 'Web development intern',
    org: 'Heuristic Technopark',
    text: 'Built and deployed database-driven web applications with Python and Django, covering schema design, ORM use and debugging in a team.',
  },
];

const education = [
  {
    date: '2023 to 2025',
    title: 'Master of Computer Application',
    org: 'D.Y. Patil Institute of Management, Pune',
    text: 'CGPA 7.98 / 10',
  },
  {
    date: '2020 to 2023',
    title: 'Bachelor of Computer Application',
    org: 'Moolji Jaitha College, Jalgaon',
    text: 'CGPA 8.70 / 10',
  },
];

function Entries({ items }) {
  return (
    <ol className="entries">
      {items.map((item) => (
        <li key={item.org}>
          <p className="entry-date">{item.date}</p>
          <div>
            <h3>{item.title}</h3>
            <p className="entry-org">{item.org}</p>
            {item.text && <p>{item.text}</p>}
            {item.points && (
              <ul className="bullets">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <>
      <section id="experience" className="section split">
        <h2>Experience</h2>
        <Entries items={work} />
      </section>
      <section id="education" className="section split">
        <h2>Education</h2>
        <Entries items={education} />
      </section>
    </>
  );
}
