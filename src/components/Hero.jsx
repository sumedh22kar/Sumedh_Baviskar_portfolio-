import portrait from '../assets/portrait.webp';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Sumedh Baviskar</h1>
        <p className="hero-role">Java full stack developer in Pune, open to full-time roles.</p>
        <p className="hero-bio">
          I build Java backends and the React frontends that sit on top of them. My main project is{' '}
          <a href="/projects/brodm/">BroDm</a>, a live SaaS that automates Instagram messages and runs
          checkout inside DMs.
        </p>
        <div className="actions">
          <a className="button" href="#projects">See my projects</a>
          <a className="button quiet" href="mailto:sumedh2420@gmail.com?subject=Work%20inquiry">Email me</a>
          <a className="button quiet" href="/Sumedh_Baviskar_CV.pdf" download>Download CV</a>
        </div>
      </div>
      <img
        className="hero-photo"
        src={portrait}
        alt="Sumedh Baviskar, smiling, in a black shirt"
        width="880"
        height="1100"
        fetchPriority="high"
      />
    </section>
  );
}
