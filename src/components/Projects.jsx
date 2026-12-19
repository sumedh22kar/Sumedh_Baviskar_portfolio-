import pglScreenshot from '../assets/promptgenlab-home.webp';
import studioScreenshot from '../assets/ms-ai-home.webp';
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
            My MCA final year project. Members create a detailed profile, set what they want in a
            partner and search for matches.
          </p>
          <ul className="bullets">
            <li>Registration and login with hashed passwords and PHP sessions</li>
            <li>Profiles covering education, career, family and lifestyle, with up to four photos</li>
            <li>Saved partner preferences such as age range, religion and education</li>
            <li>Search by age, religion, language and location, or directly by profile ID</li>
          </ul>
          <p className="tags">PHP, MySQL, JavaScript, jQuery, Bootstrap</p>
          <div className="actions">
            <a className="button" href="https://github.com/sumedh22kar/Matrimony-website-">GitHub</a>
          </div>
        </div>
      </article>

      <div className="project-row">
        <article className="project project-pixel">
          <ul className="services" aria-label="The three upscaling methods">
            <li>Bicubic</li>
            <li>Lanczos3</li>
            <li>Real-ESRGAN AI</li>
          </ul>
          <h3>PixelPerfect</h3>
          <p className="project-sub">Image upscaler and print tool</p>
          <p>Enlarges an image and prepares it for a real paper size, from A5 to A3.</p>
          <ul className="bullets">
            <li>Three methods, from fast resizing to an AI model that runs on the GPU</li>
            <li>Print DPI saved inside PNG and JPEG files</li>
            <li>Size limits and a cap on parallel jobs protect the server’s memory</li>
            <li>Backend and frontend tests, with builds checked in GitHub Actions</li>
          </ul>
          <p className="tags">Java 21, Spring Boot, React, Vite, Real-ESRGAN, JUnit, Vitest</p>
          <div className="actions">
            <a className="button" href="https://github.com/sumedh22kar/Imag-Upscaler-BroDm">GitHub</a>
          </div>
        </article>

        <article className="project project-studio">
          <img
            src={studioScreenshot}
            alt="MS Ai Digital Creator home page with the headline Creative visuals built with AI"
            width="1280"
            height="610"
            loading="lazy"
            decoding="async"
          />
          <h3>MS Ai Digital Creator</h3>
          <p className="project-sub">Portfolio site for an AI image and video studio</p>
          <ul className="bullets">
            <li>Work is sorted into categories, and each project has its own page</li>
            <li>Content lives in a separate GitHub repository and is pulled in at build time</li>
            <li>Page titles, descriptions and a sitemap for search engines</li>
          </ul>
          <p className="tags">React, React Router, Vite, Node.js, GitHub API, Vercel</p>
          <div className="actions">
            <a className="button" href="https://ai-creative-portfolio-nine.vercel.app">Visit site</a>
            <a className="button quiet" href="https://github.com/sumedh22kar/ai-creative-portfolio">GitHub</a>
          </div>
        </article>
      </div>
    </section>
  );
}
