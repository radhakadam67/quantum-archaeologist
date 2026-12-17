const fs = require('fs-extra');
const path = require('path');
const logger = require('../utils/logger');

class MorningReporter {
  constructor(omega, config) {
    this.omega = omega;
    this.config = config;
    this.name = 'MorningReporter';
  }

  async generate(state) {
    logger.info(`${this.name}: 🌅 Generating temporal excavation report...`);

    try {
      const reportContent = this.constructReport(state);
      const reportPath = path.join(this.config.dataDir, `morning-report-${new Date().toISOString().split('T')[0]}.md`);

      await fs.writeFile(reportPath, reportContent);
      logger.info(`${this.name}: ✅ Morning report generated at ${reportPath}`);

      // Also generate HTML version for demo
      const htmlContent = this.generateHTMLReport(state);
      const htmlPath = path.join(this.config.dataDir, `morning-report-${new Date().toISOString().split('T')[0]}.html`);
      await fs.writeFile(htmlPath, htmlContent);

      // Generate JSON for programmatic access
      const jsonPath = path.join(this.config.dataDir, `morning-report-${new Date().toISOString().split('T')[0]}.json`);
      await fs.writeJson(jsonPath, this.generateJSONReport(state), { spaces: 2 });

      // Print summary to console
      this.printSummary(state);

    } catch (error) {
      logger.error(`${this.name}: ❌ Report generation failed:`, error);
      throw error;
    }
  }

  constructReport(state) {
    let report = `# 🕰️ QUANTUM ARCHAEOLOGIST - MORNING REPORT\n`;
    report += `**Excavation Date**: ${new Date().toLocaleDateString()}\n`;
    report += `**Temporal Displacement**: ${this.calculateDuration(state.startTime)}\n`;
    report += `**Chrono-Coordinates Recovered**: ${state.reconstructedHistory?.length || 0}\n`;
    report += `**Parallel Universes Explored**: ${state.parallelUniverses?.length || 0}\n`;
    report += `**Developer Personas Identified**: ${state.developerPatterns?.detectedDevelopers?.length || 0}\n\n`;

    report += `---\n\n`;

    report += `## 🧬 CODE DNA ANALYSIS\n\n`;
    if (state.codeDNA) {
      report += `**Evolution Type**: ${state.codeDNA.evolutionType}\n`;
      report += `**Mutation Rate**: ${state.codeDNA.mutationRate.toFixed(2)} changes/file/year\n`;
      report += `**Genetic Diversity**: ${(state.codeDNA.geneticDiversity * 100).toFixed(0)}%\n`;
      report += `**Dominant Traits**: ${state.codeDNA.dominantTraits?.join(', ') || 'Analyzing...'}\n\n`;

      report += `### Genetic Markers\n`;
      report += `| Marker | Value |\n`;
      report += `|--------|-------|\n`;
      for (const gene of state.codeDNA.genes || []) {
        report += `| ${gene.marker} | ${gene.value} |\n`;
      }
      report += `\n`;
    }

    report += `## 🔮 INTENT RECONSTRUCTION\n\n`;
    report += `**Original Problems Identified**: ${state.originalProblems?.length || 0}\n`;
    report += `**Critical Decision Points**: ${state.decisionPoints?.length || 0}\n`;
    report += `**Business Milestones Recovered**: ${state.businessContext?.keyMilestones?.length || 0}\n\n`;

    if (state.originalProblems && state.originalProblems.length > 0) {
      report += `### Reconstructed Problems\n`;
      for (const problem of state.originalProblems) {
        report += `#### ${problem.domain}: ${problem.originalProblem}\n`;
        report += `**Confidence**: ${(problem.confidence * 100).toFixed(0)}%\n`;
        report += `**Constraints**: ${problem.constraints?.join(', ') || 'None identified'}\n`;
        report += `**Hidden Requirements**: ${problem.hiddenRequirements?.join(', ') || 'None identified'}\n\n`;
      }
    }

    if (state.decisionPoints && state.decisionPoints.length > 0) {
      report += `### Critical Decisions\n`;
      report += `| Decision | Chosen | Impact | Confidence |\n`;
      report += `|----------|--------|--------|------------|\n`;
      for (const decision of state.decisionPoints) {
        report += `| ${decision.decision} | ${decision.chosen} | ${decision.impact} | ${(decision.confidence || 0.9 * 100).toFixed(0)}% |\n`;
      }
      report += `\n`;
    }

    report += `## ⏳ TEMPORAL TIMELINE\n\n`;
    report += `**Timeline Points**: ${state.reconstructedHistory?.length || 0}\n`;
    report += `**Time Range**: ${state.timelineVisualization?.metadata?.timeRange?.start || 'N/A'} to ${state.timelineVisualization?.metadata?.timeRange?.end || 'N/A'}\n`;
    report += `**Phases Identified**: ${state.timelineVisualization?.phases?.length || 0}\n\n`;

    if (state.timelineVisualization?.phases) {
      report += `### Evolution Phases\n`;
      for (const phase of state.timelineVisualization.phases) {
        report += `- **${phase.name}** (${phase.start} to ${phase.end})\n`;
      }
      report += `\n`;
    }

    report += `## 🌌 PARALLEL UNIVERSE SIMULATION\n\n`;
    report += `**Universes Explored**: ${state.parallelUniverses?.length || 0}\n\n`;

    if (state.parallelUniverses && state.parallelUniverses.length > 0) {
      report += `### Alternate Realities\n`;
      for (const universe of state.parallelUniverses) {
        report += `#### ${universe.name}\n`;
        report += `**Branch Point**: ${universe.branchPoint.decision} at ${universe.branchPoint.timestamp}\n`;
        report += `**Alternative**: ${universe.branchPoint.alternativeChoice}\n`;
        report += `**Viability Score**: ${(universe.viabilityScore * 100).toFixed(0)}%\n`;
        report += `**Key Metrics**: Performance ${universe.metrics.performance}, Maintainability ${universe.metrics.maintainability}, DX ${universe.metrics.developerExperience}\n`;
        report += `**Narrative**: ${universe.narrative}\n\n`;
      }
    }

    if (state.universeAnalysis) {
      report += `### Universe Comparison\n`;
      report += `**Best Overall**: ${state.universeAnalysis.bestOverall?.name || 'N/A'} (Score: ${state.universeAnalysis.bestOverall ? this.calculateOverallScore(state.universeAnalysis.bestOverall.metrics).toFixed(1) : 'N/A'})\n`;
      report += `**Best for Performance**: ${state.universeAnalysis.bestForPerformance?.name || 'N/A'}\n`;
      report += `**Best for Maintainability**: ${state.universeAnalysis.bestForMaintainability?.name || 'N/A'}\n`;
      report += `**Best for Developer Experience**: ${state.universeAnalysis.bestForDX?.name || 'N/A'}\n\n`;

      report += `### Key Lessons from the Multiverse\n`;
      for (const lesson of state.universeAnalysis.lessons || []) {
        report += `- ${lesson}\n`;
      }
      report += `\n`;
    }

    report += `## 👥 DEVELOPER PSYCHOLOGY PROFILE\n\n`;
    if (state.psychProfile) {
      report += `**Team Archetype**: ${state.psychProfile.teamArchetype}\n`;
      report += `**Team Health Score**: ${state.psychProfile.teamHealthScore}/100\n\n`;

      report += `### Health Dimensions\n`;
      report += `| Dimension | Score |\n`;
      report += `|-----------|-------|\n`;
      for (const [dimension, score] of Object.entries(state.psychProfile.healthDimensions || {})) {
        report += `| ${dimension} | ${score}/100 |\n`;
      }
      report += `\n`;

      report += `### Collective Strengths\n`;
      for (const strength of state.psychProfile.collectiveStrengths || []) {
        report += `- ${strength}\n`;
      }
      report += `\n`;

      report += `### Critical Blind Spots\n`;
      for (const blindSpot of state.psychProfile.collectiveBlindSpots || []) {
        report += `- ⚠️ ${blindSpot}\n`;
      }
      report += `\n`;

      report += `### Knowledge Bus Factors\n`;
      if (state.knowledgeDistribution?.busFactor) {
        report += `**Overall Bus Factor**: ${state.knowledgeDistribution.busFactor.overall}\n`;
        report += `**Domains at Risk** (Bus Factor = 1):\n`;
        for (const [domain, factor] of Object.entries(state.knowledgeDistribution.busFactor.byDomain || {})) {
          if (factor === 1) {
            report += `- 🔴 ${domain}\n`;
          }
        }
        report += `\n`;
      }

      report += `### Top Recommendations\n`;
      for (const rec of state.psychProfile.recommendations || []) {
        report += `**${rec.priority}**: ${rec.action}\n`;
        report += `> ${rec.rationale}\n\n`;
      }
    }

    if (state.developerPatterns) {
      report += `### Developer Personas\n`;
      for (const dev of state.developerPatterns.detectedDevelopers || []) {
        report += `#### ${dev.alias} (${dev.id})\n`;
        report += `**Tenure**: ${dev.tenure}\n`;
        report += `**Specialties**: ${dev.specialties?.join(', ')}\n`;
        report += `**Lines of Code**: ${dev.contributions?.linesOfCode?.toLocaleString() || 'N/A'}\n`;
        report += `**Psychological Profile**: ${dev.psychologicalProfile?.thinkingStyle}, ${dev.psychologicalProfile?.motivation}\n`;
        report += `**Signature Patterns**: ${dev.signaturePatterns?.slice(0, 2).join('; ')}\n\n`;
      }
    }

    report += `## 📊 CONFIDENCE METRICS\n\n`;
    if (state.confidenceMetrics) {
      report += `**Overall Confidence**: ${(state.confidenceMetrics.overall * 100).toFixed(1)}%\n\n`;

      report += `### By Type\n`;
      report += `| Type | Confidence |\n`;
      report += `|------|------------|\n`;
      for (const [type, conf] of Object.entries(state.confidenceMetrics.byType || {})) {
        report += `| ${type} | ${(conf * 100).toFixed(1)}% |\n`;
      }
      report += `\n`;

      report += `### By Domain\n`;
      report += `| Domain | Confidence |\n`;
      report += `|--------|------------|\n`;
      for (const [domain, conf] of Object.entries(state.confidenceMetrics.byDomain || {})) {
        report += `| ${domain} | ${(conf * 100).toFixed(1)}% |\n`;
      }
      report += `\n`;
    }

    report += `## 🔮 FUTURE PREDICTIONS\n\n`;
    if (state.psychProfile?.predictedEvolution) {
      report += `### Next 6 Months\n`;
      report += `${state.psychProfile.predictedEvolution.next6Months}\n\n`;

      report += `### Next 12 Months\n`;
      report += `${state.psychProfile.predictedEvolution.next12Months}\n\n`;

      report += `### Risk Factors\n`;
      for (const risk of state.psychProfile.predictedEvolution.riskFactors || []) {
        report += `- ⚠️ ${risk}\n`;
      }
      report += `\n`;
    }

    if (state.whatIfScenarios) {
      report += `### What-If Scenarios\n`;
      for (const scenario of state.whatIfScenarios) {
        report += `**${scenario.scenario}**\n`;
        report += `Outcome: ${scenario.outcome}\n`;
        report += `Likelihood: ${scenario.likelihood}\n\n`;
      }
    }

    report += `## 🎯 ACTIONABLE INSIGHTS\n\n`;
    report += `### Immediate Actions (This Week)\n`;
    if (state.universeAnalysis?.optimalPaths?.immediate) {
      for (const action of state.universeAnalysis.optimalPaths.immediate) {
        report += `- [ ] ${action}\n`;
      }
    }
    report += `\n`;

    report += `### Strategic Actions (This Quarter)\n`;
    if (state.universeAnalysis?.optimalPaths?.strategic) {
      for (const action of state.universeAnalysis.optimalPaths.strategic) {
        report += `- [ ] ${action}\n`;
      }
    }
    report += `\n`;

    report += `---\n\n`;
    report += `## 📈 EXCAVATION STATISTICS\n\n`;
    report += `| Metric | Value |\n`;
    report += `|--------|-------|\n`;
    report += `| Files Analyzed | ${state.codebaseAnalysis?.totalFiles || 'N/A'} |\n`;
    report += `| Lines of Code | ${state.codebaseAnalysis?.totalLines?.toLocaleString() || 'N/A'} |\n`;
    report += `| Languages Detected | ${Object.keys(state.codebaseAnalysis?.languages || {}).length} |\n`;
    report += `| Features Identified | ${state.logicalBoundaries?.features?.length || 0} |\n`;
    report += `| Decision Points | ${state.decisionPoints?.length || 0} |\n`;
    report += `| Parallel Universes | ${state.parallelUniverses?.length || 0} |\n`;
    report += `| Developer Personas | ${state.developerPatterns?.detectedDevelopers?.length || 0} |\n`;
    report += `| Stress Periods Found | ${state.stressIndicators?.highStressPeriods?.length || 0} |\n`;
    report += `| Critical Knowledge Gaps | ${state.knowledgeDistribution?.knowledgeGaps?.length || 0} |\n`;
    report += `| Confidence (Overall) | ${state.confidenceMetrics?.overall ? (state.confidenceMetrics.overall * 100).toFixed(1) + '%' : 'N/A'} |\n`;
    report += `| Team Health Score | ${state.psychProfile?.teamHealthScore || 'N/A'}/100 |\n\n`;

    report += `---\n`;
    report += `*🕰️ Temporal excavation complete. Time machine calibrated for future expeditions.*\n`;
    report += `*📡 Handed over to the day team at ${new Date().toLocaleTimeString()}*\n`;
    report += `*🌌 Status: **Mission Accomplished**. The past is now navigable. The future is simulatable.*\n`;

    return report;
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

  calculateDuration(startTime) {
    const start = new Date(startTime);
    const now = new Date();
    const diff = now - start;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  }

  generateHTMLReport(state) {
    // Generate a beautiful HTML version for the demo
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quantum Archaeologist - Morning Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', system-ui, sans-serif;
            background: linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%);
            color: #e8e8f0;
            min-height: 100vh;
            padding: 2rem;
        }
        .container { max-width: 1000px; margin: 0 auto; }
        .header {
            text-align: center;
            padding: 2rem;
            background: rgba(255,255,255,0.02);
            border-radius: 16px;
            margin-bottom: 2rem;
            border: 1px solid rgba(78, 205, 196, 0.3);
        }
        .header h1 { font-size: 2.5rem; background: linear-gradient(135deg, #4ecdc4, #95e1d3); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .header .subtitle { color: #95e1d3; margin-top: 0.5rem; }
        .metric-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        .metric-card {
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(78, 205, 196, 0.2);
            border-radius: 12px;
            padding: 1.5rem;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .metric-card:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(78, 205, 196, 0.15); }
        .metric-value { font-size: 2.5rem; font-weight: bold; color: #4ecdc4; }
        .metric-label { color: #95e1d3; font-size: 0.9rem; margin-top: 0.25rem; }
        .section {
            background: rgba(255,255,255,0.02);
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 12px;
            padding: 1.5rem;
            margin-bottom: 1.5rem;
        }
        .section h2 { color: #4ecdc4; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; }
        .universe-card {
            background: rgba(255,255,255,0.03);
            border-left: 4px solid #4ecdc4;
            padding: 1rem;
            margin: 0.5rem 0;
            border-radius: 0 8px 8px 0;
        }
        .universe-name { font-weight: bold; color: #95e1d3; }
        .universe-metrics { display: flex; gap: 1rem; margin-top: 0.5rem; font-size: 0.85rem; color: #aaa; }
        .health-bar { height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; margin: 0.5rem 0; }
        .health-fill { height: 100%; background: linear-gradient(90deg, #4ecdc4, #95e1d3); border-radius: 4px; }
        .dev-persona {
            display: flex; gap: 1rem; padding: 1rem; background: rgba(255,255,255,0.02); border-radius: 8px; margin: 0.5rem 0;
        }
        .dev-avatar { width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #4ecdc4, #95e1d3); display: flex; align-items: center; justify-content: center; font-weight: bold; color: #0f0f23; }
        .recommendation { padding: 1rem; border-radius: 8px; margin: 0.5rem 0; }
        .rec-critical { border-left: 4px solid #ff6b6b; background: rgba(255,107,107,0.1); }
        .rec-high { border-left: 4px solid #ffd93d; background: rgba(255,217,61,0.1); }
        .rec-medium { border-left: 4px solid #4ecdc4; background: rgba(78,205,196,0.1); }
        table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
        th, td { padding: 0.75rem; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.1); }
        th { color: #4ecdc4; }
        .footer { text-align: center; padding: 2rem; color: #666; font-size: 0.9rem; }
        .glow { animation: pulse 2s infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🕰️ QUANTUM ARCHAEOLOGIST</h1>
            <div class="subtitle">Temporal Excavation Report - ${new Date().toLocaleDateString()}</div>
            <div class="subtitle glow">Displacement: ${this.calculateDuration(state.startTime)} | Chrono-Coordinates: ${state.reconstructedHistory?.length || 0}</div>
        </div>

        <div class="metric-grid">
            <div class="metric-card"><div class="metric-value">${state.codebaseAnalysis?.totalFiles || 'N/A'}</div><div class="metric-label">Files Analyzed</div></div>
            <div class="metric-card"><div class="metric-value">${state.codebaseAnalysis?.totalLines?.toLocaleString() || 'N/A'}</div><div class="metric-label">Lines of Code</div></div>
            <div class="metric-card"><div class="metric-value">${state.reconstructedHistory?.length || 0}</div><div class="metric-label">Temporal Markers</div></div>
            <div class="metric-card"><div class="metric-value">${state.parallelUniverses?.length || 0}</div><div class="metric-label">Universes Explored</div></div>
            <div class="metric-card"><div class="metric-value">${state.developerPatterns?.detectedDevelopers?.length || 0}</div><div class="metric-label">Personas Identified</div></div>
            <div class="metric-card"><div class="metric-value">${state.psychProfile?.teamHealthScore || 'N/A'}/100</div><div class="metric-label">Team Health</div></div>
        </div>

        <div class="section">
            <h2>🧬 Code DNA</h2>
            <p><strong>Evolution Type:</strong> ${state.codeDNA?.evolutionType || 'Analyzing...'} | <strong>Mutation Rate:</strong> ${state.codeDNA?.mutationRate?.toFixed(2) || 'N/A'} | <strong>Diversity:</strong> ${state.codeDNA?.geneticDiversity ? (state.codeDNA.geneticDiversity * 100).toFixed(0) + '%' : 'N/A'}</p>
        </div>

        <div class="section">
            <h2>🔮 Reconstructed Problems</h2>
            ${(state.originalProblems || []).map(p => `<div class="universe-card"><div class="universe-name">${p.domain}: ${p.originalProblem}</div><div class="universe-metrics">Confidence: ${(p.confidence * 100).toFixed(0)}% | Constraints: ${p.constraints?.length || 0}</div></div>`).join('')}
        </div>

        <div class="section">
            <h2>🎯 Critical Decisions</h2>
            ${(state.decisionPoints || []).map(d => `<div class="universe-card"><div class="universe-name">${d.decision}</div><div class="universe-metrics">Chosen: ${d.chosen} | Impact: ${d.impact}</div></div>`).join('')}
        </div>

        <div class="section">
            <h2>🌌 Parallel Universes</h2>
            ${(state.parallelUniverses || []).map(u => `<div class="universe-card"><div class="universe-name">${u.name}</div><div class="universe-metrics">Viability: ${(u.viabilityScore * 100).toFixed(0)}% | Perf: ${u.metrics.performance} | Maint: ${u.metrics.maintainability} | DX: ${u.metrics.developerExperience}</div><p style="margin-top: 0.5rem; font-size: 0.9rem; color: #ccc;">${u.narrative}</p></div>`).join('')}
        </div>

        <div class="section">
            <h2>👥 Developer Personas</h2>
            ${(state.developerPatterns?.detectedDevelopers || []).map(d => `<div class="dev-persona"><div class="dev-avatar">${d.alias.charAt(0)}</div><div><strong>${d.alias}</strong> (${d.id})<br><small>${d.psychologicalProfile?.thinkingStyle} • ${d.contributions?.linesOfCode?.toLocaleString()} LOC</small></div></div>`).join('')}
        </div>

        <div class="section">
            <h2>📊 Team Health</h2>
            ${Object.entries(state.psychProfile?.healthDimensions || {}).map(([dim, score]) => `<div><strong>${dim}</strong><div class="health-bar"><div class="health-fill" style="width: ${score}%"></div></div><small>${score}/100</small></div>`).join('')}
        </div>

        <div class="section">
            <h2>🚨 Critical Recommendations</h2>
            ${(state.psychProfile?.recommendations || []).map(r => `<div class="recommendation rec-${r.priority.toLowerCase()}"><strong>[${r.priority}]</strong> ${r.action}<br><small>${r.rationale}</small></div>`).join('')}
        </div>

        <div class="footer">
            <p>🕰️ Temporal excavation complete. Time machine calibrated for future expeditions.</p>
            <p>📡 Handed over to the day team at ${new Date().toLocaleTimeString()}</p>
            <p class="glow">🌌 Status: <strong>Mission Accomplished</strong>. The past is now navigable. The future is simulatable.</p>
        </div>
    </div>
</body>
</html>`;
  }

  generateJSONReport(state) {
    return {
      metadata: {
        reportDate: new Date().toISOString(),
        duration: this.calculateDuration(state.startTime),
        version: '1.0.0'
      },
      codeDNA: state.codeDNA,
      originalProblems: state.originalProblems,
      decisionPoints: state.decisionPoints,
      businessContext: state.businessContext,
      reconstructedHistory: state.reconstructedHistory,
      timelineVisualization: state.timelineVisualization,
      parallelUniverses: state.parallelUniverses,
      universeAnalysis: state.universeAnalysis,
      psychProfile: state.psychProfile,
      developerPatterns: state.developerPatterns,
      teamDynamics: state.teamDynamics,
      stressIndicators: state.stressIndicators,
      knowledgeDistribution: state.knowledgeDistribution,
      communicationPatterns: state.communicationPatterns,
      confidenceMetrics: state.confidenceMetrics,
      predictions: state.psychProfile?.predictedEvolution,
      whatIfScenarios: state.whatIfScenarios
    };
  }

  printSummary(state) {
    console.log('\n' + '='.repeat(60));
    console.log('🕰️  QUANTUM ARCHAEOLOGIST - MORNING REPORT SUMMARY');
    console.log('='.repeat(60));
    console.log(`⏰ Excavation Duration: ${this.calculateDuration(state.startTime)}`);
    console.log(`🧬 Code DNA Sequenced: ${state.codeDNA?.genes?.length || 0} markers`);
    console.log(`🔮 Intent Markers: ${state.intentTimeline?.length || 0}`);
    console.log(`⏳ Temporal Coordinates: ${state.reconstructedHistory?.length || 0}`);
    console.log(`🌌 Parallel Universes: ${state.parallelUniverses?.length || 0}`);
    console.log(`👥 Developer Personas: ${state.developerPatterns?.detectedDevelopers?.length || 0}`);
    console.log(`📊 Team Health: ${state.psychProfile?.teamHealthScore || 'N/A'}/100`);
    console.log(`🎯 Overall Confidence: ${state.confidenceMetrics?.overall ? (state.confidenceMetrics.overall * 100).toFixed(1) + '%' : 'N/A'}`);
    console.log('='.repeat(60));
    console.log('🌅 Report saved to data/morning-report-[DATE].md/.html/.json');
    console.log('='.repeat(60) + '\n');
  }
}

module.exports = { MorningReporter };