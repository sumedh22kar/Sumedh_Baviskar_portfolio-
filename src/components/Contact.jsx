const links = [
  ['CV', 'Download PDF', '/Sumedh_Baviskar_CV.pdf'],
  ['Phone', '+91 93737 27887', 'tel:+919373727887'],
  ['LinkedIn', 'sumedh-baviskar-1aa0983b6', 'https://linkedin.com/in/sumedh-baviskar-1aa0983b6'],
  ['GitHub', 'sumedh22kar', 'https://github.com/sumedh22kar'],
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>Hiring a Java developer? Let's talk.</h2>
      <p>I'm looking for a full-time role as a Java full stack developer.</p>
      <a className="contact-mail" href="mailto:sumedh2420@gmail.com?subject=Work%20inquiry">
        sumedh2420@gmail.com
      </a>
      <dl className="contact-links">
        {links.map(([name, text, href]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd><a href={href} download={href.endsWith('.pdf') || undefined}>{text}</a></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
