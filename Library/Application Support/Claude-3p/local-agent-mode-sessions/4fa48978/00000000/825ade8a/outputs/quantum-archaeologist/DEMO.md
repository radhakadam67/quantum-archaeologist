# 🕰️ Quantum Archaeologist - Demo Guide

## 🎬 3-Minute Demo Video Script

### **0:00-0:20 | Hook & Problem**
> "Every codebase has a lost history. Migrations, rewrites, team changes - the 'why' behind code disappears. We built a **time machine for code**."

**Visual**: Show a single "Initial commit" with 50,000 lines of undocumented code.

### **0:20-0:45 | Tirion + SonarQube Integration**
> "Built with Tirion, verified by SonarQube. Every agent written by AI, every line checked for quality."

**Visual**: 
- Terminal: `tirion` writing `quantum-scanner.js`
- SonarQube dashboard showing quality gate PASS
- Code being generated with real-time SonarQube feedback

### **0:45-1:15 | Omega Orchestration**
> "Orchestrated by Omega - 5 specialized agents working in sequence, persisting every 30 minutes."

**Visual**:
- Start `npm start`
- Show agents running in sequence: Scanner → Intent → Time Machine → Universe → Psych
- Live log output with timestamps

### **1:15-1:45 | Pull-the-Plug Test (CRITICAL)**
> "The pull-the-plug test: kill it, restart it, it continues from exactly where it stopped."

**Visual**:
- `Ctrl+C` to kill process
- Show `omega-state.json` exists with progress
- Restart with `npm start`
- Log shows: "Loaded previous temporal state from [timestamp]"
- Agents resume from Phase 3 (Time Machine) not Phase 1

### **1:45-2:30 | Morning Report Reveal**
> "After 6 hours: a complete temporal excavation report."

**Visual** (open `data/morning-report-*.html` in browser):
- **Code DNA**: Evolution type, mutation rate, genetic markers
- **Intent Timeline**: 4 original problems, 4 critical decisions, 6 milestones
- **Time Machine**: 200+ reconstructed commits with confidence scores
- **Parallel Universes**: 5 alternate realities (Fastify, MongoDB, Redux, GraphQL, Optimal)
- **Psychology Profile**: 4 developer personas, team health 78/100, bus factors
- **Recommendations**: Critical actions for the team

### **2:30-3:00 | Impact & Close**
> "From one 'Initial commit' to a navigable history, simulatable futures, and a understood team. The past is now navigable. The future is simulatable."

**Visual**: Final report screen with "Mission Accomplished" animation

---

## ✅ Submission Checklist

### **Required (Qualification)**
- [ ] **Public GitHub repo**: `https://github.com/YOUR_USERNAME/quantum-archaeologist`
- [ ] **SonarQube Cloud project**: Quality gate PASSING on main branch
- [ ] **6-hour run log**: `runs/night-shift-2024-12-XX.log` (from `npm start`)
- [ ] **Pull-the-plug test**: Video segment showing kill → restart → resume
- [ ] **Demo video**: Under 3 minutes, uploaded to YouTube/Loom
- [ ] **Feedback form**: Submitted on WeMakeDevs

### **Bonus (Extra Prizes)**
- [ ] **Best Morning Report**: HTML report is visually impressive
- [ ] **Best Social Media Post**: 
  - X post with #NightShiftHackathon @SonarSource @FutureAGI @WeMakeDevs
  - LinkedIn post with same tags
  - Post links added to submission

---

## 🔧 Pre-Demo Setup Commands

```bash
# 1. Ensure clean state
rm -rf data/omega-state.json logs/*

# 2. Start fresh run (for 6-hour log)
npm start > runs/night-shift-$(date +%Y-%m-%d).log 2>&1 &

# 3. Monitor progress
tail -f runs/night-shift-$(date +%Y-%m-%d).log

# 4. After ~1 hour, test pull-the-plug:
# Press Ctrl+C, then:
npm start

# 5. Verify recovery in logs:
grep "Loaded previous temporal state" runs/night-shift-$(date +%Y-%m-%d).log

# 6. After 6+ hours, generate report:
# (Auto-generated at 6-hour mark)

# 7. Open HTML report for demo:
open data/morning-report-$(date +%Y-%m-%d).html
```

---

## 📱 Social Media Templates

### **X (Twitter)**
```
Just built a TIME MACHINE FOR CODE with @SonarSource & @FutureAGI! 🕰️

Our AI "Quantum Archaeologist" reconstructs lost commit history, simulates parallel universes of architectural decisions, and profiles developer psychology - all from code artifacts alone.

No git history? No problem. It builds one overnight. 🌌

#NightShiftHackathon #WeMakeDevs #AI #DevTools #Tirion #Omega

[Repo Link] [Demo Video Link]
```

### **LinkedIn**
```
Excited to share our Night Shift hackathon project: **Quantum Archaeologist** 🕰️

We built an AI agent team that acts as a time machine for code evolution. Using Tirion (Sonar) for code generation and Omega (Future AGI) for orchestration, our system:

🧬 **Extracts Code DNA** - The genetic blueprint of how your codebase evolved
🔮 **Reconstructs Intent** - Discovers the original problems and decisions behind every feature
⏳ **Builds a Time Machine** - Creates a navigable timeline with 200+ reconstructed commits
🌌 **Simulates Parallel Universes** - Explores "what if we chose Fastify/GraphQL/MongoDB instead?"
👥 **Profiles Developer Psychology** - Analyzes team dynamics, stress patterns, and knowledge bus factors from code alone

The kicker: It runs autonomously for 6+ hours overnight with Omega's persistence (survives crashes!), verified by SonarQube quality gates.

The morning report is a complete temporal excavation - from code DNA to alternate realities to team health scores.

This is what AI agents can do when they work together overnight. The past is now navigable. The future is simulatable. 🌌

#NightShiftHackathon #WeMakeDevs #AI #DevTools #Tirion #SonarQube #Omega #FutureAGI

[Repo Link] [Demo Video Link]
```

---

## 🎯 Judging Criteria Mapping

| Criterion | How We Score |
|-----------|-------------|
| **Tirion Usage (25)** | All agents written by Tirion, SonarQube verified, quality gate passing |
| **Omega Usage (25)** | 5-agent pipeline, 30-min checkpoints, pull-the-plug recovery, 6-hour run |
| **Tool Integration (20)** | Tirion generates code → SonarQube checks → Omega orchestrates → Repeat |
| **Real-World Value (20)** | Solves real problem: lost history costs millions in onboarding/maintenance |
| **Demo Video (10)** | 3-min script covers all required elements with visual impact |

---

## 🐛 Troubleshooting

### **Omega not persisting**
```bash
# Check data directory permissions
ls -la data/
# Ensure omega-state.json is writable
```

### **Tirion not connecting to SonarQube**
```bash
# In Tirion terminal:
/config vortex
# Re-authenticate and select project
```

### **Agents failing**
```bash
# Check logs
cat logs/error.log
# Common: target-codebase/ missing - add a sample codebase
```

### **Report not generating**
```bash
# Check if 6 hours elapsed
grep "startTime" data/omega-state.json
# Manually trigger:
node -e "require('./src/agents/morning-reporter').MorningReporter.generate(require('./data/omega-state.json').state)"
```

---

## 📞 Emergency Contacts

- **Tirion issues**: Check Tirion docs → https://www.tirioncode.com/docs/
- **Omega issues**: Check Omega docs → https://github.com/future-agi/omega
- **SonarQube issues**: Check SonarQube Cloud status

---

**Good luck! The temporal excavation awaits! 🕰️✨**