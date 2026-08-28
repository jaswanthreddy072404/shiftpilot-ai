# ShiftPilot — Autonomous Service-Center Queue Orchestrator

A production-quality **AI-powered queue management system** that demonstrates autonomous staffing optimization, demand forecasting, and dynamic agent allocation for modern service centers.

## 🎯 Features

### Core Capabilities
✅ **Real-time Queue Monitoring** — Live queue health tracking with SLA risk prediction  
✅ **Demand Forecasting** — ML-ready arrival volume and service-time prediction  
✅ **AI Staffing Optimizer** — Multi-candidate allocation solutions with scoring  
✅ **Outcome Simulation** — Before/after impact analysis  
✅ **Agent Skill Matching** — Dynamic allocation based on competency matrix  
✅ **Autonomous Replanning** — Automatic adjustments to disruptions  
✅ **Disruption Simulator** — Test demand spikes and agent unavailability  

### 7 Comprehensive Pages

1. **Overview** — Command-center dashboard with KPIs, queue health, and recommendations
2. **Queue Monitor** — Real-time queue metrics and dynamics charts
3. **AI Allocation** — Candidate solutions, agent skills matrix, optimal selection
4. **Simulation** — Disruption scenarios with dynamic vs fixed staffing comparison
5. **Agents** — Team management, skills, utilization, and availability tracking
6. **Forecasts** — Predictive analytics for arrivals, service time, delays, and SLA risk
7. **Decision History** — Timeline of autonomous AI decisions and system events

## 🎨 Design System

- **Dark AI Operations Center** aesthetic — professional and futuristic
- **Glassmorphism** cards with subtle gradients and glow effects
- **Cyan/Green/Red** accent colors for status indication
- **Responsive** desktop and tablet layouts
- **Interactive** controls and real-time updates

## 📊 Key Metrics Demonstrated

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Average Wait Time | 14.8 min | 6.3 min | ↓ 58% |
| SLA Breach Risk | 71% | 17% | ↓ 72% |
| Agent Utilization | 68% | 83% | ↑ 11% |
| Queue Length | 45 | 21 | ↓ 53% |

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ ([download](https://nodejs.org/))
- **npm** or **yarn**

### Installation

```bash
# Clone the repository (or navigate to the project)
cd shiftpilot-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open automatically at `http://localhost:5173`

### Build for Production

```bash
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── KPICard.tsx      # Key performance indicator cards
│   ├── Sidebar.tsx      # Navigation sidebar
│   └── TopBar.tsx       # Top navigation bar
├── pages/               # Full page components
│   ├── Overview.tsx     # Main dashboard
│   ├── QueueMonitor.tsx # Queue analytics
│   ├── AIAllocation.tsx # Staffing optimizer
│   ├── Simulation.tsx   # Disruption simulator
│   ├── Agents.tsx       # Agent management
│   ├── Forecasts.tsx    # Predictive analytics
│   └── DecisionHistory.tsx  # Event timeline
├── types/               # TypeScript interfaces
├── utils/
│   ├── mockData.ts      # Realistic demo data
│   └── helpers.ts       # Utility functions
├── App.tsx              # Main application
├── main.tsx             # React entry point
└── index.css            # Global styles
```

## 🔧 Technology Stack

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS (custom dark theme)
- Recharts (data visualization)
- Lucide Icons
- Vite (build tool)

**Design:**
- Tailwind CSS for styling
- Custom dark theme configuration
- Responsive grid layouts
- Glassmorphism effects

**Data:**
- Mock data generation
- TypeScript interfaces for type safety
- Real-time state management with React hooks

## 💡 How It Works

### 1. **Monitoring Phase**
The system continuously monitors queue metrics in real-time, tracking customer arrivals, service times, and current staffing levels.

### 2. **Forecasting Phase**
AI predicts demand for the next 60 minutes using historical patterns and identifies potential bottlenecks.

### 3. **Assessment Phase**
SLA breach probability is calculated for each queue, determining which services are at risk.

### 4. **Planning Phase**
Multiple candidate allocation strategies are generated and scored based on:
- Wait time reduction
- SLA risk mitigation
- Agent skill compatibility
- Minimal disruption to operations
- Utilization optimization

### 5. **Simulation Phase**
The recommended allocation is simulated to predict outcomes before implementation.

### 6. **Selection Phase**
The optimal strategy is selected based on a composite score.

### 7. **Execution Phase**
Agents are reallocated autonomously, with decision tracking for audit purposes.

## 🎮 Interactive Features

### Demo Scenario
Click **⚡ Demo Scenario** in the top bar to trigger a demand spike:
- Technical Support demand increases 100%
- 2 agents become unavailable
- System automatically replans

### Simulation Controls
Test custom scenarios:
- Select queue and demand increase
- Adjust unavailable agent count
- Set scenario duration
- Compare fixed vs dynamic staffing

### Buttons That Work
All buttons are fully functional:
- **Simulate Allocation** — Shows impact analysis
- **Apply Allocation** — Applies changes to system
- **Replan** — Triggers optimization algorithm
- **Run Simulation** — Executes disruption test

## 📊 Mock Data

The application includes realistic mock data:
- **24 agents** with varied skill levels (1-5 scale)
- **4 service queues** (Billing, Technical, Complaints, Account)
- **Real-time metrics** that update dynamically
- **Forecast data** with confidence intervals
- **Historical decision log** showing AI workflow

## 🔌 Backend Integration Ready

The application is structured for easy FastAPI backend integration:

```typescript
// API service layer ready for implementation
// src/services/api.ts (create this file)

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000'

export const fetchQueues = () => fetch(`${API_BASE}/queues`)
export const fetchAgents = () => fetch(`${API_BASE}/agents`)
export const generateAllocation = () => fetch(`${API_BASE}/allocate`)
export const runSimulation = (scenario) => fetch(`${API_BASE}/simulate`, { method: 'POST', body: JSON.stringify(scenario) })
```

## 🎨 Customization

### Change Theme Colors
Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      brand: {
        primary: '#00d9ff',  // Cyan
        accent: '#7c3aed',   // Purple
        success: '#10b981',  // Green
        // ...
      }
    }
  }
}
```

### Add New Pages
1. Create component in `src/pages/NewPage.tsx`
2. Add to navigation in `Sidebar.tsx`
3. Add case in `App.tsx` renderPage()

### Modify Mock Data
Edit `src/utils/mockData.ts` to adjust:
- Agent count and skills
- Queue configurations
- Historical metrics
- Forecast patterns

## 📈 Performance Highlights

- **Responsive Design** — Works smoothly on all screen sizes
- **No Lag** — Optimized re-renders with React hooks
- **Fast Charts** — Recharts handles large datasets efficiently
- **Smooth Animations** — Tailwind CSS transitions
- **Type Safe** — Full TypeScript coverage

## 🏆 Hackathon Ready

This application demonstrates all required capabilities for an AIML hackathon:

✅ Real-time monitoring and visualization  
✅ ML-ready prediction pipeline  
✅ Agentic decision-making system  
✅ Simulation and impact analysis  
✅ Professional UI/UX  
✅ Production-grade code quality  
✅ Scalable architecture  
✅ Realistic demo data  

## 📞 Support

For issues or questions about setup:
1. Ensure Node.js v18+ is installed: `node --version`
2. Clear cache: `rm -rf node_modules package-lock.json && npm install`
3. Check port 5173 is not in use
4. Verify all files are in correct directories

## 📝 License

MIT

---

**ShiftPilot** — *Where AI meets queue management. Autonomous, intelligent, scalable.*
