const strengths = [
  ['Backend', 'Spring Boot and Servlet applications, built, tuned and deployed on real infrastructure.'],
  ['Data and events', 'MySQL and PostgreSQL schemas, Redis caching, and background work with Redis Streams and Kafka.'],
  ['Frontend', 'Responsive React interfaces, connected cleanly to the APIs behind them.'],
  ['Security', 'AES-GCM token encryption, BCrypt password hashing, JWT sessions and webhook verification.'],
];

export default function About() {
  return (
    <section id="about" className="section split">
      <h2>About</h2>
      <div>
        <p className="lead">
          I build and deploy complete products, and I care most about clean, reliable backend code. I
          finished my MCA in 2025.
        </p>
        <dl className="pairs">
          {strengths.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
