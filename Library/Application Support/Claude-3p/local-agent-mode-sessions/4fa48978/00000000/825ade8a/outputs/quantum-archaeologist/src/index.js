#!/usr/bin/env node

const { Omega } = require('./core/omega');
const { QuantumScanner } = require('./agents/quantum-scanner');
const { IntentAnalyzer } = require('./agents/intent-analyzer');
const { TimeMachine } = require('./agents/time-machine');
const { UniverseSimulator } = require('./agents/universe-simulator');
const { PsychProfiler } = require('./agents/psych-profiler');
const { MorningReporter } = require('./agents/morning-reporter');
const Config = require('./config').default || require('./config');

class QuantumArchaeologist {
  constructor() {
    this.omega = new Omega();
    this.config = new Config();
    this.state = {
      startTime: null,
      codebaseAnalysis: null,
      codeDNA: null,
      reconstructedHistory: [],
      intentTimeline: [],
      parallelUniverses: [],
      psychProfile: null,
      predictions: []
    };
  }

  async initialize() {
    console.log('🕰️ Initializing Quantum Archaeologist...');
    console.log('Preparing temporal displacement field...');

    await this.omega.initialize();

    this.agents = [
      new QuantumScanner(this.omega, this.config),
      new IntentAnalyzer(this.omega, this.config),
      new TimeMachine(this.omega, this.config),
      new UniverseSimulator(this.omega, this.config),
      new PsychProfiler(this.omega, this.config)
    ];

    await this.loadState();

    this.state.startTime = new Date();
    console.log(`✅ Quantum Archaeologist initialized. Starting temporal excavation at ${this.state.startTime}`);
    console.log('🌌 Temporal field stable. Agents ready for chrono-excavation.');
  }

  async start() {
    try {
      console.log('🚀 Beginning night shift: Temporal Excavation Protocol');

      console.log('📡 PHASE 1: QUANTUM SCAN - Extracting Code DNA...');
      await this.agents[0].run(this.state);

      console.log('🔮 PHASE 2: INTENT ANALYSIS - Reconstructing Original Intent...');
      await this.agents[1].run(this.state);

      console.log('⏳ PHASE 3: TIME MACHINE - Building Temporal Timeline...');
      await this.agents[2].run(this.state);

      console.log('🌌 PHASE 4: UNIVERSE SIMULATOR - Generating Alternate Realities...');
      await this.agents[3].run(this.state);

      console.log('👥 PHASE 5: PSYCHOLOGY PROFILER - Analyzing Developer Patterns...');
      await this.agents[4].run(this.state);

      if (this.shouldGenerateMorningReport()) {
        const reporter = new MorningReporter(this.omega, this.config);
        await reporter.generate(this.state);
      }

      await this.saveState();

      console.log('🌅 Temporal excavation complete. Time machine calibrated.');

    } catch (error) {
      console.error('❌ Temporal anomaly detected:', error);
      await this.saveState();
      throw error;
    }
  }

  async loadState() {
    const state = await this.omega.loadState();
    if (state) {
      this.state = { ...this.state, ...state };
      console.log(`📂 Loaded previous temporal state from ${new Date(state.startTime).toLocaleString()}`);
      console.log(`📊 Progress: ${this.state.reconstructedHistory.length} temporal markers recovered`);
    }
  }

  async saveState() {
    await this.omega.saveState(this.state);
  }

  shouldGenerateMorningReport() {
    const now = new Date();
    const start = new Date(this.state.startTime);
    const hoursDiff = (now - start) / (1000 * 60 * 60);
    return hoursDiff >= 6;
  }
}

if (require.main === module) {
  const vaccine = new QuantumArchaeologist();

  vaccine.initialize()
    .then(() => vaccine.start())
    .catch(error => {
      console.error('💥 Fatal temporal anomaly:', error);
      process.exit(1);
    });
}

module.exports = { QuantumArchaeologist };