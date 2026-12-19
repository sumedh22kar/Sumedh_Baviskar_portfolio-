// Facts here were checked against github.com/sumedh22kar/quizhub-microservices.
export const quizhub = {
  title: 'QuizHub',
  subtitle: 'AI-powered quiz and assessment platform',
  description:
    'A microservices backend for creating quizzes, marking submissions and giving students AI study help from a model that runs locally.',
  caseStudyUrl: '/projects/quizhub/',
  liveUrl: '',
  githubUrl: 'https://github.com/sumedh22kar/quizhub-microservices',
  facts: [['Year', '2026'], ['Type', 'Backend, code on GitHub']],
  services: ['Auth', 'Quiz', 'Question', 'Submission', 'Result', 'AI agent'],
  tags: ['Java 21', 'Spring Cloud', 'Kafka', 'PostgreSQL', 'Redis', 'Spring AI', 'Docker'],

  overview:
    'QuizHub splits a quiz platform into six Spring Boot services behind one gateway. Kafka carries events between them, and a local LLM explains answers and builds study plans.',

  features: [
    ['Accounts', 'Register, log in and refresh sessions with JWT'],
    ['Quizzes', 'Draft, publish and archive, with ownership checks for authors'],
    ['Questions', 'A question bank with marks, difficulty and explanations'],
    ['Submissions', 'Start a quiz, submit answers and get them marked'],
    ['Results', 'Pass or fail, personal history and a leaderboard for each quiz'],
    ['AI help', 'Explanations, hints, question analysis, submission reviews and study plans'],
  ],

  diagram: {
    title: 'QuizHub architecture',
    description:
      'The API gateway routes to six services: auth, quiz, question, submission, result and AI agent. The first five store data in PostgreSQL. The AI agent uses Redis and Ollama. Kafka carries quiz-submitted events from submission to result, and question-updated events from question to AI agent.',
    height: 532,
    boxes: [
      ['API gateway', 0, 150, 170, 'main'],
      ['Auth', 300, 0, 220],
      ['Quiz', 300, 60, 220],
      ['Question', 300, 120, 220],
      ['Submission', 300, 180, 220],
      ['Result', 300, 240, 220],
      ['AI agent', 300, 300, 220],
      ['PostgreSQL', 720, 120, 280],
      ['Redis cache', 720, 300, 280],
      ['Ollama (local LLM)', 720, 360, 280],
      ['Submission', 0, 478, 140],
      ['Result', 320, 478, 140],
      ['Question', 540, 478, 140],
      ['AI agent', 860, 478, 140],
    ],
    arrows: [
      'M170 176H230V26H292',
      'M230 86H292',
      'M230 146H292',
      'M230 206H292',
      'M170 176H230V266H292',
      'M230 266V326H292',
      'M535 146H712',
      'M520 326H712',
      'M620 326V386H712',
      'M140 504H312',
      'M680 504H852',
    ],
    lines: ['M535 0V292'],
    notes: [
      ['Kafka events', 0, 460],
      ['quiz-submitted', 162, 494],
      ['question-updated', 696, 494],
    ],
    stack: [
      { boxes: ['API gateway'], main: 'API gateway' },
      { boxes: ['Auth', 'Quiz', 'Question', 'Submission', 'Result', 'AI agent'] },
      {
        groups: [
          ['Data is kept in', ['PostgreSQL']],
          ['The AI agent uses', ['Redis cache', 'Ollama (local LLM)']],
          ['Kafka event: quiz-submitted', ['From Submission', 'To Result']],
          ['Kafka event: question-updated', ['From Question', 'To AI agent']],
        ],
      },
    ],
  },

  highlights: [
    ['Duplicate-safe results', 'The Result service skips a submission it has already saved, and a unique database key backs that up if the same event arrives twice.'],
    ['Fresh AI answers', 'Editing a question sends a Kafka event that clears its cached explanation, hint and analysis.'],
    ['Handling bad LLM output', 'If the model returns invalid JSON, the service asks once more with stricter instructions before it reports an error.'],
    ['Cache failures stay small', 'If a Redis cache call fails, the AI service logs it and generates the answer instead.'],
    ['One login check', 'The gateway validates the JWT, then passes the user on to each service.'],
    ['Monitoring', 'Metrics go to Prometheus and Grafana, and Zipkin traces requests between services.'],
  ],

  numbers: [
    ['6', 'business services, plus gateway, discovery and config servers'],
    ['80', 'automated tests in the repository'],
    ['10', 'AI requests a minute for each user'],
  ],

  stack: [
    ['Backend', ['Java 21', 'Spring Boot 3.5', 'Spring Security', 'Spring Data JPA', 'OpenFeign']],
    ['Platform', ['Spring Cloud Gateway', 'Eureka', 'Config Server']],
    ['Events and data', ['Apache Kafka', 'PostgreSQL', 'Redis', 'Flyway']],
    ['AI', ['Spring AI', 'Ollama', 'qwen3:8b']],
    ['Operations', ['Docker Compose', 'Micrometer', 'Prometheus', 'Grafana', 'Zipkin']],
  ],
};
