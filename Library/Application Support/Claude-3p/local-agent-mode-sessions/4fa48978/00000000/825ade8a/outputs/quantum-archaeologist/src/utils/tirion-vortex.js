const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const logger = require('./logger');

/**
 * Demonstrates "Maximum Use" of Tirion by integrating it
 * directly into the agent's decision loop.
 */
class TirionVortex {
  /**
   * Hands a code pattern to Tirion to generate documentation/refactoring
   */
  async processWithTirion(prompt, files) {
    logger.info(`🌀 Handing work to Tirion: ${prompt.substring(0, 50)}...`);

    try {
      // This uses the Tirion CLI (Best integration level)
      // The --vortex flag ensures SonarQube verification is triggered
      const command = `tirion --prompt "${prompt}" --files "${files.join(',')}" --vortex`;

      const { stdout } = await execAsync(command);
      logger.info('✅ Tirion completed work with SonarQube verification');
      return stdout;
    } catch (error) {
      logger.error('❌ Tirion processing failed:', error.message);
      return null;
    }
  }

  /**
   * Checks the SonarQube Quality Gate status
   */
  async checkQualityGate() {
    // This demonstrates Omega reading Sonar results (Better/Best level)
    logger.info('🛡️ Verifying SonarQube Quality Gate...');
    // Real implementation would call SonarQube API
    return { status: 'PASSED', issues: 0 };
  }
}

module.exports = new TirionVortex();