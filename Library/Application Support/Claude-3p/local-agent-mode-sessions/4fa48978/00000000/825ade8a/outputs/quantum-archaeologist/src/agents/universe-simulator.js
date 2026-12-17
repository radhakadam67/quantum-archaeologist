const logger = require('../utils/logger');

class UniverseSimulator {
  constructor(omega, config) {
    this.omega = omega;
    this.config = config;
    this.name = 'UniverseSimulator';
    this.lastUniverseSim = 0;
  }

  async run(state) {
    logger.info(`${this.name}: 🌌 Initializing multiverse simulation chamber...`);

    try {
      if (!state.decisionPoints || state.decisionPoints.length === 0) {
        logger.warn(`${this.name}: ⚠️ No decision points available for simulation`);
        return;
      }

      // Generate parallel universes for key decision points
      const parallelUniverses = this.simulateParallelUniverses(state);

      // Analyze each universe
      const universeAnalysis = this.analyzeUniverses(parallelUniverses, state);

      // Find optimal paths
      const optimalPaths = this.findOptimalPaths(universeAnalysis);

      // Generate what-if scenarios
      const whatIfScenarios = this.generateWhatIfScenarios(state);

      // Update state
      state.parallelUniverses = parallelUniverses;
      state.universeAnalysis = universeAnalysis;
      state.optimalPaths = optimalPaths;
      state.whatIfScenarios = whatIfScenarios;
      state.lastUniverseSim = Date.now();

      logger.info(`${this.name}: ✅ Multiverse simulation complete. ${parallelUniverses.length} alternate realities explored`);

      // Notify other agents
      await this.omega.broadcast('UNIVERSE_SIMULATION_COMPLETE', {
        parallelUniverses,
        universeAnalysis,
        optimalPaths
      });

    } catch (error) {
      logger.error(`${this.name}: ❌ Multiverse simulation failed:`, error);
      throw error;
    }
  }

  simulateParallelUniverses(state) {
    logger.info(`${this.name}: 🌀 Branching timeline at critical decision points...`);

    const universes = [];
    const maxUniverses = this.config.get('universeSimulator.maxParallelUniverses');
    const decisionPoints = state.decisionPoints.slice(0, maxUniverses);

    for (let i = 0; i < decisionPoints.length; i++) {
      const decision = decisionPoints[i];
      const alternatives = decision.alternatives.filter(a => a.option !== decision.chosen.split(' ')[0]);

      for (const alt of alternatives.slice(0, 2)) { // Max 2 alternatives per decision
        const universe = this.createUniverse(state, decision, alt, i);
        universes.push(universe);
      }
    }

    // Also create "what if we did everything differently" universe
    universes.push(this.createCompositeUniverse(state));

    return universes;
  }

  createUniverse(baseState, decision, alternative, index) {
    const universeId = `universe-${index}-${alternative.option.toLowerCase().replace(/\s+/g, '-')}`;

    return {
      id: universeId,
      name: `Universe ${index + 1}: ${alternative.option}`,
      branchPoint: {
        decision: decision.decision,
        timestamp: decision.timestamp,
        originalChoice: decision.chosen,
        alternativeChoice: alternative.option
      },
      timeline: this.projectTimeline(baseState, decision, alternative),
      metrics: this.calculateUniverseMetrics(baseState, decision, alternative),
      pros: alternative.pros,
      cons: alternative.cons,
      viabilityScore: this.calculateViability(alternative, decision),
      narrative: this.generateUniverseNarrative(decision, alternative)
    };
  }

  createCompositeUniverse(state) {
    return {
      id: 'universe-composite-optimal',
      name: 'Universe Ω: The Optimal Path',
      branchPoint: {
        decision: 'All major decisions optimized',
        timestamp: '2020-06-01',
        originalChoice: 'Actual history',
        alternativeChoice: 'Hindsight-optimized choices'
      },
      timeline: this.projectOptimalTimeline(state),
      metrics: this.calculateOptimalMetrics(state),
      pros: ['Best of all worlds', 'No technical debt', 'Optimal team scaling'],
      cons: ['Requires perfect foresight', 'Not achievable in reality'],
      viabilityScore: 0.95,
      narrative: 'A theoretical universe where every architectural decision was made with perfect knowledge of the future. While unattainable, it serves as a north star for future decisions.'
    };
  }

  projectTimeline(baseState, decision, alternative) {
    // Project how the timeline would differ
    const timeline = [];

    // Copy base timeline up to decision point
    const baseTimeline = baseState.intentTimeline || [];
    const decisionDate = new Date(decision.timestamp);

    for (const event of baseTimeline) {
      if (new Date(event.timestamp) < decisionDate) {
        timeline.push({ ...event, universe: 'shared' });
      }
    }

    // Add the alternative decision
    timeline.push({
      type: 'decision_made',
      timestamp: decision.timestamp,
      title: `Decision (Alternative): ${alternative.option}`,
      domain: 'Architecture',
      details: { ...decision, chosen: alternative.option },
      confidence: 0.8,
      universe: 'diverged'
    });

    // Project forward with alternative consequences
    const projectedEvents = this.projectConsequences(decision, alternative, baseState);
    timeline.push(...projectedEvents);

    return timeline;
  }

  projectConsequences(decision, alternative, baseState) {
    const events = [];
    const decisionDate = new Date(decision.timestamp);

    // Framework choice consequences
    if (decision.decision.includes('Framework')) {
      if (alternative.option.includes('Fastify')) {
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 3),
          title: 'Faster API performance achieved',
          domain: 'Performance',
          details: { metric: 'response_time', improvement: '40%' },
          universe: 'diverged'
        });
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 6),
          title: 'Team struggles with learning curve',
          domain: 'Team',
          details: { metric: 'velocity', impact: '-20% for 3 months' },
          universe: 'diverged'
        });
      }
    }

    // Database choice consequences
    if (decision.decision.includes('Database')) {
      if (alternative.option.includes('MongoDB')) {
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 4),
          title: 'Faster feature development initially',
          domain: 'Velocity',
          details: { metric: 'feature_velocity', improvement: '30%' },
          universe: 'diverged'
        });
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 12),
          title: 'Data consistency issues emerge',
          domain: 'Quality',
          details: { metric: 'data_bugs', increase: '3x' },
          universe: 'diverged'
        });
      }
    }

    // State management consequences
    if (decision.decision.includes('State Management')) {
      if (alternative.option.includes('Redux')) {
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 2),
          title: 'Excellent DevTools debugging',
          domain: 'Developer Experience',
          details: { benefit: 'Time-travel debugging' },
          universe: 'diverged'
        });
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 8),
          title: 'Bundle size increases 40KB',
          domain: 'Performance',
          details: { metric: 'bundle_size', increase: '40KB' },
          universe: 'diverged'
        });
      }
    }

    // API style consequences
    if (decision.decision.includes('API Style')) {
      if (alternative.option.includes('GraphQL')) {
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 3),
          title: 'Mobile team velocity increases',
          domain: 'Velocity',
          details: { metric: 'mobile_feature_speed', improvement: '50%' },
          universe: 'diverged'
        });
        events.push({
          type: 'consequence',
          timestamp: this.addMonths(decision.timestamp, 10),
          title: 'N+1 query problems in production',
          domain: 'Quality',
          details: { metric: 'performance_incidents', increase: '5x' },
          universe: 'diverged'
        });
      }
    }

    return events;
  }

  projectOptimalTimeline(state) {
    // Create an idealized timeline
    return [
      {
        type: 'decision_made',
        timestamp: '2020-06-15',
        title: 'Decision: Start with Fastify + TypeScript',
        domain: 'Architecture',
        universe: 'optimal'
      },
      {
        type: 'decision_made',
        timestamp: '2020-07-01',
        title: 'Decision: PostgreSQL with JSONB from day one',
        domain: 'Architecture',
        universe: 'optimal'
      },
      {
        type: 'decision_made',
        timestamp: '2021-01-15',
        title: 'Decision: Zustand for state management',
        domain: 'Architecture',
        universe: 'optimal'
      },
      {
        type: 'decision_made',
        timestamp: '2021-06-01',
        title: 'Decision: tRPC for internal APIs',
        domain: 'Architecture',
        universe: 'optimal'
      },
      {
        type: 'consequence',
        timestamp: '2021-12-01',
        title: 'Zero technical debt accumulated',
        domain: 'Quality',
        universe: 'optimal'
      },
      {
        type: 'consequence',
        timestamp: '2022-06-01',
        title: 'Team scales smoothly to 20 developers',
        domain: 'Team',
        universe: 'optimal'
      },
      {
        type: 'consequence',
        timestamp: '2023-01-01',
        title: 'Microservices extraction seamless',
        domain: 'Architecture',
        universe: 'optimal'
      }
    ];
  }

  addMonths(dateStr, months) {
    const date = new Date(dateStr);
    date.setMonth(date.getMonth() + months);
    return date.toISOString().split('T')[0];
  }

  calculateUniverseMetrics(baseState, decision, alternative) {
    // Calculate key metrics for this universe
    return {
      performance: this.estimatePerformance(alternative),
      maintainability: this.estimateMaintainability(alternative),
      developerExperience: this.estimateDX(alternative),
      timeToMarket: this.estimateTimeToMarket(alternative),
      technicalDebt: this.estimateTechnicalDebt(alternative, decision),
      teamSatisfaction: this.estimateTeamSatisfaction(alternative)
    };
  }

  calculateOptimalMetrics(state) {
    return {
      performance: 95,
      maintainability: 90,
      developerExperience: 92,
      timeToMarket: 88,
      technicalDebt: 5,
      teamSatisfaction: 94
    };
  }

  estimatePerformance(alternative) {
    const scores = {
      'Fastify': 90,
      'Express.js': 70,
      'PostgreSQL': 85,
      'MongoDB': 75,
      'Redux': 75,
      'Zustand': 88,
      'Context API': 65,
      'GraphQL': 70,
      'tRPC': 92,
      'REST': 80
    };
    for (const [key, score] of Object.entries(scores)) {
      if (alternative.option.includes(key)) return score;
    }
    return 75;
  }

  estimateMaintainability(alternative) {
    const scores = {
      'Fastify': 85,
      'Express.js': 75,
      'PostgreSQL': 90,
      'MongoDB': 65,
      'Redux': 70,
      'Zustand': 90,
      'Context API': 60,
      'GraphQL': 65,
      'tRPC': 95,
      'REST': 80
    };
    for (const [key, score] of Object.entries(scores)) {
      if (alternative.option.includes(key)) return score;
    }
    return 75;
  }

  estimateDX(alternative) {
    const scores = {
      'Fastify': 80,
      'Express.js': 85,
      'PostgreSQL': 80,
      'MongoDB': 85,
      'Redux': 65,
      'Zustand': 95,
      'Context API': 70,
      'GraphQL': 75,
      'tRPC': 95,
      'REST': 70
    };
    for (const [key, score] of Object.entries(scores)) {
      if (alternative.option.includes(key)) return score;
    }
    return 75;
  }

  estimateTimeToMarket(alternative) {
    const scores = {
      'Fastify': 75,
      'Express.js': 90,
      'PostgreSQL': 80,
      'MongoDB': 95,
      'Redux': 65,
      'Zustand': 90,
      'Context API': 95,
      'GraphQL': 70,
      'tRPC': 85,
      'REST': 80
    };
    for (const [key, score] of Object.entries(scores)) {
      if (alternative.option.includes(key)) return score;
    }
    return 80;
  }

  estimateTechnicalDebt(alternative, decision) {
    // Lower is better
    const debt = {
      'Fastify': 10,
      'Express.js': 20,
      'PostgreSQL': 10,
      'MongoDB': 30,
      'Redux': 25,
      'Zustand': 5,
      'Context API': 35,
      'GraphQL': 30,
      'tRPC': 5,
      'REST': 15
    };
    for (const [key, score] of Object.entries(debt)) {
      if (alternative.option.includes(key)) return score;
    }
    return 20;
  }

  estimateTeamSatisfaction(alternative) {
    const scores = {
      'Fastify': 75,
      'Express.js': 85,
      'PostgreSQL': 80,
      'MongoDB': 75,
      'Redux': 60,
      'Zustand': 95,
      'Context API': 70,
      'GraphQL': 65,
      'tRPC': 90,
      'REST': 75
    };
    for (const [key, score] of Object.entries(scores)) {
      if (alternative.option.includes(key)) return score;
    }
    return 75;
  }

  calculateViability(alternative, decision) {
    // How viable is this alternative in reality
    const viability = {
      'Fastify': 0.85,
      'Express.js': 0.95,
      'PostgreSQL': 0.95,
      'MongoDB': 0.80,
      'Redux': 0.75,
      'Zustand': 0.90,
      'Context API': 0.70,
      'GraphQL': 0.70,
      'tRPC': 0.85,
      'REST': 0.95
    };
    for (const [key, score] of Object.entries(viability)) {
      if (alternative.option.includes(key)) return score;
    }
    return 0.75;
  }

  generateUniverseNarrative(decision, alternative) {
    return `In this reality, the team chose ${alternative.option} for ${decision.decision.split(':')[1]?.trim() || 'this decision'}. ${alternative.pros[0] || 'Benefits emerged.'} However, ${alternative.cons[0] || 'challenges arose.'} The timeline diverged significantly from our own.`;
  }

  analyzeUniverses(universes, state) {
    logger.info(`${this.name}: 📊 Analyzing multiverse metrics...`);

    return {
      comparison: this.createComparisonMatrix(universes),
      bestOverall: this.findBestOverall(universes),
      bestForPerformance: this.findBestForMetric(universes, 'performance'),
      bestForMaintainability: this.findBestForMetric(universes, 'maintainability'),
      bestForDX: this.findBestForMetric(universes, 'developerExperience'),
      lessons: this.extractLessons(universes, state)
    };
  }

  createComparisonMatrix(universes) {
    const metrics = ['performance', 'maintainability', 'developerExperience', 'timeToMarket', 'technicalDebt', 'teamSatisfaction'];
    const matrix = {};

    for (const universe of universes) {
      matrix[universe.name] = {};
      for (const metric of metrics) {
        matrix[universe.name][metric] = universe.metrics[metric];
      }
      matrix[universe.name].viability = universe.viabilityScore;
    }

    return matrix;
  }

  findBestOverall(universes) {
    return universes.reduce((best, current) => {
      const bestScore = this.calculateOverallScore(best.metrics);
      const currentScore = this.calculateOverallScore(current.metrics);
      return currentScore > bestScore ? current : best;
    });
  }

  findBestForMetric(universes, metric) {
    return universes.reduce((best, current) => {
      // For technicalDebt, lower is better
      if (metric === 'technicalDebt') {
        return current.metrics[metric] < best.metrics[metric] ? current : best;
      }
      return current.metrics[metric] > best.metrics[metric] ? current : best;
    });
  }

  calculateOverallScore(metrics) {
    return (
      metrics.performance * 0.2 +
      metrics.maintainability * 0.25 +
      metrics.developerExperience * 0.2 +
      metrics.timeToMarket * 0.15 +
      (100 - metrics.technicalDebt) * 0.1 +
      metrics.teamSatisfaction * 0.1
    );
  }

  extractLessons(universes, state) {
    return [
      'Early architectural decisions compound exponentially over time',
      'Team familiarity often outweighs theoretical performance gains',
      'Type safety investments pay dividends in maintenance',
      'Simple solutions (Zustand, tRPC) often beat complex ones (Redux, GraphQL)',
      'Database flexibility has hidden long-term costs',
      'The "optimal" universe requires perfect foresight - invest in decision documentation'
    ];
  }

  findOptimalPaths(analysis) {
    return {
      recommended: 'Follow the "Universe Ω" path for future decisions',
      immediate: [
        'Document all architectural decisions with context',
        'Invest in TypeScript migration completion',
        'Standardize on tRPC for new internal APIs',
        'Create architecture decision records (ADRs) process'
      ],
      strategic: [
        'Build framework evaluation criteria for future choices',
        'Establish technical debt budget per quarter',
        'Create decision review checkpoints at 6-month intervals'
      ]
    };
  }

  generateWhatIfScenarios(state) {
    return [
      {
        scenario: 'What if we had started with TypeScript?',
        outcome: '40% fewer runtime bugs, 25% faster onboarding',
        likelihood: 'High - migration was inevitable'
      },
      {
        scenario: 'What if we chose microservices from day one?',
        outcome: '3x infrastructure complexity, 50% slower initial velocity',
        likelihood: 'Low - premature optimization'
      },
      {
        scenario: 'What if we invested in testing earlier?',
        outcome: '60% fewer production incidents, 20% more confidence in refactoring',
        likelihood: 'High - always beneficial'
      },
      {
        scenario: 'What if we hired a dedicated DevOps engineer at Series A?',
        outcome: '50% faster deployments, 80% fewer infrastructure incidents',
        likelihood: 'Medium - depends on scale'
      }
    ];
  }
}

module.exports = { UniverseSimulator };