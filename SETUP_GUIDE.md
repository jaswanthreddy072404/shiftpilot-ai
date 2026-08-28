# ShiftPilot Setup Instructions

## Getting Started

### Step 1: Install Node.js (if not already installed)

**Windows:**
1. Download from: https://nodejs.org/ (LTS version recommended)
2. Run the installer and follow the prompts
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

**Mac:**
```bash
brew install node
```

**Linux:**
```bash
sudo apt-get install nodejs npm
```

### Step 2: Navigate to Project Directory

```bash
cd path/to/shiftpilot-ai/jaswanthreddy072404-crispy-goggles
```

### Step 3: Install Dependencies

```bash
npm install
```

This will download all required packages (React, TypeScript, Tailwind CSS, Recharts, etc.)

### Step 4: Start Development Server

```bash
npm run dev
```

The app will automatically open at: **http://localhost:5173**

## 🎯 What You'll See

### Overview Page (Default Landing)
- KPI cards showing system metrics
- Queue health status table
- Demand forecast chart
- Wait-time predictions
- AI recommendation card with action buttons

### Try These Actions:

1. **Click "Demo Scenario"** (top right)
   - Triggers a demand spike
   - Auto-navigates to AI Allocation page
   - Shows system's response

2. **View Different Pages**
   - Use left sidebar to navigate
   - Each page is fully interactive
   - All buttons trigger realistic simulations

3. **Run Simulation**
   - Go to "Simulation" page
   - Adjust sliders for demand and agent unavailability
   - Click "Run Simulation"
   - See before/after metrics

4. **Check Forecasts**
   - View demand predictions
   - See service-time forecasts
   - Analyze SLA risk trends

## 📦 Project Structure

```
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # 7 main application pages
│   ├── types/          # TypeScript interfaces
│   ├── utils/          # Utility functions and mock data
│   ├── App.tsx         # Main application component
│   ├── main.tsx        # React entry point
│   └── index.css       # Tailwind styles
├── public/             # Static assets
├── package.json        # Dependencies and scripts
├── tailwind.config.ts  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite build configuration
```

## 🔨 Available Commands

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🎨 Key Features to Explore

### 1. **Overview Page**
- Real-time KPIs with trend indicators
- Queue health status with color coding
- Forecast charts with confidence intervals
- Multiple allocation options to choose from

### 2. **Queue Monitor Page**
- Detailed queue analytics
- Real-time queue dynamics
- Agent utilization visualization

### 3. **AI Allocation Page**
- Three candidate allocation strategies
- Agent skills matrix
- Detailed cost-benefit analysis

### 4. **Simulation Page**
- Adjustable disruption scenarios
- Fixed vs Dynamic comparison charts
- Real-time impact metrics

### 5. **Agents Page**
- Team management view
- Skills visualization
- Availability filtering

### 6. **Forecasts Page**
- Multiple forecast types (arrivals, service, delay, SLA)
- Confidence intervals
- Historical vs predicted comparison

### 7. **Decision History Page**
- Timeline of AI decisions
- Event tracking and reasoning
- Metric evolution over time

## 🌐 Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Modern mobile browsers

## 💾 Customization Tips

### Change Colors
Edit `src/index.css` or `tailwind.config.ts` to modify:
- Primary color (currently cyan: #00d9ff)
- Accent color (purple: #7c3aed)
- Status colors (red, yellow, green)

### Adjust Mock Data
Edit `src/utils/mockData.ts` to:
- Add more agents
- Modify queue configurations
- Change historical metrics
- Update forecast patterns

### Add New Features
1. Create new component in `src/pages/`
2. Add TypeScript interface in `src/types/`
3. Import and use in `App.tsx`
4. Add navigation button in `Sidebar.tsx`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows: Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Verify TypeScript compilation
npx tsc --noEmit
```

### Blank Page Loading
- Check browser console for errors
- Verify Node.js version: `node --version` (should be v18+)
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private window

## 📖 Learning Resources

### React & TypeScript
- React Docs: https://react.dev
- TypeScript: https://www.typescriptlang.org/docs

### Tailwind CSS
- Tailwind Docs: https://tailwindcss.com/docs
- Custom theme setup: https://tailwindcss.com/docs/theme

### Recharts
- Recharts Docs: https://recharts.org

### Vite
- Vite Guide: https://vitejs.dev/guide

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag dist/ folder to netlify.app
```

### Deploy to GitHub Pages
```bash
npm run build
# Push dist/ to gh-pages branch
```

## 📞 Common Questions

**Q: Can I use this with a real backend?**
A: Yes! The code is structured for easy API integration. Create API service functions in `src/services/` and replace mock data calls.

**Q: Can I add more queues or agents?**
A: Absolutely! Edit `src/utils/mockData.ts` and the component will automatically scale.

**Q: Is this mobile-friendly?**
A: Yes, responsive design works on tablets. Mobile needs additional layout tweaks for optimal UX.

**Q: Can I modify the theme?**
A: Yes, edit `tailwind.config.ts` and `src/index.css` for colors, fonts, and styling.

---

**You're all set! Start with `npm install && npm run dev` and explore ShiftPilot!** 🚀
