const path = require('path');

class Config {
  constructor() {
    this.rootDir = process.cwd();
    this.dataDir = path.join(this.rootDir, 'data');
    this.targetDir = path.join(this.rootDir, 'target-codebase');
    this.config = {
      // Scan configuration
      scan: {
        interval: 60 * 60 * 1000, // 1 hour
        ignorePatterns: ['node_modules', '.git', 'dist', 'build', '.DS_Store'],
        fileExtensions: ['.js', '.ts', '.jsx', '.tsx', '.json', '.py', '.java', '.cs', '.php', '.rb', '.go', '.rs'],
        maxFileSize: 1024 * 1024 // 1MB
      },

      // Tirion configuration
      tirion: {
        enabled: true,
        endpoint: process.env.TIRION_ENDPOINT || 'http://localhost:8080',
        apiKey: process.env.TIRION_API_KEY,
        prompt: 'Analyze the code patterns and generate meaningful commit messages and documentation:',
        maxRetries: 3
      },

      // SonarQube configuration
      sonarqube: {
        enabled: true,
        endpoint: process.env.SONARQUBE_ENDPOINT,
        token: process.env.SONARQUBE_TOKEN,
        projectKey: 'quantum-archaeologist',
        qualityGate: true
      },

      // GitHub configuration
      github: {
        enabled: true,
        token: process.env.GITHUB_TOKEN,
        owner: process.env.GITHUB_OWNER,
        repo: process.env.GITHUB_REPO,
        branch: 'main'
      },

      // Slack configuration
      slack: {
        enabled: false,
        webhook: process.env.SLACK_WEBHOOK,
        channel: '#temporal-alerts'
      },

      // Agent configuration
      agents: {
        quantumScanner: {
          enabled: true,
          priority: 1,
          description: 'Extracts Code DNA and identifies evolution patterns'
        },
        intentAnalyzer: {
          enabled: true,
          priority: 2,
          description: 'Reconstructs original intent from code patterns'
        },
        timeMachine: {
          enabled: true,
          priority: 3,
          description: 'Builds temporal timeline and history visualization'
        },
        universeSimulator: {
          enabled: true,
          priority: 4,
          description: 'Generates alternate evolution paths and parallel universes'
        },
        psychProfiler: {
          enabled: true,
          priority: 5,
          description: 'Analyzes developer psychology and team dynamics'
        }
      },

      // Morning report configuration
      morningReport: {
        enabled: true,
        time: '06:00', // 6 AM
        format: 'markdown',
        includeMetrics: true,
        includeGraphs: true,
        includePredictions: true
      },

      // Time machine configuration
      timeMachine: {
        maxTimelinePoints: 200,
        confidenceThreshold: 0.7,
        detailLevel: 'high' // low, medium, high
      },

      // Universe simulator configuration
      universeSimulator: {
        maxParallelUniverses: 5,
        simulationDepth: 3,
        decisionPoints: ['framework_choice', 'architecture_pattern', 'database_choice', 'api_style']
      }
    };
  }

  get(key) {
    return key.split('.').reduce((obj, k) => obj && obj[k], this.config);
  }

  set(key, value) {
    const keys = key.split('.');
    const lastKey = keys.pop();
    const target = keys.reduce((obj, k) => {
      if (!obj[k]) obj[k] = {};
      return obj[k];
    }, this.config);
    target[lastKey] = value;
  }

  getAll() {
    return this.config;
  }
}

module.exports = Config;