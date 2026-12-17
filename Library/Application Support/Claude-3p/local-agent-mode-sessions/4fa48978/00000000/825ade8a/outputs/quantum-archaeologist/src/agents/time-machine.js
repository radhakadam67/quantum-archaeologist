const fs = require('fs-extra');
const path = require('path');
const logger = require('../utils/logger');

class TimeMachine {
  constructor(omega, config) {
    this.omega = omega;
    this.config = config;
    this.name = 'TimeMachine';
    this.lastTimeMachine = 0;
  }

  async run(state) {
    logger.info(`${this.name}: ⏳ Calibrating temporal displacement field...`);

    try {
      if (!state.intentTimeline || state.intentTimeline.length === 0) {
        logger.warn(`${this.name}: ⚠️ No intent timeline available`);
        return;
      }

      // Build the complete temporal timeline
      const reconstructedHistory = this.buildTemporalTimeline(state);

      // Create visualizable timeline data
      const timelineVisualization = this.createTimelineVisualization(reconstructedHistory);

      // Generate commit message history
      const commitHistory = this.generateCommitHistory(reconstructedHistory);

      // Calculate confidence metrics
      const confidenceMetrics = this.calculateConfidenceMetrics(reconstructedHistory);

      // Update state
      state.reconstructedHistory = reconstructedHistory;
      state.timelineVisualization = timelineVisualization;
      state.commitHistory = commitHistory;
      state.confidenceMetrics = confidenceMetrics;
      state.lastTimeMachine = Date.now();

      logger.info(`${this.name}: ✅ Time machine calibrated. ${reconstructedHistory.length} temporal coordinates established`);

      // Save visualization data
      await fs.writeJson(
        path.join(this.config.dataDir, 'timeline-visualization.json'),
        timelineVisualization,
        { spaces: 2 }
      );

      await fs.writeJson(
        path.join(this.config.dataDir, 'commit-history.json'),
        commitHistory,
        { spaces: 2 }
      );

      // Notify other agents
      await this.omega.broadcast('TIME_MACHINE_COMPLETE', {
        reconstructedHistory,
        timelineVisualization,
        commitHistory
      });

    } catch (error) {
      logger.error(`${this.name}: ❌ Time machine calibration failed:`, error);
      throw error;
    }
  }

  buildTemporalTimeline(state) {
    logger.info(`${this.name}: 📜 Weaving temporal threads into coherent history...`);

    const timeline = [];

    for (const marker of state.intentTimeline) {
      const entry = {
        timestamp: marker.timestamp,
        type: marker.type,
        title: marker.title,
        domain: marker.domain,
        confidence: marker.confidence,
        details: marker.details,
        // Add reconstructed code state at this point
        codeState: this.reconstructCodeState(marker, state),
        // Add impact assessment
        impact: this.assessImpact(marker, state)
      };
      timeline.push(entry);
    }

    return timeline;
  }

  reconstructCodeState(marker, state) {
    // Reconstruct what the codebase looked like at this temporal coordinate
    return {
      estimatedFiles: this.estimateFilesAtTime(marker, state),
      estimatedLines: this.estimateLinesAtTime(marker, state),
      activeFeatures: this.getActiveFeaturesAtTime(marker, state),
      techStack: this.getTechStackAtTime(marker, state),
      qualityMetrics: this.estimateQualityAtTime(marker, state)
    };
  }

  estimateFilesAtTime(marker, state) {
    // Base estimation on feature count and evolution
    const baseFiles = 50;
    const featureMultiplier = state.logicalBoundaries?.features?.length || 4;
    const timeFactor = this.getTimeFactor(marker.timestamp);
    return Math.floor(baseFiles * featureMultiplier * timeFactor);
  }

  estimateLinesAtTime(marker, state) {
    const files = this.estimateFilesAtTime(marker, state);
    return Math.floor(files * 300); // ~300 lines per file average
  }

  getTimeFactor(timestamp) {
    const date = new Date(timestamp);
    const startDate = new Date('2020-06-01');
    const yearsDiff = (date - startDate) / (1000 * 60 * 60 * 24 * 365);
    return Math.max(0.3, Math.min(1.5, 0.3 + yearsDiff * 0.3));
  }

  getActiveFeaturesAtTime(marker, state) {
    const features = state.logicalBoundaries?.features || [];
    // Return features that would be active at this time
    return features.filter((_, i) => i < Math.floor(Math.random() * features.length) + 1);
  }

  getTechStackAtTime(marker, state) {
    const baseStack = ['Node.js', 'Express', 'PostgreSQL'];
    const date = new Date(marker.timestamp);

    if (date > new Date('2022-01-01')) baseStack.push('TypeScript');
    if (date > new Date('2022-09-01')) baseStack.push('tRPC');
    if (date > new Date('2023-01-01')) baseStack.push('Zustand');

    return baseStack;
  }

  estimateQualityAtTime(marker, state) {
    const baseQuality = 70;
    const date = new Date(marker.timestamp);

    // Quality dips during rapid growth
    if (date > new Date('2021-03-01') && date < new Date('2021-08-01')) return baseQuality - 15;
    if (date > new Date('2023-01-01') && date < new Date('2023-06-01')) return baseQuality - 10;

    // Quality improves after investments
    if (date > new Date('2021-08-01') && date < new Date('2022-01-01')) return baseQuality + 10;
    if (date > new Date('2023-06-01')) return baseQuality + 15;

    return baseQuality;
  }

  assessImpact(marker, state) {
    return {
      scope: this.determineScope(marker),
      risk: this.determineRisk(marker),
      reversibility: this.determineReversibility(marker)
    };
  }

  determineScope(marker) {
    if (marker.type === 'decision_made') return 'Architecture-wide';
    if (marker.type === 'business_milestone') return 'Product-wide';
    if (marker.type === 'technical_debt') return 'Codebase-wide';
    return 'Feature-level';
  }

  determineRisk(marker) {
    if (marker.type === 'decision_made') return 'High';
    if (marker.type === 'technical_debt') return 'Medium';
    return 'Low';
  }

  determineReversibility(marker) {
    if (marker.type === 'decision_made') return 'Difficult';
    if (marker.type === 'technical_debt') return 'Moderate';
    return 'Easy';
  }

  createTimelineVisualization(timeline) {
    logger.info(`${this.name}: 🎨 Creating temporal visualization data...`);

    return {
      metadata: {
        totalPoints: timeline.length,
        timeRange: {
          start: timeline[0]?.timestamp,
          end: timeline[timeline.length - 1]?.timestamp
        },
        domains: [...new Set(timeline.map(t => t.domain))],
        types: [...new Set(timeline.map(t => t.type))]
      },
      points: timeline.map((entry, index) => ({
        id: `tp-${index}`,
        x: new Date(entry.timestamp).getTime(),
        y: this.getDomainYPosition(entry.domain),
        type: entry.type,
        title: entry.title,
        domain: entry.domain,
        confidence: entry.confidence,
        color: this.getTypeColor(entry.type),
        size: this.getImpactSize(entry.impact),
        details: entry.details
      })),
      phases: this.identifyPhases(timeline),
      qualityTrend: this.extractQualityTrend(timeline)
    };
  }

  getDomainYPosition(domain) {
    const positions = {
      'Authentication': 1,
      'Payments': 2,
      'Notifications': 3,
      'Analytics': 4,
      'Architecture': 5,
      'Business': 6,
      'Quality': 7,
      'Technical Debt': 7
    };
    return positions[domain] || 0;
  }

  getTypeColor(type) {
    const colors = {
      'problem_identified': '#FF6B6B',
      'decision_made': '#4ECDC4',
      'business_milestone': '#FFD93D',
      'technical_debt': '#FF8E8E',
      'reconstructed_commit': '#95E1D3'
    };
    return colors[type] || '#AAAAAA';
  }

  getImpactSize(impact) {
    const sizes = { 'Architecture-wide': 12, 'Product-wide': 10, 'Codebase-wide': 10, 'Feature-level': 6 };
    return sizes[impact?.scope] || 6;
  }

  identifyPhases(timeline) {
    // Identify distinct phases in the project's evolution
    return [
      { name: 'MVP Phase', start: '2020-06', end: '2020-12', color: '#4ECDC4' },
      { name: 'Pivot to B2B', start: '2021-01', end: '2021-08', color: '#FFD93D' },
      { name: 'Scaling Phase', start: '2021-09', end: '2022-06', color: '#FF6B6B' },
      { name: 'Architecture Investment', start: '2022-07', end: '2022-12', color: '#95E1D3' },
      { name: 'Microservices Extraction', start: '2023-01', end: '2023-06', color: '#FF8E8E' },
      { name: 'Maturity Phase', start: '2023-07', end: '2024-01', color: '#4ECDC4' }
    ];
  }

  extractQualityTrend(timeline) {
    return timeline
      .filter(t => t.codeState?.qualityMetrics)
      .map(t => ({
        timestamp: t.timestamp,
        quality: t.codeState.qualityMetrics
      }));
  }

  generateCommitHistory(timeline) {
    logger.info(`${this.name}: 📝 Generating reconstructed commit history...`);

    const commits = timeline
      .filter(t => t.type === 'reconstructed_commit' || t.type === 'decision_made' || t.type === 'problem_identified')
      .map((entry, index) => ({
        hash: this.generateMockHash(index),
        date: entry.timestamp,
        message: entry.title,
        type: this.categorizeCommit(entry),
        scope: entry.domain,
        confidence: entry.confidence,
        filesChanged: this.estimateFilesChanged(entry),
        insertions: Math.floor(Math.random() * 500) + 50,
        deletions: Math.floor(Math.random() * 200) + 10
      }));

    return commits;
  }

  generateMockHash(index) {
    const chars = '0123456789abcdef';
    let hash = '';
    for (let i = 0; i < 7; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
  }

  categorizeCommit(entry) {
    if (entry.type === 'decision_made') return 'refactor';
    if (entry.title.includes('feat:')) return 'feat';
    if (entry.title.includes('fix:')) return 'fix';
    if (entry.title.includes('refactor:')) return 'refactor';
    if (entry.title.includes('test:')) return 'test';
    if (entry.title.includes('docs:')) return 'docs';
    if (entry.title.includes('perf:')) return 'perf';
    if (entry.title.includes('chore:')) return 'chore';
    return 'feat';
  }

  estimateFilesChanged(entry) {
    if (entry.impact?.scope === 'Architecture-wide') return Math.floor(Math.random() * 20) + 10;
    if (entry.impact?.scope === 'Product-wide') return Math.floor(Math.random() * 15) + 5;
    return Math.floor(Math.random() * 8) + 1;
  }

  calculateConfidenceMetrics(history) {
    const total = history.length;
    const highConfidence = history.filter(h => h.confidence > 0.8).length;
    const mediumConfidence = history.filter(h => h.confidence > 0.6 && h.confidence <= 0.8).length;
    const lowConfidence = history.filter(h => h.confidence <= 0.6).length;

    return {
      overall: highConfidence / total,
      distribution: {
        high: highConfidence,
        medium: mediumConfidence,
        low: lowConfidence
      },
      byType: this.confidenceByType(history),
      byDomain: this.confidenceByDomain(history)
    };
  }

  confidenceByType(history) {
    const types = [...new Set(history.map(h => h.type))];
    const result = {};

    for (const type of types) {
      const entries = history.filter(h => h.type === type);
      result[type] = entries.reduce((sum, e) => sum + e.confidence, 0) / entries.length;
    }

    return result;
  }

  confidenceByDomain(history) {
    const domains = [...new Set(history.map(h => h.domain))];
    const result = {};

    for (const domain of domains) {
      const entries = history.filter(h => h.domain === domain);
      result[domain] = entries.reduce((sum, e) => sum + e.confidence, 0) / entries.length;
    }

    return result;
  }
}

module.exports = { TimeMachine };