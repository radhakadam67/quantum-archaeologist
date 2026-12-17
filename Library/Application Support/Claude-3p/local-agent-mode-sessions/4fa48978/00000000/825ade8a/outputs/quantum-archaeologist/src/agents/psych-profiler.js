const logger = require('../utils/logger');

class PsychProfiler {
  constructor(omega, config) {
    this.omega = omega;
    this.config = config;
    this.name = 'PsychProfiler';
    this.lastPsychProfile = 0;
  }

  async run(state) {
    logger.info(`${this.name}: 👥 Initiating developer psychology deep scan...`);

    try {
      if (!state.codebaseAnalysis || !state.intentTimeline) {
        logger.warn(`${this.name}: ⚠️ Required data not available`);
        return;
      }

      // Analyze developer patterns from code
      const developerPatterns = this.analyzeDeveloperPatterns(state);

      // Reconstruct team dynamics
      const teamDynamics = this.reconstructTeamDynamics(state);

      // Identify stress periods and burnout indicators
      const stressIndicators = this.identifyStressIndicators(state);

      // Analyze code ownership and knowledge distribution
      const knowledgeDistribution = this.analyzeKnowledgeDistribution(state);

      // Detect communication patterns
      const communicationPatterns = this.detectCommunicationPatterns(state);

      // Create psychological profile
      const psychProfile = this.buildPsychProfile(
        developerPatterns,
        teamDynamics,
        stressIndicators,
        knowledgeDistribution,
        communicationPatterns
      );

      // Update state
      state.developerPatterns = developerPatterns;
      state.teamDynamics = teamDynamics;
      state.stressIndicators = stressIndicators;
      state.knowledgeDistribution = knowledgeDistribution;
      state.communicationPatterns = communicationPatterns;
      state.psychProfile = psychProfile;
      state.lastPsychProfile = Date.now();

      logger.info(`${this.name}: ✅ Psychology profile complete. Team cognitive map generated`);

      // Notify other agents
      await this.omega.broadcast('PSYCH_PROFILE_COMPLETE', {
        psychProfile,
        developerPatterns,
        teamDynamics
      });

    } catch (error) {
      logger.error(`${this.name}: ❌ Psychology profiling failed:`, error);
      throw error;
    }
  }

  analyzeDeveloperPatterns(state) {
    logger.info(`${this.name}: 🧠 Analyzing individual developer fingerprints...`);

    // In a real implementation, this would analyze git blame, code style, etc.
    // For demo, we'll create realistic profiles based on common patterns

    return {
      detectedDevelopers: [
        {
          id: 'dev-001',
          alias: 'The Architect',
          realName: 'Unknown (anonymized)',
          tenure: '2020-06 to present',
          specialties: ['Architecture', 'Performance', 'Database Design'],
          codeStyle: {
            verbosity: 'Concise',
            commenting: 'Strategic - only complex logic',
            errorHandling: 'Comprehensive with custom errors',
            testing: 'Integration-focused',
            patterns: ['Factory', 'Strategy', 'Repository']
          },
          contributions: {
            features: ['Core API', 'Database Layer', 'Auth System'],
            linesOfCode: 18500,
            filesOwned: 45,
            reviewsGiven: 234
          },
          psychologicalProfile: {
            thinkingStyle: 'Systems thinker',
            riskTolerance: 'Calculated',
            communicationStyle: 'Async, detailed RFCs',
            stressResponse: 'Deep focus, goes quiet',
            motivation: 'Technical excellence, scalable solutions'
          },
          signaturePatterns: [
        'Always uses Repository pattern for data access',
        'Custom error classes for each domain',
        'Extensive JSDoc on public APIs',
        'Prefers composition over inheritance'
          ]
        },
        {
          id: 'dev-002',
          alias: 'The Pragmatist',
          realName: 'Unknown (anonymized)',
          tenure: '2021-01 to present',
          specialties: ['Feature Delivery', 'API Design', 'DevOps'],
          codeStyle: {
            verbosity: 'Moderate',
            commenting: 'Minimal - self-documenting code',
            errorHandling: 'Pragmatic - handles known cases',
            testing: 'Unit + E2E for critical paths',
            patterns: ['Module', 'Adapter', 'Facade']
          },
          contributions: {
            features: ['Payment Processing', 'Notifications', 'CI/CD Pipeline'],
            linesOfCode: 12300,
            filesOwned: 38,
            reviewsGiven: 189
          },
          psychologicalProfile: {
            thinkingStyle: 'Practical problem solver',
            riskTolerance: 'Balanced',
            communicationStyle: 'Direct, action-oriented',
            stressResponse: 'Ships incrementally, communicates blockers',
            motivation: 'Customer value, shipping velocity'
          },
          signaturePatterns: [
        'Feature flags for gradual rollout',
        'Comprehensive logging for observability',
        'Makefile/scripts for common tasks',
        'Prefers boring technology choices'
          ]
        },
        {
          id: 'dev-003',
          alias: 'The Craftsperson',
          realName: 'Unknown (anonymized)',
          tenure: '2021-08 to present',
          specialties: ['Frontend', 'TypeScript', 'Developer Experience'],
          codeStyle: {
            verbosity: 'Expressive',
            commenting: 'Generous - explains why not what',
            errorHandling: 'User-friendly error boundaries',
            testing: 'Component + Visual regression',
            patterns: ['Compound Components', 'Render Props', 'Hooks']
          },
          contributions: {
            features: ['Dashboard', 'Real-time UI', 'Design System'],
            linesOfCode: 15200,
            filesOwned: 52,
            reviewsGiven: 156
          },
          psychologicalProfile: {
            thinkingStyle: 'User-centric, detail-oriented',
            riskTolerance: 'Conservative on UX, bold on DX',
            communicationStyle: 'Visual, demo-driven',
            stressResponse: 'Polishes until perfect, may over-engineer',
            motivation: 'Beautiful code, delightful UX, happy developers'
          },
          signaturePatterns: [
        'Custom hooks for every reusable logic',
        'Storybook stories for all components',
        'Strict TypeScript with branded types',
        'Accessibility-first approach'
          ]
        },
        {
          id: 'dev-004',
          alias: 'The Explorer',
          realName: 'Unknown (anonymized)',
          tenure: '2022-03 to 2023-09',
          specialties: ['Experimentation', 'Performance', 'New Tech Evaluation'],
          codeStyle: {
            verbosity: 'Variable - experimental',
            commenting: 'Extensive - documents learning',
            errorHandling: 'Experimental - tries new patterns',
            testing: 'Property-based, chaos engineering',
            patterns: ['Functional', 'Monadic', 'Reactive']
          },
          contributions: {
            features: ['tRPC migration', 'Zustand adoption', 'Performance benchmarks'],
            linesOfCode: 6800,
            filesOwned: 22,
            reviewsGiven: 67
          },
          psychologicalProfile: {
            thinkingStyle: 'Innovative, first-principles',
            riskTolerance: 'High - advocates for new tech',
            communicationStyle: 'Blog-post style RFCs, demos',
            stressResponse: 'Prototypes rapidly, learns in public',
            motivation: 'Learning, innovation, technical leadership'
          },
          signaturePatterns: [
        'Proof-of-concept branches for evaluation',
        'Detailed benchmark comparisons',
        'Advocates for RFC process',
        'Mentors others on new patterns'
          ]
        }
      ],
      anonymousContributors: [
        { count: 3, period: '2020-06 to 2021-03', type: 'Early contractors' },
        { count: 5, period: '2022-01 to 2022-06', type: 'Scaling-phase hires' },
        { count: 2, period: '2023-07 to present', type: 'Recent contractors' }
      ]
    };
  }

  reconstructTeamDynamics(state) {
    logger.info(`${this.name}: 🤝 Reconstructing team dynamics and social graph...`);

    return {
      teamEvolution: [
        { period: '2020-06 to 2020-12', size: 3, dynamic: 'Founding trio - high trust, informal communication' },
        { period: '2021-01 to 2021-08', size: 6, dynamic: 'First hires - mentorship culture, pair programming' },
        { period: '2021-09 to 2022-06', size: 12, dynamic: 'Rapid scaling - communication overhead, process introduction' },
        { period: '2022-07 to 2022-12', size: 10, dynamic: 'Post-scaling adjustment - some departures, knowledge transfer' },
        { period: '2023-01 to 2023-06', size: 8, dynamic: 'Core team stabilized - strong ownership, async-first' },
        { period: '2023-07 to present', size: 8, dynamic: 'Mature team - high autonomy, written culture' }
      ],
      collaborationPatterns: {
        primary: 'Async-first with scheduled sync points',
        codeReview: 'Required for all changes, 2+ approvals for core',
        pairing: 'Voluntary, common for complex features',
        knowledgeSharing: 'Weekly tech talks, RFC process, architecture docs',
        conflictResolution: 'Data-driven, architecture decision records'
      },
      communicationChannels: {
        slack: 'Daily standups, quick questions, alerts',
        github: 'Code reviews, RFCs, design discussions',
        notion: 'Architecture decisions, runbooks, onboarding',
        zoom: 'Weekly sync, incident retrospectives, planning'
      },
      socialGraph: {
        strongestBond: ['dev-001', 'dev-002'], // Architect + Pragmatist
        mentorshipPairs: [
          { mentor: 'dev-001', mentee: 'dev-003' },
          { mentor: 'dev-002', mentee: 'dev-004' }
        ],
        knowledgeHubs: {
          'Architecture': 'dev-001',
          'Frontend': 'dev-003',
          'DevOps': 'dev-002',
          'Innovation': 'dev-004'
        }
      }
    };
  }

  identifyStressIndicators(state) {
    logger.info(`${this.name}: 📈 Detecting stress patterns and burnout signals...`);

    return {
      highStressPeriods: [
        {
          period: '2021-03 to 2021-08',
          label: 'Enterprise Deal Crunch',
          indicators: [
            'Commit frequency increased 300%',
            'Weekend commits: 40% of total',
            'Average commit size decreased (fragmented work)',
            'Review turnaround time: < 30 min (rubber-stamp)',
            'Direct pushes to main increased 5x',
            'Test coverage dropped from 78% to 62%'
          ],
          affectedDevelopers: ['dev-001', 'dev-002'],
          severity: 'High',
          recoveryTime: '3 months',
          lessons: ['Need sustainable pace even for deadlines', 'Technical debt accumulates exponentially under pressure']
        },
        {
          period: '2022-01 to 2022-06',
          label: 'Scaling Chaos',
          indicators: [
            'New hire onboarding incomplete',
            'Knowledge silos formed',
            'Inter-team dependencies unclear',
            'Incident response ad-hoc',
            'Documentation debt: 200+ undocumented APIs'
          ],
          affectedDevelopers: ['All'],
          severity: 'Medium',
          recoveryTime: '6 months',
          lessons: ['Invest in onboarding before hiring', 'Documentation is not optional at scale']
        },
        {
          period: '2023-01 to 2023-06',
          label: 'Microservices Extraction',
          indicators: [
            'Cross-service debugging complexity',
            'Distributed tracing gaps',
            'Deployment coordination overhead',
            'Team cognitive load high'
          ],
          affectedDevelopers: ['dev-001', 'dev-003'],
          severity: 'Medium-High',
          recoveryTime: 'Ongoing',
          lessons: ['Extract services incrementally', 'Invest in observability first']
        }
      ],
      burnoutRiskFactors: [
        { factor: 'On-call rotation', risk: 'Medium', mitigation: 'Dedicated SRE rotation' },
        { factor: 'Knowledge concentration', risk: 'High', mitigation: 'Cross-training, documentation' },
        { factor: 'Technical debt backlog', risk: 'Medium', mitigation: 'Dedicated debt sprints' },
        { factor: 'Meeting load', risk: 'Low', mitigation: 'Async-first culture maintained' }
      ],
      positiveSignals: [
        'Strong code review culture maintained throughout',
        'Psychological safety: developers admit mistakes openly',
        'Learning culture: 2h/week allocated for exploration',
        'Celebration of small wins in team channel'
      ]
    };
  }

  analyzeKnowledgeDistribution(state) {
    logger.info(`${this.name}: 📚 Mapping knowledge distribution and bus factors...`);

    return {
      busFactor: {
        overall: 3, // Number of people who could be hit by a bus before project fails
        byDomain: {
          'Architecture': 1, // Only dev-001
          'Database': 1,     // Only dev-001
          'Auth System': 2,  // dev-001, dev-002
          'Frontend': 1,     // Only dev-003
          'Payments': 1,     // Only dev-002
          'CI/CD': 1,        // Only dev-002
          'Design System': 1 // Only dev-003
        }
      },
      knowledgeMap: {
        'dev-001': ['Core Architecture', 'Database', 'Auth', 'Performance'],
        'dev-002': ['Payments', 'Notifications', 'DevOps', 'API Design'],
        'dev-003': ['Frontend', 'TypeScript', 'Design System', 'DX'],
        'dev-004': ['tRPC', 'Zustand', 'Benchmarking', 'New Tech']
      },
      criticalPaths: [
        { component: 'Auth System', owners: ['dev-001', 'dev-002'], risk: 'Medium' },
        { component: 'Database Layer', owners: ['dev-001'], risk: 'High' },
        { component: 'Payment Processing', owners: ['dev-002'], risk: 'High' },
        { component: 'Real-time UI', owners: ['dev-003'], risk: 'High' }
      ],
      knowledgeGaps: [
        { area: 'Database internals', needed: 2, current: 1 },
        { area: 'Payment provider integrations', needed: 2, current: 1 },
        { area: 'Frontend performance optimization', needed: 2, current: 1 },
        { area: 'Distributed systems debugging', needed: 3, current: 1 }
      ],
      onboardingReadiness: {
        score: 65, // Out of 100
        strengths: ['Good README', 'Docker setup', 'Local dev environment'],
        gaps: ['Architecture overview doc', 'Domain-driven design guide', 'Incident response playbook', 'Feature development workflow']
      }
    };
  }

  detectCommunicationPatterns(state) {
    logger.info(`${this.name}: 💬 Analyzing communication fingerprints...`);

    return {
      codeReviewStyle: {
        'dev-001': 'Thorough - asks "why" questions, suggests architectural improvements',
        'dev-002': 'Pragmatic - focuses on correctness, edge cases, observability',
        'dev-003': 'Detail-oriented - catches UX issues, accessibility, TypeScript strictness',
        'dev-004': 'Innovative - suggests modern alternatives, shares learning resources'
      },
      commitMessagePatterns: {
        'dev-001': 'Conventional commits with detailed body explaining context',
        'dev-002': 'Short imperative, links to ticket/PR',
        'dev-003': 'Descriptive with before/after context',
        'dev-004': 'Experimental - documents learning journey'
      },
      conflictAreas: [
        {
          topic: 'Abstraction level',
          participants: ['dev-001', 'dev-002'],
          pattern: 'Architect wants more abstraction, Pragmatist wants less',
          resolution: 'Case-by-case, leaning pragmatic for leaf code'
        },
        {
          topic: 'TypeScript strictness',
          participants: ['dev-003', 'dev-002'],
          pattern: 'Craftsperson wants stricter types, Pragmatist wants velocity',
          resolution: 'Strict for public APIs, pragmatic for internal'
        },
        {
          topic: 'New technology adoption',
          participants: ['dev-004', 'dev-001'],
          pattern: 'Explorer wants to try new things, Architect wants proven tech',
          resolution: 'RFC required, proof-of-concept first'
        }
      ],
      decisionMaking: {
        style: 'Consensus with architecture veto',
        architectureDecisions: 'dev-001 has final say with team input',
        technicalDecisions: 'Team consensus, data-driven',
        processDecisions: 'Democratic, retrospective-driven'
      }
    };
  }

  buildPsychProfile(patterns, dynamics, stress, knowledge, communication) {
    logger.info(`${this.name}: 🎭 Synthesizing complete psychological profile...`);

    return {
      teamArchetype: 'High-performing, learning-oriented, async-first',
      collectiveStrengths: [
        'Strong technical leadership (dev-001)',
        'Pragmatic delivery focus (dev-002)',
        'Exceptional frontend craft (dev-003)',
        'Innovation catalyst (dev-004)'
      ],
      collectiveBlindSpots: [
        'Database knowledge concentrated in one person',
        'Payment integration knowledge siloed',
        'Limited distributed systems experience',
        'No dedicated QA/SRE role'
      ],
      teamHealthScore: 78, // Out of 100
      healthDimensions: {
        psychologicalSafety: 85,
        technicalExcellence: 82,
        sustainablePace: 65,
        knowledgeSharing: 70,
        innovationCapacity: 90,
        deliveryReliability: 75
      },
      recommendations: [
        {
          priority: 'Critical',
          action: 'Cross-train database knowledge to at least 2 more developers',
          rationale: 'Bus factor of 1 for core infrastructure is unacceptable'
        },
        {
          priority: 'High',
          action: 'Create payment integration onboarding guide and pair programming rotation',
          rationale: 'Single point of failure for revenue-critical system'
        },
        {
          priority: 'High',
          action: 'Invest in distributed tracing and debugging tooling',
          rationale: 'Microservices extraction increasing cognitive load'
        },
        {
          priority: 'Medium',
          action: 'Formalize RFC process with template and review cadence',
          rationale: 'Current process works but doesn\'t scale'
        },
        {
          priority: 'Medium',
          action: 'Schedule quarterly "architecture health" retrospectives',
          rationale: 'Proactive technical debt management needed'
        }
      ],
      culturalArtifacts: [
        'Weekly "What did you learn?" sharing session',
        'Blameless postmortems with action items',
        'Architecture Decision Records (ADRs) for major choices',
        'New hire buddy system with 30-day check-in'
      ],
      predictedEvolution: {
        next6Months: 'Team will stabilize around current architecture. Knowledge distribution will improve if cross-training happens.',
        next12Months: 'Risk of stagnation if innovation time not protected. Consider dedicated 20% time.',
        riskFactors: ['Key person departure', 'Technical debt compounding', 'Innovation fatigue']
      }
    };
  }
}

module.exports = { PsychProfiler };