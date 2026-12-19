import SpecTable from './SpecTable';

const skillGroups = [
  ['Languages', ['Java (17, 21)', 'JavaScript', 'Python', 'SQL']],
  ['Backend', ['Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JSP', 'Servlets', 'JSTL']],
  ['Microservices', ['Spring Cloud', 'API Gateway', 'Eureka', 'Config Server', 'OpenFeign', 'Apache Kafka']],
  ['Frontend', ['React', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS']],
  ['Data', ['MySQL', 'PostgreSQL', 'Redis', 'Redis Streams', 'Flyway']],
  ['AI', ['Spring AI', 'Ollama', 'Gemini', 'Prompt engineering', 'Python Flask for model serving']],
  ['DevOps', ['Docker', 'Docker Compose', 'Nginx', 'GitHub Actions', 'Cloudflare', 'Prometheus', 'Grafana', 'Zipkin', 'Micrometer']],
  ['Testing and tools', ['JUnit', 'Mockito', 'Vitest', 'Postman', 'Grafana k6', 'Git', 'Maven', 'Apache Tomcat', 'IntelliJ IDEA']],
  ['Integrations', ['Google OAuth 2.0', 'Meta Graph API', 'Razorpay', 'PhonePe', 'Brevo SMTP']],
];

export default function Skills() {
  return (
    <section id="skills" className="section split">
      <h2>Skills</h2>
      <SpecTable rows={skillGroups} />
    </section>
  );
}
