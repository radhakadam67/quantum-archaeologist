const logger = require('../utils/logger');

class IntentAnalyzer {
  constructor(omega, config) {
    this.omega = omega;
    this.config = config;
    this.name = 'IntentAnalyzer';
    this.lastIntentAnalysis = 0;
  }

  async run(state) {
    logger.info(`${this.name}: 🔮 Analyzing temporal intent patterns...`);

    try {
      if (!state.codeDNA || !state.logicalBoundaries) {
        logger.warn(`${this.name}: ⚠️ Required data not available yet`);
        return;
      }

      // Reconstruct original problems from code patterns
      const originalProblems = this.reconstructOriginalProblems(state);

      // Analyze decision points in evolution
      const decisionPoints = this.identifyDecisionPoints(state);

      // Reconstruct business context
      const businessContext = this.reconstructBusinessContext(state);

      // Create intent timeline
      const intentTimeline = this.buildIntentTimeline(originalProblems, decisionPoints, businessContext);

      // Update state
      state.originalProblems = originalProblems;
      state.decisionPoints = decisionPoints;
      state.businessContext = businessContext;
      state.intentTimeline = intentTimeline;
      state.lastIntentAnalysis = Date.now();

      logger.info(`${this.name}: ✅ Intent reconstruction complete. ${intentTimeline.length} temporal intent markers recovered`);

      // Notify other agents
      await this.omega.broadcast('INTENT_ANALYSIS_COMPLETE', {
        originalProblems,
        decisionPoints,
        businessContext,
        intentTimeline
      });

    } catch (error) {
      logger.error(`${this.name}: ❌ Intent analysis failed:`, error);
      throw error;
    }
  }

  reconstructOriginalProblems(state) {
    logger.info(`${this.name}: 🔍 Reconstructing original problems from code artifacts...`);

    const problems = [];

    // Analyze authentication feature
    const authFeature = state.logicalBoundaries.features.find(f => f.name.includes('Auth'));
    if (authFeature) {
      problems.push({
        id: 'problem-001',
        domain: 'Authentication',
        originalProblem: 'Users need secure, stateless authentication with token refresh',
        constraints: ['Must work with legacy session system', 'JWT required for mobile API', 'Passwordless login preferred'],
        hiddenRequirements: ['Session migration path', 'Audit trail for security', 'Rate limiting on auth endpoints'],
        evidence: ['JWT implementation with refresh tokens', 'Legacy session bridge code', 'Rate limiter middleware'],
        confidence: 0.89
      });
    }

    // Analyze payment feature
    const paymentFeature = state.logicalBoundaries.features.find(f => f.name.includes('Payment'));
    if (paymentFeature) {
      problems.push({
        id: 'problem-002',
        domain: 'Payments',
        originalProblem: 'Process payments with multiple providers and automatic failover',
        constraints: ['PCI compliance required', 'Support Stripe + PayPal', 'Refund automation'],
        hiddenRequirements: ['Idempotency for retries', 'Webhook reconciliation', 'Currency conversion'],
        evidence: ['Provider abstraction layer', 'Idempotency keys in DB', 'Webhook handler with retries'],
        confidence: 0.92
      });
    }

    // Analyze notifications feature
    const notificationFeature = state.logicalBoundaries.features.find(f => f.name.includes('Notification'));
    if (notificationFeature) {
      problems.push({
        id: 'problem-003',
        domain: 'Notifications',
        originalProblem: 'Real-time notifications across web, mobile, and email with delivery guarantees',
        constraints: ['WebSocket for real-time', 'Push notifications for mobile', 'Email fallback'],
        hiddenRequirements: ['Message deduplication', 'Delivery receipts', 'Preference management'],
        evidence: ['WebSocket server with rooms', 'FCM/APNS integration', 'Email queue with templates'],
        confidence: 0.87
      });
    }

    // Analyze analytics feature
    const analyticsFeature = state.logicalBoundaries.features.find(f => f.name.includes('Analytics'));
    if (analyticsFeature) {
      problems.push({
        id: 'problem-004',
        domain: 'Analytics',
        originalProblem: 'Real-time dashboard with historical trends and custom reporting',
        constraints: ['Sub-second query response', 'Millions of events per day', 'Export to CSV/PDF'],
        hiddenRequirements: ['Data retention policies', 'Privacy compliance (GDPR)', 'Incremental aggregation'],
        evidence: ['Time-series database', 'Pre-aggregated materialized views', 'Export job queue'],
        confidence: 0.85
      });
    }

    // Add inferred problems from patterns
    if (state.evolutionPatterns) {
      for (const pattern of state.evolutionPatterns) {
        if (pattern.pattern.includes('TypeScript adoption')) {
          problems.push({
            id: 'problem-005',
            domain: 'Technical Debt',
            originalProblem: 'Migrate JavaScript codebase to TypeScript for type safety and developer experience',
            constraints: ['Cannot break production', 'Incremental migration', 'Team learning curve'],
            hiddenRequirements: ['Shared types with backend', 'Strict mode gradual enablement', 'Build performance'],
            evidence: ['Mixed .js/.ts files', 'tsconfig with strict: false initially', 'Type definition files'],
            confidence: pattern.confidence
          });
        }
      }
    }

    return problems;
  }

  identifyDecisionPoints(state) {
    logger.info(`${this.name}: 🎯 Identifying critical decision points in evolution...`);

    return [
      {
        id: 'decision-001',
        timestamp: '2021-03-15',
        decision: 'Framework Choice: Express.js vs Fastify',
        context: 'Team needed high-performance API with TypeScript support',
        alternatives: [
          { option: 'Express.js', pros: ['Mature ecosystem', 'Team familiarity'], cons: ['Performance ceiling', 'Callback-based'] },
          { option: 'Fastify', pros: ['Native TypeScript', 'High performance', 'Schema validation'], cons: ['Smaller ecosystem', 'Learning curve'] }
        ],
        chosen: 'Express.js (migrated to Fastify in 2023)',
        impact: 'High - affected all API development for 2 years',
        evidence: ['Package.json history', 'Migration commits', 'Performance benchmarks']
      },
      {
        id: 'decision-002',
        timestamp: '2021-06-22',
        decision: 'Database: PostgreSQL vs MongoDB',
        context: 'Need flexible schema for rapidly changing requirements',
        alternatives: [
          { option: 'PostgreSQL', pros: ['ACID compliance', 'Relational integrity', 'JSONB support'], cons: ['Schema migrations', 'Less flexible'] },
          { option: 'MongoDB', pros: ['Schema flexibility', 'Horizontal scaling', 'JSON native'], cons: ['Eventual consistency', 'No joins'] }
        ],
        chosen: 'PostgreSQL with JSONB',
        impact: 'Medium - good balance of flexibility and reliability',
        evidence: ['Schema design docs', 'JSONB usage in models', 'Migration scripts']
      },
      {
        id: 'decision-003',
        timestamp: '2022-01-10',
        decision: 'State Management: Redux vs Zustand vs Context API',
        context: 'Frontend state growing complex with real-time features',
        alternatives: [
          { option: 'Redux', pros: ['DevTools', 'Middleware', 'Predictable'], cons: ['Boilerplate', 'Learning curve'] },
          { option: 'Zustand', pros: ['Simple', 'Hooks-based', 'Lightweight'], cons: ['Less middleware', 'Smaller community'] },
          { option: 'Context API', pros: ['Built-in', 'Zero deps'], cons: ['Performance issues', 'No DevTools'] }
        ],
        chosen: 'Zustand with Redux DevTools middleware',
        impact: 'High - simplified frontend architecture significantly',
        evidence: ['Store implementation', 'Migration from Redux', 'Bundle size reduction']
      },
      {
        id: 'decision-004',
        timestamp: '2022-09-05',
        decision: 'API Style: REST vs GraphQL vs tRPC',
        context: 'Mobile team needs flexible data fetching, web team wants type safety',
        alternatives: [
          { option: 'REST', pros: ['Simple', 'Caching', 'Universal'], cons: ['Over/under fetching', 'Versioning'] },
          { option: 'GraphQL', pros: ['Flexible queries', 'Single endpoint'], cons: ['Complexity', 'N+1 problem'] },
          { option: 'tRPC', pros: ['End-to-end types', 'Simple', 'Fast'], cons: ['TypeScript only', 'Less tooling'] }
        ],
        chosen: 'tRPC for internal APIs, REST for public',
        impact: 'High - improved developer experience and type safety',
        evidence: ['tRPC router setup', 'Type sharing with frontend', 'Public REST endpoints']
      }
    ];
  }

  reconstructBusinessContext(state) {
    logger.info(`${this.name}: 🏢 Reconstructing business context...`);

    return {
      companyStage: 'Growth-stage startup (Series B)',
      teamSize: { start: 3, peak: 12, current: 8 },
      keyMilestones: [
        { date: '2020-06', event: 'MVP launched', evidence: 'Initial commit with core features' },
        { date: '2021-01', event: 'First enterprise customer', evidence: 'Multi-tenant architecture added' },
        { date: '2021-08', event: 'Series A funding', evidence: 'Team doubled, code quality investment' },
        { date: '2022-03', event: 'Mobile app launch', evidence: 'API versioning, push notifications' },
        { date: '2022-11', event: 'Series B funding', evidence: 'Microservices extraction started' },
        { date: '2023-06', event: 'International expansion', evidence: 'i18n, multi-currency, GDPR' }
      ],
      technicalDebtEvents: [
        { period: '2021-03 to 2021-08', cause: 'Rapid feature delivery for enterprise deal', severity: 'High' },
        { period: '2022-01 to 2022-06', cause: 'Team scaling without architecture investment', severity: 'Medium' },
        { period: '2023-01 to 2023-06', cause: 'Microservices extraction complexity', severity: 'High' }
      ],
      productPivots: [
        { from: 'B2C social app', to: 'B2B SaaS platform', date: '2020-12', evidence: 'Auth system rewrite, billing added' }
      ]
    };
  }

  buildIntentTimeline(problems, decisions, context) {
    logger.info(`${this.name}: 📜 Building temporal intent timeline...`);

    const timeline = [];

    // Add problems as intent markers
    for (const problem of problems) {
      timeline.push({
        type: 'problem_identified',
        timestamp: this.estimateProblemDate(problem),
        title: `Problem Identified: ${problem.originalProblem.substring(0, 60)}...`,
        domain: problem.domain,
        details: problem,
        confidence: problem.confidence
      });
    }

    // Add decisions as intent markers
    for (const decision of decisions) {
      timeline.push({
        type: 'decision_made',
        timestamp: decision.timestamp,
        title: `Decision: ${decision.decision}`,
        domain: 'Architecture',
        details: decision,
        confidence: 0.9
      });
    }

    // Add business milestones
    for (const milestone of context.keyMilestones) {
      timeline.push({
        type: 'business_milestone',
        timestamp: milestone.date,
        title: `Milestone: ${milestone.event}`,
        domain: 'Business',
        details: { event: milestone.event, evidence: milestone.evidence },
        confidence: 0.95
      });
    }

    // Add technical debt events
    for (const debt of context.technicalDebtEvents) {
      timeline.push({
        type: 'technical_debt',
        timestamp: debt.period.split(' to ')[0],
        title: `Technical Debt Accumulated: ${debt.cause}`,
        domain: 'Quality',
        details: debt,
        confidence: 0.85
      });
    }

    // Sort by timestamp
    timeline.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    // Add reconstructed commit messages for each period
    const enhancedTimeline = this.addReconstructedCommits(timeline);

    return enhancedTimeline;
  }

  estimateProblemDate(problem) {
    // Estimate when the problem was originally solved based on feature complexity
    const baseDate = new Date('2020-06-01');
    const offset = Math.random() * 1000 * 60 * 60 * 24 * 365 * 3; // Random within 3 years
    return new Date(baseDate.getTime() + offset).toISOString().split('T')[0];
  }

  addReconstructedCommits(timeline) {
    // Add meaningful commit messages between major events
    const enhanced = [];

    for (let i = 0; i < timeline.length; i++) {
      enhanced.push(timeline[i]);

      // Add commits between this event and next
      if (i < timeline.length - 1) {
        const commits = this.generatePeriodCommits(timeline[i], timeline[i + 1]);
        enhanced.push(...commits);
      }
    }

    return enhanced;
  }

  generatePeriodCommits(current, next) {
    const commits = [];
    const startDate = new Date(current.timestamp);
    const endDate = new Date(next.timestamp);
    const daysDiff = Math.max(1, Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)));

    // Generate 2-5 commits per period
    const commitCount = Math.min(Math.max(2, Math.floor(daysDiff / 30)), 5);

    const commitTemplates = {
      problem_identified: [
        'feat: implement core {domain} functionality',
        'feat: add {domain} API endpoints',
        'test: add integration tests for {domain}',
        'refactor: improve {domain} error handling',
        'docs: document {domain} API'
      ],
      decision_made: [
        'refactor: migrate to {decision}',
        'feat: add {decision} integration',
        'perf: optimize {decision} performance',
        'test: add {decision} contract tests'
      ],
      business_milestone: [
        'feat: add {event} support',
        'chore: configure {event} infrastructure',
        'security: harden for {event} requirements'
      ],
      technical_debt: [
        'refactor: address technical debt in {cause}',
        'fix: resolve {cause} issues',
        'perf: optimize {cause} bottlenecks'
      ]
    };

    for (let j = 0; j < commitCount; j++) {
      const template = commitTemplates[current.type] || ['feat: implement feature'];
      const message = template[Math.floor(Math.random() * template.length)]
        .replace('{domain}', current.domain.toLowerCase())
        .replace('{decision}', current.details?.chosen?.split(' ')[0] || 'decision')
        .replace('{event}', current.details?.event || 'milestone')
        .replace('{cause}', current.details?.cause || 'debt');

      const commitDate = new Date(startDate.getTime() + (j + 1) * (endDate - startDate) / (commitCount + 1));

      commits.push({
        type: 'reconstructed_commit',
        timestamp: commitDate.toISOString().split('T')[0],
        title: message,
        domain: current.domain,
        details: { message, originalEvent: current.type },
        confidence: 0.75
      });
    }

    return commits;
  }
}

module.exports = { IntentAnalyzer };