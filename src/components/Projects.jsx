import pglScreenshot from '../assets/promptgenlab-home.webp';
import { brodm } from '../data/brodm';
import { quizhub } from '../data/quizhub';
import ProjectLinks from './ProjectLinks';

export default function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>

      <article className="project project-brodm">
        <div className="project-text">
          <h3>{brodm.title}</h3>
          <p className="project-sub">{brodm.subtitle}</p>
          <p>{brodm.description}</p>
          <p className="tags">{brodm.tags.join(', ')}</p>
          <ProjectLinks project={brodm} showCaseStudy />
        </div>
        <ol className="flow" aria-label="How one order moves through BroDm">
          {brodm.flow.map(([step, detail]) => (
            <li key={step}>
              <strong>{step}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
      </article>

      <div className="project-row">
        <article className="project project-pgl">
          <img
            src={pglScreenshot}
            alt="PromptGenLab home page with the headline Generate Your Imagination"
            width="1290"
            height="562"
            loading="lazy"
            decoding="async"
          />
          <h3>PromptGenLab</h3>
          <p className="project-sub">AI prompt gallery</p>
          <p>An open gallery of 100+ prompts across 10+ categories, with no sign-up needed.</p>
          <ul className="bullets">
            <li>REST endpoints built with Java Servlets and JSP in an MVC structure</li>
            <li>Admin login protected with BCrypt</li>
            <li>Normalised MySQL schema, image uploads and JSON-based rendering</li>
          </ul>
          <p className="tags">Java 17, JSP, Servlets, MySQL, Maven, JavaScript</p>
          <div className="actions">
            <a className="button" href="https://promptgenlab.com/home">Visit PromptGenLab</a>
          </div>
        </article>

        <article className="project project-quizhub">
          <ul className="services" aria-label="The six QuizHub services">
            {quizhub.services.map((name) => <li key={name}>{name}</li>)}
          </ul>
          <h3>{quizhub.title}</h3>
          <p className="project-sub">{quizhub.subtitle}</p>
          <p>Six Spring Boot services behind a Spring Cloud API Gateway.</p>
          <ul className="bullets">
            <li>Kafka carries submitted quizzes to results and leaderboards</li>
            <li>A local LLM gives hints, explanations and study plans</li>
            <li>One JWT check at the gateway for every service</li>
            <li>Monitoring with Prometheus, Grafana and Zipkin</li>
          </ul>
          <p className="tags">{quizhub.tags.join(', ')}</p>
          <ProjectLinks project={quizhub} showCaseStudy />
        </article>
      </div>

      <article className="project project-marital">
        <div>
          <h3>Marital</h3>
          <p className="project-sub">Matrimony web application</p>
        </div>
        <div>
          <p>
            My BCA final year project: registration, login, profiles and match browsing, built with PHP
            and MySQL.
          </p>
          <div className="actions">
            <a className="button" href="https://github.com/sumedh22kar/Matrimony-website-">GitHub</a>
          </div>
        </div>
      </article>
    </section>
  );
}
