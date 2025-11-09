# 🚀 Run Commands Quick Reference

## One-Line Setup (Fastest)

```powershell
cd "g:\synced-pc\1_Work\projects\Origami-simulator-new"; npm install; npm run dev
```

---

## Step-by-Step Commands

### 1️⃣ Navigate to Project
```powershell
cd "g:\synced-pc\1_Work\projects\Origami-simulator-new"
```

### 2️⃣ Install Dependencies
```powershell
npm install
```
⏱️ Takes 2-5 minutes  
📦 Installs 100+ packages

### 3️⃣ Start Development Server
```powershell
npm run dev
```
✅ Opens `http://localhost:3000` automatically  
🔥 Hot reload on file changes

---

## Development Commands

```powershell
# Start dev server (main command)
npm run dev

# Start on different port
npm run dev -- --port 3001

# Build for production
npm run build

# Preview production build
npm run preview

# Check code quality
npm run lint
```

---

## Production Deployment

### Build Only
```powershell
npm run build
```
📦 Creates optimized `dist/` folder

### Deploy to Vercel
```powershell
npm install -g vercel
vercel
```
🚀 One-click deploy with auto-HTTPS

### Deploy to Netlify
```powershell
npm run build
# Then drag & drop dist/ folder to app.netlify.com
```

---

## Troubleshooting Commands

### Clear Cache & Reinstall
```powershell
rm -r node_modules
rm package-lock.json
npm install
npm run dev
```

### Check Node Version
```powershell
node --version
npm --version
```
ℹ️ Requires Node 16+ and npm 7+

### Install Node.js
Visit: https://nodejs.org/ (download LTS)

---

## Project Structure (Quick View)

```
src/
├── main.jsx              (React entry point)
├── App.jsx               (Router)
├── index.css             (Global styles)
├── components/           (Reusable components)
├── pages/                (Full pages)
│   ├── Simulator.jsx     (Main page)
│   ├── Library.jsx       (Model browser)
│   └── Editor.jsx        (Crease editor)
└── utils/                (Helper functions)
```

---

## URL Routes (When App is Running)

```
http://localhost:3000/simulator    ← Main simulator (default)
http://localhost:3000/library      ← Model library
http://localhost:3000/editor       ← Crease pattern editor
```

---

## Environment Info

- **Project Root:** `g:\synced-pc\1_Work\projects\Origami-simulator-new`
- **Node Version Required:** 16.x or higher
- **npm Version Required:** 7.x or higher
- **Browser Support:** Chrome, Firefox, Safari, Edge

---

## Performance Tips

| Action | Effect |
|--------|--------|
| `npm run dev` | Slower but has hot reload |
| `npm run build` → `npm run preview` | 10-100x faster |
| Reduce particle count | Better performance |
| Close other apps | Smoother simulation |

---

## Key Files to Edit for Customization

```
tailwind.config.js       ← Change colors
src/pages/Simulator.jsx  ← Change default model
src/components/Canvas3D.jsx ← Adjust particles (line 105)
src/index.css           ← Global styles
```

---

## Common Edits

### Change Default Model to Crane
Edit `src/pages/Simulator.jsx` line 199:
```javascript
const [selectedModel, setSelectedModel] = useState('crane');
```

### Change Default Wind Strength
Edit `src/pages/Simulator.jsx` line 210:
```javascript
windStrength: 5.0,  // was 3.5
```

### Increase Particle Count
Edit `src/components/Canvas3D.jsx` line 105:
```javascript
const particleCount = 500; // was 300
```

---

## Debugging

### See Errors
Press **F12** in browser → **Console** tab

### Check Build Errors
```powershell
npm run build
```
Shows errors with file line numbers

### Test Production Build Locally
```powershell
npm run build
npm run preview
```
Visit `http://localhost:4173`

---

## File Locations

| File | Path |
|------|------|
| Config | `vite.config.js` |
| Styles | `tailwind.config.js` |
| Entry | `index.html` |
| React Entry | `src/main.jsx` |
| Router | `src/App.jsx` |
| Main Page | `src/pages/Simulator.jsx` |
| 3D Canvas | `src/components/Canvas3D.jsx` |
| Dependencies | `package.json` |

---

## Network Info (When Running)

```
Local:        http://localhost:3000/
Network:      http://[YOUR_IP]:3000/
Reload Hot:   Yes (Vite HMR)
```

To access from another computer on same network:
```
http://[YOUR_COMPUTER_IP]:3000
```

Find your IP:
```powershell
ipconfig
```
Look for "IPv4 Address"

---

## Terminal Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+C` | Stop server |
| `h + Enter` | Vite help in dev mode |
| `q + Enter` | Quit dev mode |
| `r + Enter` | Manual restart |

---

## File Size Reference

| Component | Size |
|-----------|------|
| `dist/` folder (built) | ~500 KB |
| `node_modules/` | ~800 MB |
| Source code only | ~200 KB |

---

## 📝 Documentation Files

```
README.md          ← Full feature guide
QUICKSTART.md      ← 5-minute start guide
SETUP.md           ← Installation troubleshooting
PROJECT_SUMMARY.md ← This project summary
```

---

## ✅ Checklist Before Running

- [ ] Node.js installed (`node --version` shows 16+)
- [ ] npm installed (`npm --version` shows 7+)
- [ ] In correct directory (`g:\...\Origami-simulator-new`)
- [ ] Internet connection (for npm install)
- [ ] Browser ready (Chrome, Firefox, etc.)

---

## 🎉 Ready to Go!

Just run:
```powershell
npm install && npm run dev
```

Then follow the on-screen prompts. Browser opens automatically! 🚀

---

**For detailed help, see:**
- `SETUP.md` – Installation & troubleshooting
- `README.md` – Full feature guide  
- `QUICKSTART.md` – Quick reference
- Browser console (F12) – Errors & debugging
