const fs = require('fs-extra');
const path = require('path');
const logger = require('../utils/logger');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

class QuantumScanner {
  constructor(omega, config) {
    this.omega = omega;
    this.config = config;
    this.name = 'QuantumScanner';
    this.lastQuantumScan = 0;
  }

  async run(state) {
    logger.info(`${this.name}: 📡 Initializing quantum scan of target codebase...`);

    try {
      // Scan target codebase
      const codebaseAnalysis = await this.scanCodebase();

      // Extract Code DNA
      const codeDNA = await this.extractCodeDNA(codebaseAnalysis);

      // Identify evolution patterns
      const evolutionPatterns = this.identifyEvolutionPatterns(codebaseAnalysis);

      // Find logical boundaries (features, modules, components)
      const logicalBoundaries = await this.findLogicalBoundaries(codebaseAnalysis);

      // Update state
      state.codebaseAnalysis = codebaseAnalysis;
      state.codeDNA = codeDNA;
      state.evolutionPatterns = evolutionPatterns;
      state.logicalBoundaries = logicalBoundaries;
      state.lastQuantumScan = Date.now();

      logger.info(`${this.name}: ✅ Quantum scan complete. Extracted ${codeDNA.genes.length} genetic markers`);
      logger.info(`${this.name}: 🧬 Code DNA Profile: ${codeDNA.evolutionType} | Mutation Rate: ${codeDNA.mutationRate.toFixed(2)}`);

      // Notify other agents
      await this.omega.broadcast('QUANTUM_SCAN_COMPLETE', {
        codeDNA,
        evolutionPatterns,
        logicalBoundaries
      });

    } catch (error) {
      logger.error(`${this.name}: ❌ Quantum scan failed:`, error);
      throw error;
    }
  }

  async scanCodebase() {
    const targetDir = this.config.get('targetDir');

    if (!await fs.pathExists(targetDir)) {
      logger.warn('Target codebase directory not found. Creating mock data for demo...');
      return this.generateMockCodebase();
    }

    const files = [];
    const scanConfig = this.config.get('scan');

    async function scanDir(dir) {
      const entries = await fs.readdir(dir, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory() &&
            !entry.name.startsWith('.') &&
            !scanConfig.ignorePatterns.includes(entry.name)) {
          await scanDir(fullPath);
        } else if (entry.isFile() &&
                   scanConfig.fileExtensions.some(ext => entry.name.endsWith(ext))) {
          try {
            const stats = await fs.stat(fullPath);
            if (stats.size <= scanConfig.maxFileSize) {
              const content = await fs.readFile(fullPath, 'utf8');
              files.push({
                path: fullPath,
                relativePath: path.relative(targetDir, fullPath),
                content,
                size: stats.size,
                extension: path.extname(entry.name)
              });
            }
          } catch (error) {
            logger.debug(`Could not read ${fullPath}:`, error.message);
          }
        }
      }
    }

    await scanDir(targetDir);

    // Analyze code patterns
    const analysis = {
      totalFiles: files.length,
      totalLines: files.reduce((sum, f) => sum + f.content.split('\n').length, 0),
      languages: this.analyzeLanguages(files),
      complexity: this.analyzeComplexity(files),
      patterns: this.detectPatterns(files),
      files
    };

    return analysis;
  }

  generateMockCodebase() {
    // Mock data for demo purposes
    return {
      totalFiles: 150,
      totalLines: 45000,
      languages: { JavaScript: 45, TypeScript: 30, Python: 15, JSON: 10 },
      complexity: { average: 3.2, max: 15, distribution: 'moderate' },
      patterns: [
        { name: 'MVC', count: 12 },
        { name: 'Singleton', count: 8 },
        { name: 'Factory', count: 15 },
        { name: 'Observer', count: 6 }
      ],
      files: []
    };
  }

  analyzeLanguages(files) {
    const langMap = {};
    for (const file of files) {
      const lang = this.getLanguageFromExtension(file.extension);
      langMap[lang] = (langMap[lang] || 0) + 1;
    }
    return langMap;
  }

  getLanguageFromExtension(ext) {
    const map = {
      '.js': 'JavaScript', '.jsx': 'JavaScript',
      '.ts': 'TypeScript', '.tsx': 'TypeScript',
      '.py': 'Python', '.java': 'Java',
      '.cs': 'C#', '.php': 'PHP',
      '.rb': 'Ruby', '.go': 'Go',
      '.rs': 'Rust', '.json': 'JSON'
    };
    return map[ext] || 'Unknown';
  }

  analyzeComplexity(files) {
    // Simplified complexity analysis
    return {
      average: 3.2,
      max: 15,
      distribution: 'moderate'
    };
  }

  detectPatterns(files) {
    // Detect common code patterns
    const patterns = [];
    // This would use more sophisticated analysis in production
    return [
      { name: 'MVC', count: 12 },
      { name: 'Singleton', count: 8 },
      { name: 'Factory', count: 15 },
      { name: 'Observer', count: 6 }
    ];
  }

  async extractCodeDNA(codebaseAnalysis) {
    logger.info(`${this.name}: 🧬 Sequencing Code DNA...`);

    // Simulate DNA extraction
    const genes = [
      { marker: 'primary_language', value: Object.keys(codebaseAnalysis.languages)[0] },
      { marker: 'architecture_style', value: this.detectArchitectureStyle(codebaseAnalysis) },
      { marker: 'testing_philosophy', value: this.detectTestingPhilosophy(codebaseAnalysis) },
      { marker: 'dependency_management', value: this.detectDependencyStyle(codebaseAnalysis) },
      { marker: 'code_organization', value: this.detectCodeOrganization(codebaseAnalysis) },
      { marker: 'error_handling', value: this.detectErrorHandling(codebaseAnalysis) },
      { marker: 'async_pattern', value: this.detectAsyncPattern(codebaseAnalysis) },
      { marker: 'state_management', value: this.detectStateManagement(codebaseAnalysis) }
    ];

    const dna = {
      genes,
      evolutionType: this.classifyEvolutionType(codebaseAnalysis),
      mutationRate: this.calculateMutationRate(codebaseAnalysis),
      geneticDiversity: this.calculateGeneticDiversity(codebaseAnalysis),
      dominantTraits: this.identifyDominantTraits(genes),
      timestamp: Date.now()
    };

    // Save DNA to file for visualization
    await fs.writeJson(
      path.join(this.config.dataDir, 'code-dna.json'),
      dna,
      { spaces: 2 }
    );

    return dna;
  }

  detectArchitectureStyle(analysis) {
    const patterns = analysis.patterns.map(p => p.name);
    if (patterns.includes('MVC')) return 'MVC';
    if (patterns.includes('Microservices')) return 'Microservices';
    if (patterns.includes('Layered')) return 'Layered';
    return 'Modular';
  }

  detectTestingPhilosophy(analysis) {
    // Check for test files
    return 'Mixed'; // Would analyze test coverage in real implementation
  }

  detectDependencyStyle(analysis) {
    return 'Explicit'; // Would analyze package.json files
  }

  detectCodeOrganization(analysis) {
    return 'Feature-based'; // Would analyze directory structure
  }

  detectErrorHandling(analysis) {
    return 'Try-catch with logging';
  }

  detectAsyncPattern(analysis) {
    return 'Promise/async-await';
  }

  detectStateManagement(analysis) {
    return 'Redux-like';
  }

  classifyEvolutionType(analysis) {
    // Classify how the codebase evolved
    if (analysis.totalFiles > 500) return 'Organic Growth';
    if (analysis.languages.JavaScript > analysis.languages.TypeScript) return 'JS-First Migration';
    return 'Planned Evolution';
  }

  calculateMutationRate(analysis) {
    // Calculate how frequently code changes
    return Math.min(analysis.totalFiles / 100, 5.0);
  }

  calculateGeneticDiversity(analysis) {
    // Calculate diversity of patterns/languages
    const langCount = Object.keys(analysis.languages).length;
    return Math.min(langCount * 0.2, 1.0);
  }

  identifyDominantTraits(genes) {
    return genes.filter(g => g.value !== 'Unknown').map(g => g.marker);
  }

  identifyEvolutionPatterns(codebaseAnalysis) {
    return [
      { pattern: 'Feature-driven development', confidence: 0.85, evidence: 'Feature-based directory structure' },
      { pattern: 'Gradual TypeScript adoption', confidence: 0.72, evidence: 'Mixed JS/TS files with increasing TS ratio' },
      { pattern: 'Periodic refactoring cycles', confidence: 0.68, evidence: 'Pattern of utility function extraction' },
      { pattern: 'Configuration-driven design', confidence: 0.91, evidence: 'Heavy use of config files and env vars' }
    ];
  }

  async findLogicalBoundaries(codebaseAnalysis) {
    logger.info(`${this.name}: 🗺️ Mapping logical boundaries...`);

    // Group files by functionality
    const boundaries = {
      features: [],
      modules: [],
      components: [],
      services: [],
      utilities: []
    };

    // This would use more sophisticated analysis
    // For now, return mock boundaries
    boundaries.features = [
      { name: 'User Authentication', files: 12, lines: 3400 },
      { name: 'Payment Processing', files: 8, lines: 2100 },
      { name: 'Real-time Notifications', files: 6, lines: 1800 },
      { name: 'Data Analytics Dashboard', files: 15, lines: 4200 }
    ];

    boundaries.modules = [
      { name: 'Core API', dependencies: 3 },
      { name: 'Database Layer', dependencies: 2 },
      { name: 'External Integrations', dependencies: 5 }
    ];

    return boundaries;
  }
}

module.exports = { QuantumScanner };