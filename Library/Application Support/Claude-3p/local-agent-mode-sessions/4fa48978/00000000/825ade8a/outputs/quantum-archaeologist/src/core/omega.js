const fs = require('fs-extra');
const path = require('path');
const { EventEmitter } = require('events');
const logger = require('../utils/logger');

class Omega extends EventEmitter {
  constructor() {
    super();
    this.stateFile = path.join(__dirname, '../../data/omega-state.json');
    this.checkpointInterval = 30 * 60 * 1000; // 30 minutes
    this.lastCheckpoint = null;
    this.isRunning = false;
  }

  async initialize() {
    logger.info('🔧 Initializing Omega Temporal Framework...');

    // Ensure data directory exists
    await fs.ensureDir(path.dirname(this.stateFile));

    // Load existing state if available
    try {
      const exists = await fs.pathExists(this.stateFile);
      if (exists) {
        const state = await fs.readJson(this.stateFile);
        this.lastCheckpoint = state.lastCheckpoint || Date.now();
        logger.info('📂 Loaded existing Omega temporal state');
      }
    } catch (error) {
      logger.warn('Could not load existing state:', error.message);
    }

    this.isRunning = true;

    // Start checkpoint timer
    this.startCheckpointTimer();

    logger.info('✅ Omega Temporal Framework initialized');
  }

  async saveState(state) {
    if (!this.isRunning) return;

    const checkpoint = {
      timestamp: Date.now(),
      lastCheckpoint: this.lastCheckpoint,
      state: state,
      agents: {
        quantumScanner: { lastRun: state.lastQuantumScan || 0, progress: state.codeDNA ? 'complete' : 'pending' },
        intentAnalyzer: { lastRun: state.lastIntentAnalysis || 0, progress: state.intentTimeline.length > 0 ? 'complete' : 'pending' },
        timeMachine: { lastRun: state.lastTimeMachine || 0, progress: state.reconstructedHistory.length > 0 ? 'complete' : 'pending' },
        universeSimulator: { lastRun: state.lastUniverseSim || 0, progress: state.parallelUniverses.length > 0 ? 'complete' : 'pending' },
        psychProfiler: { lastRun: state.lastPsychProfile || 0, progress: state.psychProfile ? 'complete' : 'pending' }
      }
    };

    await fs.writeJson(this.stateFile, checkpoint, { spaces: 2 });
    this.lastCheckpoint = Date.now();

    logger.debug('💾 Temporal state checkpoint saved');
  }

  async loadState() {
    try {
      const exists = await fs.pathExists(this.stateFile);
      if (exists) {
        const data = await fs.readJson(this.stateFile);
        return data.state;
      }
    } catch (error) {
      logger.error('Failed to load temporal state:', error);
    }
    return null;
  }

  async waitForNextCycle() {
    // Wait between phases
    await new Promise(resolve => setTimeout(resolve, 5 * 60 * 1000)); // 5 minutes
  }

  async shouldStop() {
    // Check for stop file
    const stopFile = path.join(__dirname, '../../data/stop.flag');
    try {
      const exists = await fs.pathExists(stopFile);
      if (exists) {
        await fs.remove(stopFile);
        return true;
      }
    } catch (error) {
      logger.warn('Error checking temporal stop flag:', error);
    }
    return false;
  }

  startCheckpointTimer() {
    setInterval(async () => {
      if (this.isRunning) {
        const currentState = await this.loadState();
        if (currentState) {
          await this.saveState(currentState);
        }
      }
    }, this.checkpointInterval);
  }

  async stop() {
    this.isRunning = false;
    logger.info('🛑 Omega Temporal Framework stopped');
  }

  // Agent communication methods
  async broadcast(message, data) {
    this.emit(message, data);
  }

  async subscribe(agent, message, callback) {
    this.on(message, callback);
  }

  // Persistence test methods for "pull-the-plug" demo
  async simulateCrash() {
    logger.info('💥 Simulating temporal collapse...');
    this.isRunning = false;
    // Don't save state to simulate crash
    throw new Error('Simulated temporal collapse');
  }

  async simulateRecovery() {
    logger.info('🔄 Simulating temporal recovery...');
    this.isRunning = true;
    const state = await this.loadState();
    if (state) {
      logger.info(`✅ Recovered temporal state from ${new Date(state.startTime).toLocaleString()}`);
      logger.info(`📊 Recovery complete: ${state.reconstructedHistory.length} history points restored`);
      return state;
    }
    return null;
  }
}

module.exports = { Omega };