import merchantDashboard from '../assets/brodm-merchant-dashboard.webp';
import automationDashboard from '../assets/brodm-automation-dashboard.webp';
import automationPage from '../assets/brodm-automation.webp';
import storePage from '../assets/brodm-store.webp';

// Everything the site says about BroDm lives here.
// To add a GitHub link later, see `githubUrl`.
export const brodm = {
  title: 'BroDm',
  subtitle: 'Instagram automation and social commerce SaaS',
  description:
    'A full-stack platform that automates Instagram DMs and comment replies, and lets sellers run an online store with checkout inside Instagram DMs.',
  tags: ['Java 17', 'Spring Boot', 'React 19', 'MySQL', 'Redis', 'Docker'],
  caseStudyUrl: '/projects/brodm/',
  liveUrl: 'https://brodm.tech/',
  githubUrl: '', // the GitHub button appears once this has a link

  facts: [
    ['Role', 'Independent full stack developer'],
    ['Timeline', 'April 2026 to present'],
  ],

  // The path of one order, shown on the home page card.
  flow: [
    ['Comment', 'A keyword on a post starts it'],
    ['DM', 'BroDm replies automatically'],
    ['Checkout', 'Guided, inside the chat'],
    ['Payment', 'Razorpay, PhonePe or cash on delivery'],
    ['Shipping', 'Booked through Shiprocket'],
  ],

  overview:
    'Small sellers handle Instagram comments, DMs, orders and payments by hand. BroDm brings these into one platform with automation, a storefront, payments and shipping.',

  // To add more, put the image in src/assets, import it above and add an entry here.
  screenshots: [
    {
      src: automationPage,
      width: 1588,
      height: 906,
      alt: 'BroDm Instagram automation page, with one phone showing a Reel that asks for a keyword and another showing the automatic DM reply',
      caption: 'Product page for comment and DM automation, with sample content',
    },
    {
      src: storePage,
      width: 1588,
      height: 906,
      alt: 'BroDm Merchant Store page, with sample cards for a paid order, a product in stock and a chat about sizes',
      caption: 'Product page for the merchant store, with sample content',
    },
    {
      src: merchantDashboard,
      width: 1894,
      height: 802,
      wide: true,
      alt: 'Merchant dashboard with cards for sales, orders, customers and stock, a 30-day sales chart, and a list of orders and conversations that need attention',
      caption: 'Merchant dashboard: sales, orders, stock and what needs attention',
    },
    {
      src: automationDashboard,
      width: 1894,
      height: 907,
      wide: true,
      alt: 'Automation dashboard with a connected Instagram account, cards for active automations, messages sent and link click rate, a daily trend chart and plan usage',
      caption: 'Automation dashboard: connected account, message activity and plan usage',
    },
  ],

  features: [
    ['Automation', 'Keyword auto-replies and comment-to-DM automation'],
    ['DM checkout', 'Guided checkout inside Instagram DMs, including Marathi support'],
    ['Storefront', 'Products, variants, cart, coupons and reviews for each merchant'],
    ['Payments', 'Razorpay and PhonePe, plus cash on delivery and refunds'],
    ['Shipping', 'Shiprocket integration'],
    ['AI replies', 'A credit wallet with usage tracking and top-ups'],
    ['Partners', 'A partner programme with referrals, commissions and payouts'],
    ['Reporting', 'Analytics and an admin dashboard'],
  ],

  diagram: {
    title: 'BroDm architecture',
    description:
      'Cloudflare passes traffic to Nginx, which serves the React frontend and the Spring Boot API. The API uses MySQL, Redis and a Python ML service, and connects to Instagram, Razorpay, PhonePe and Shiprocket.',
    height: 348,
    boxes: [
      // label, x, y, width, kind
      ['Cloudflare', 0, 70, 140],
      ['Nginx', 200, 70, 120],
      ['React frontend', 390, 10, 190],
      ['Spring Boot API', 390, 130, 190, 'main'],
      ['MySQL', 720, 10, 280],
      ['Redis', 720, 70, 280],
      ['Python ML service', 720, 130, 280],
      ['Instagram', 720, 235, 135],
      ['Razorpay', 865, 235, 135],
      ['PhonePe', 720, 295, 135],
      ['Shiprocket', 865, 295, 135],
    ],
    arrows: [
      'M140 96H192',
      'M320 96H355V36H382',
      'M320 96H355V156H382',
      'M580 156H650V36H712',
      'M650 96H712',
      'M650 156H712',
      'M650 156V291H700',
    ],
    lines: ['M708 235V347'],
    notes: [['External services', 720, 222]],
    stack: [
      { boxes: ['Cloudflare'] },
      { boxes: ['Nginx'] },
      { boxes: ['React frontend', 'Spring Boot API'], main: 'Spring Boot API' },
      {
        groups: [
          ['The API uses', ['MySQL', 'Redis', 'Python ML service']],
          ['and connects to', ['Instagram', 'Razorpay', 'PhonePe', 'Shiprocket']],
        ],
      },
    ],
  },

  highlights: [
    ['Reliable messaging', 'Redis Streams absorb webhook traffic, with a dead-letter queue for failed messages.'],
    ['Transactional outbox', 'Instagram DMs and shipping jobs both go out through the outbox pattern.'],
    ['Safer money handling', 'Pessimistic locking on wallet records, and idempotency tracking for refunds.'],
    ['Performance', 'API latency cut from 1,940 ms to 17 ms with composite MySQL indexes, Redis caching, connection pool tuning and three backend replicas. Load-tested with k6: 200 concurrent virtual users, 61,000+ requests, 0% errors.'],
    ['Security', 'JWT, HttpOnly refresh cookies, AES-GCM credential encryption and webhook signature verification.'],
    ['Delivery', 'Docker, GitHub Actions CI, versioned Flyway migrations, and staging, production and rollback workflows.'],
  ],

  numbers: [
    ['4,600+', 'automated backend and frontend tests'],
    ['580+', 'API endpoint mappings'],
    ['125+', 'database entities'],
    ['100+', 'database migrations'],
  ],

  stack: [
    ['Backend', ['Java 17', 'Spring Boot 3.5', 'Spring Security', 'Spring Data JPA', 'WebSocket']],
    ['Frontend', ['React 19', 'Vite', 'React Router', 'Recharts', 'Framer Motion']],
    ['Data', ['MySQL 8.4', 'Redis 7.4', 'Flyway']],
    ['ML service', ['Python', 'Flask', 'scikit-learn', 'XGBoost']],
    ['DevOps', ['Docker Compose', 'Nginx', 'Cloudflare', 'GitHub Actions', 'Prometheus metrics']],
    ['Testing', ['Spring Boot Test', 'Vitest', 'Testing Library', 'k6']],
  ],

  challenges: [
    {
      title: 'Handling bursts of webhook traffic without losing messages',
      problem: 'Instagram events can arrive in bursts. If each one is handled on the spot, a slow or failed step can lose a message.',
      solution: 'Redis Streams take in the events so they can be processed separately. Messages that fail go to a dead-letter queue.',
      learned: 'Accept the event first and do the work after. Give failures a place to go.',
    },
    {
      title: 'Preventing double refunds and wallet race conditions',
      problem: 'Two requests can reach the same wallet together, and a refund can be sent twice.',
      solution: 'Wallet records are locked while they change, so updates happen one at a time. Idempotency tracking recognises a repeated refund.',
      learned: 'Assume every money request can arrive twice, and protect against it at the database.',
    },
    {
      title: 'Supporting language and cart changes in the middle of a DM checkout',
      problem: 'A buyer may switch to Marathi or change the cart when checkout is already half done.',
      solution: 'The checkout treats language and cart as things that can change at any step, and carries on from where the buyer was.',
      learned: 'People do not follow a chat flow in order, so plan for changes at every step.',
    },
  ],
};
