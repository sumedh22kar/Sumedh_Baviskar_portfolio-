import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SpecTable from '../components/SpecTable';
import ProjectLinks from '../components/ProjectLinks';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

export default function CaseStudy({ project, next }) {
  return (
    <>
      <Navbar />
      <main id="main" className={`case-${project.title.toLowerCase()}`}>
        <header className="case-hero">
          <div>
            <h1>{project.title}</h1>
            <p className="case-sub">{project.subtitle}</p>
          </div>
          <div>
            <p>{project.description}</p>
            <dl className="case-facts">
              {project.facts.map(([name, value]) => (
                <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <ProjectLinks project={project} />
          </div>
        </header>

        <section className="section split">
          <h2>Overview</h2>
          <p className="lead">{project.overview}</p>
        </section>

        <section className="section split">
          <h2>Key features</h2>
          <dl className="pairs">
            {project.features.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        {project.screenshots && (
          <section className="section">
            <h2>Screenshots</h2>
            <div className="shots">
              {project.screenshots.map(({ src, width, height, alt, caption, wide }) => (
                <figure key={src} className={wide ? 'wide' : undefined}>
                  <a href={src} aria-label={`Open full size: ${caption}`}>
                    <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section">
          <h2>Architecture</h2>
          <ArchitectureDiagram diagram={project.diagram} />
        </section>

        <section className="highlights">
          <h2>Engineering highlights</h2>
          <ul>
            {project.highlights.map(([name, text]) => (
              <li key={name}><h3>{name}</h3><p>{text}</p></li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2>Project in numbers</h2>
          <dl className="numbers">
            {project.numbers.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section className="section split">
          <h2>Tech stack</h2>
          <SpecTable rows={project.stack} />
        </section>

        {project.challenges && (
          <section className="section">
            <h2>Challenges and learnings</h2>
            {project.challenges.map((item) => (
              <article key={item.title} className="challenge">
                <h3>{item.title}</h3>
                <dl>
                  <div><dt>Problem</dt><dd>{item.problem}</dd></div>
                  <div><dt>Solution</dt><dd>{item.solution}</dd></div>
                  <div><dt>What I learned</dt><dd>{item.learned}</dd></div>
                </dl>
              </article>
            ))}
          </section>
        )}

        <p className="section case-next">
          <a href={next.caseStudyUrl}>Next: {next.title}</a>
          <a href="/#projects">All projects</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
