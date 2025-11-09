# Complete Setup & Run Instructions

## Prerequisites

- **Node.js** 16.x or higher (check with `node --version`)
- **npm** 7.x or higher (check with `npm --version`)

If you need to install Node.js:
- Go to https://nodejs.org/
- Download the LTS (Long-Term Support) version
- Follow the installer

## Step-by-Step Installation

### 1. Navigate to Project Directory

```powershell
cd "g:\synced-pc\1_Work\projects\Origami-simulator-new"
```

### 2. Install All Dependencies

```powershell
npm install
```

**What gets installed:**
- React 18.2.0 + React DOM + React Router
- Three.js (3D graphics)
- Tailwind CSS (styling)
- Lucide React (icons)
- Sonner (notifications)
- Vite (build tool)
- Supporting libraries

This will take 2-5 minutes. You'll see:
```
added 100+ packages
```

### 3. Start Development Server

```powershell
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h + enter to show help
```

Your browser should automatically open to `http://localhost:3000`

### 4. Verify App is Running

Check that you see:
- ✅ A dark-themed interface
- ✅ "Physics Simulator" header
- ✅ A 3D canvas showing a white paper plane
- ✅ Floating toolbar with colored icons at the bottom

---

## First Run Walkthrough

Once the app loads:

1. **See the Paper Airplane** – It's displayed in the 3D canvas by default

2. **Open Folding Controls** – Click the **purple 📐** icon on the left side
   - You should see a folding progress panel slide in

3. **Auto-Fold the Model** – Click "Auto-Fold All" button
   - The paper should fold in 3 steps (~3 seconds)
   - Watch the progress bar fill up

4. **Start Physics Simulation** – Click the **blue ▶️** button at the bottom
   - You should see particle effects in the 3D view
   - The folded paper will wobble from wind

5. **Adjust Physics** – Click the **cyan 🌪️** icon on the right
   - Drag the "Wind Strength" slider
   - Click wind direction buttons
   - Watch the paper respond in real-time

---

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server (with auto-reload) |
| `npm run build` | Create production build (outputs to `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code for issues |

---

## Troubleshooting

### Issue: "Port 3000 already in use"

**Solution:**
```powershell
npm run dev -- --port 3001
```

Then visit `http://localhost:3001`

---

### Issue: "command not found: npm"

**Solution:** Node.js is not installed or not in PATH
1. Download Node.js from https://nodejs.org/
2. Install it with default settings
3. Close and reopen PowerShell
4. Try `npm --version` again

---

### Issue: "Module not found" errors

**Solution:**
```powershell
rm -r node_modules
rm package-lock.json
npm install
npm run dev
```

---

### Issue: "Cannot find module 'react'"

**Solution:** Dependencies not installed
```powershell
npm install --save-exact
npm run dev
```

---

### Issue: White screen / Canvas not showing

**Solution:**
1. Open Developer Tools (F12)
2. Go to "Console" tab
3. Look for red error messages
4. Common causes:
   - WebGL not supported (try Firefox or Chrome)
   - GPU drivers need update
   - Browser hardware acceleration disabled

**To enable hardware acceleration in Chrome:**
- Settings → System → Toggle "Use hardware acceleration" ON
- Restart Chrome

---

### Issue: App runs very slowly

**Solution:**
1. Close other applications
2. Reduce particle count:
   - Open `src/components/Canvas3D.jsx`
   - Change `const particleCount = 300;` to `const particleCount = 100;`
   - Save (dev server will auto-reload)

---

## Project Structure Overview

```
Origami-simulator-new/
├── index.html           ← Browser entry point
├── package.json         ← Dependencies & scripts
├── vite.config.js       ← Build configuration
├── tailwind.config.js   ← Styling configuration
├── src/
│   ├── main.jsx         ← React app initialization
│   ├── App.jsx          ← Router & pages setup
│   ├── index.css        ← Global styles
│   ├── components/      ← Reusable React components
│   ├── pages/           ← Full page components
│   └── utils/           ← Helper functions
├── README.md            ← Full documentation
├── QUICKSTART.md        ← Quick reference
└── SETUP.md             ← This file
```

---

## Understanding the App Architecture

### Three Main Pages (Routes)

1. **Simulator** (`/simulator`) – Main interactive page
   - 3D canvas with origami model
   - Folding controls
   - Physics parameters
   - Real-time simulation

2. **Library** (`/library`) – Model gallery
   - Browse pre-loaded models
   - Search & filter
   - Download/load models

3. **Editor** (`/editor`) – Crease pattern designer
   - Draw fold patterns
   - Define valley/mountain folds
   - Export custom models

### Core Components

- **Canvas3D** – Three.js 3D viewer with physics
- **PhysicsPanel** – Control wind, gravity, air density
- **FoldingControls** – Step through or manually fold
- **ModelSelector** – Choose or upload models
- **CollapsiblePanel** – Slide-out UI panels
- **ToolbarControls** – Bottom action buttons

---

## Customization Quick Tips

### Change the Default Model
Edit `src/pages/Simulator.jsx`:
```javascript
const [selectedModel, setSelectedModel] = useState('crane'); // was 'paper_airplane'
```

### Change App Colors
Edit `tailwind.config.js` theme colors

### Add Your Own Model
1. Prepare model in OBJ/GLTF format
2. Click the 📦 icon → "Upload Model"
3. Select your file

### Adjust Particle Effects
Edit `src/components/Canvas3D.jsx`:
```javascript
const particleCount = 500; // Increase for more particles
```

---

## Building for Production

When you're ready to deploy:

### 1. Create Optimized Build
```powershell
npm run build
```

Output in `dist/` folder (~500KB gzipped)

### 2. Test the Build Locally
```powershell
npm run preview
```

Visit `http://localhost:4173`

### 3. Deploy (Choose One)

**Option A: Vercel (Recommended)**
```powershell
npm install -g vercel
vercel
```

**Option B: Netlify**
- Drag & drop the `dist/` folder to https://app.netlify.com

**Option C: GitHub Pages**
- Add to `vite.config.js`: `base: '/Origami-simulator/'`
- Deploy `dist/` folder to GitHub Pages

---

## Development Workflow

### Making Changes

1. Edit any file in `src/`
2. Vite automatically recompiles (takes <1s)
3. Browser auto-refreshes

### Debugging

1. Press **F12** to open DevTools
2. Console tab → see errors/warnings
3. Elements tab → inspect HTML
4. Sources tab → set breakpoints

### Testing Different Browsers

| Browser | Status | Command |
|---------|--------|---------|
| Chrome | ✅ Full support | - |
| Firefox | ✅ Full support | - |
| Safari | ✅ Full support | - |
| Edge | ✅ Full support | - |
| Mobile | ⚠️ Partial | May need touch controls added |

---

## Performance Tips

- **Dev Mode** – Good for development, slower (rebuilds on save)
- **Production Build** – Optimized, 10-100x faster
- **Target FPS** – Simulator targets 60 FPS
- **Particle Count** – Main performance bottleneck

---

## Next Steps After Installation

1. ✅ **Run the app** – `npm run dev`
2. 🎨 **Explore UI** – Try all buttons and panels
3. 📖 **Read README.md** – Full feature documentation
4. 🚀 **Make it yours** – Customize colors, models, physics
5. 📤 **Deploy** – Share with the world!

---

## Need More Help?

- **Full README** → `README.md`
- **Quick Reference** → `QUICKSTART.md`
- **Code is commented** – Each component has explanation
- **GitHub Issues** → Report bugs or suggest features
- **Browser Console** → Press F12 for error details

---

## Summary

You're all set! Here's the minimal command you need:

```powershell
cd "g:\synced-pc\1_Work\projects\Origami-simulator-new"
npm install
npm run dev
```

**Enjoy building and simulating origami! 🎉**
