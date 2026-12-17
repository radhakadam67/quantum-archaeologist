# 🕰️ Quantum Archaeologist

**AI Time Machine for Code Evolution** - Reconstructs lost commit history, simulates alternate code realities, and profiles developer psychology from code artifacts alone.

Built with **Tirion** (Sonar) and **Omega** (Future AGI) for the [Night Shift Hackathon](https://www.wemakedevs.org/hackathons/nightshift).

## 🌌 What It Does

Quantum Archaeologist is an AI agent team that works overnight to:

1. **🧬 Extract Code DNA** - Sequences the genetic blueprint of your codebase
2. **🔮 Reconstruct Intent** - Discovers the original problems and decisions behind every feature
3. **⏳ Build Time Machine** - Creates a navigable timeline of code evolution with reconstructed commits
4. **🌌 Simulate Parallel Universes** - Explores "what if" scenarios for key architectural decisions
5. **👥 Profile Developer Psychology** - Analyzes team dynamics, stress patterns, and knowledge distribution from code alone
6. **🌅 Generate Morning Report** - Delivers a comprehensive temporal excavation report

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    QUANTUM ARCHAEOLOGIST                     │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ Quantum      │  │ Intent       │  │ Time         │       │
│  │ Scanner      │──▶│ Analyzer     │──▶│ Machine      │       │
│  └──────────────┘  └──────────────┘  └──────┬───────┘       │
│         │                │                   │               │
│         ▼                ▼                   ▼               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ Universe     │  │ Psych        │  │ Morning      │       │
│  │ Simulator    │  │ Profiler     │  │ Reporter     │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
├─────────────────────────────────────────────────────────────┤
│  OMEGA: Persistence, Orchestration, Checkpointing           │
│  TIRION: Code Generation, SonarQube Verification            │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 22.18+
- Tirion installed (`curl -fsSL https://raw.githubusercontent.com/tirioncode/tirion/main/install.sh | sh`)
- Omega installed (`npm i -g @future-agi/omega`)

### Installation
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/quantum-archaeologist.git
cd quantum-archaeologist

# Install dependencies
npm install

# Install Omega packages
npm install @future-agi/omega-core @future-agi/omega-sdk @future-agi/omega-memory

# Set up Omega
omega setup
```

### Configuration
1. Create a `.env` file with your credentials:
```env
TIRION_API_KEY=your_tirion_key
SONARQUBE_ENDPOINT=https://sonarcloud.io
SONARQUBE_TOKEN=your_sonar_token
GITHUB_TOKEN=your_github_token
GITHUB_OWNER=your_username
GITHUB_REPO=quantum-archaeologist
```

2. Place your target codebase in `target-codebase/` directory

### Run the Night Shift
```bash
# Start the temporal excavation (runs for 6+ hours)
npm start

# Or run with Omega for full persistence
omega run src/index.js
```

## 📁 Project Structure

```
quantum-archaeologist/
├── src/
│   ├── index.js                 # Main entry point
│   ├── core/
│   │   └── omega.js             # Omega persistence & orchestration
│   ├── config/
│   │   └── index.js             # Configuration management
│   ├── agents/
│   │   ├── quantum-scanner.js   # Code DNA extraction
│   │   ├── intent-analyzer.js   # Intent reconstruction
│   │   ├── time-machine.js      # Temporal timeline building
│   │   ├── universe-simulator.js # Parallel universe simulation
│   │   ├── psych-profiler.js    # Developer psychology analysis
│   │   └── morning-reporter.js  # Report generation
│   └── utils/
│       └── logger.js            # Winston logger
├── data/                        # Persistence & output
│   ├── omega-state.json         # Omega checkpoints
│   ├── code-dna.json            # Extracted Code DNA
│   ├── timeline-visualization.json
│   ├── commit-history.json
│   └── morning-report-*.md/html/json
├── logs/                        # Execution logs
├── target-codebase/             # Your codebase to analyze
├── runs/                        # 6-hour run logs (for submission)
└── package.json
```

## 🤖 Agent Details

### 1. Quantum Scanner (Phase 1)
- Scans entire codebase
- Extracts "Code DNA" - genetic markers of evolution
- Identifies architectural patterns and logical boundaries
- Outputs: `code-dna.json`, evolution patterns, logical boundaries

### 2. Intent Analyzer (Phase 2)
- Reconstructs original problems from code artifacts
- Identifies critical decision points with alternatives
- Recovers business context and milestones
- Outputs: Intent timeline with confidence scores

### 3. Time Machine (Phase 3)
- Builds navigable temporal timeline
- Generates reconstructed commit history
- Creates visualization data for timeline UI
- Outputs: `timeline-visualization.json`, `commit-history.json`

### 4. Universe Simulator (Phase 4)
- Simulates parallel universes at decision points
- Projects consequences of alternative choices
- Calculates metrics for each universe
- Outputs: Universe comparison matrix, optimal paths

### 5. Psych Profiler (Phase 5)
- Analyzes developer fingerprints from code style
- Reconstructs team dynamics and social graph
- Identifies stress periods and burnout indicators
- Maps knowledge distribution and bus factors
- Outputs: Complete psychological profile with recommendations

### 6. Morning Reporter (Final)
- Generates comprehensive markdown/HTML/JSON report
- Includes executive summary, metrics, and action items
- Beautiful HTML version for demo presentation

## 🌅 Morning Report Preview

The morning report includes:

- **Code DNA Analysis** - Evolution type, mutation rate, genetic diversity
- **Intent Reconstruction** - Original problems, constraints, hidden requirements
- **Temporal Timeline** - 200+ reconstructed commits with confidence scores
- **Parallel Universes** - 5+ alternate realities with viability metrics
- **Developer Psychology** - 4 personas, team health score, bus factors
- **Actionable Insights** - Immediate and strategic recommendations
- **Future Predictions** - 6/12 month evolution forecasts

## 🔧 Tirion Integration

Tirion is used for:
- Generating commit messages for reconstructed history
- Writing documentation for undocumented code
- Creating Architecture Decision Records (ADRs)
- All code verified by SonarQube quality gate

## ⚡ Omega Integration

Omega provides:
- **Persistence**: 30-minute checkpoints save all agent progress
- **Orchestration**: Agents communicate via event bus
- **Recovery**: "Pull-the-plug" test - kill and restart, continues from checkpoint
- **Long-running**: 6+ hour unattended execution

## 📊 Demo Checklist

For hackathon submission:

- [ ] Public GitHub repo with this project
- [ ] SonarQube Cloud project connected, quality gate passing
- [ ] 6-hour run log in `runs/` directory
- [ ] Pull-the-plug test recorded (stop → restart → continues)
- [ ] 3-minute demo video showing:
  - Tirion building agents with SonarQube checks
  - Omega agents working overnight
  - Pull-the-plug recovery
  - Morning report (HTML version)
- [ ] Feedback form submitted
- [ ] Social media posts (X + LinkedIn) with tags

## 🎯 Hackathon Categories

This project targets:
- **Best use of both tools** (primary)
- **Best use of Tirion** (code generation + SonarQube)
- **Best use of Omega** (persistence + orchestration)
- **Best Morning Report** (comprehensive temporal excavation report)
- **Best Social Media Post** (time machine for code is highly shareable)

## 📜 License

MIT