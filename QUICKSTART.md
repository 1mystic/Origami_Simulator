# Quick Start Guide - Origami Simulator

## 30-Second Setup

### 1. Install Node Dependencies
Open a terminal in the project root and run:

```bash
npm install
```

This will install:
- React 18 + React Router
- Three.js for 3D graphics
- Tailwind CSS for styling
- Vite for fast builds
- Plus all UI and utility libraries

**Expected duration**: 2-5 minutes depending on internet speed

### 2. Start Development Server
```bash
npm run dev
```

Your browser will open to `http://localhost:3000`

### 3. You're Done! 🎉

The app is now running with:
- Full 3D origami simulator
- Physics engine
- Model library
- Crease pattern editor
- Interactive controls

---

## What to Try First

1. **Default Simulator Load** – Paper airplane is pre-loaded
2. **Fold the Model** – Click the purple 📐 icon on the left to open folding controls
3. **Auto-Fold** – Press "Auto-Fold All" button (takes ~3 seconds)
4. **Run Simulation** – Click the blue ▶️ button at the bottom to start wind simulation
5. **Adjust Physics** – Use the 🌪️ icon to change wind, gravity, etc.

---

## Key Buttons in the UI

| Icon | Name | What it does |
|------|------|-------------|
| ▶️ / ⏸️ | Play/Pause | Start/stop physics simulation |
| 🔄 | Reset | Clear all folds and reset simulation |
| 📐 | Folding | Open/close folding step controls |
| 🌪️ | Physics | Open/close wind & gravity settings |
| 📦 | Models | Open/close model selector |
| ℹ️ | Info | View live statistics & help |

---

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

To preview: `npm run preview`

---

## Common Issues & Solutions

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Module not found errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**White screen or canvas not rendering?**
- Check browser console (F12 → Console tab)
- Ensure WebGL is supported (try a different browser)
- Check that your GPU drivers are updated

**App runs slow?**
- Lower wind strength to reduce particle calculations
- Close other intensive applications

---

## Project Structure at a Glance

```
src/
├── App.jsx              ← Router configuration
├── main.jsx             ← React entry point
├── Layout.jsx           ← Root layout wrapper
├── index.css            ← Global styles
├── components/
│   ├── Canvas3D.jsx     ← 3D viewer & physics
│   ├── PhysicsPanel.jsx ← Wind/gravity controls
│   ├── FoldingControls.jsx ← Fold steps
│   ├── ModelSelector.jsx   ← Pick models
│   ├── ToolbarControls.jsx ← Bottom buttons
│   ├── CollapsiblePanel.jsx← Slide-out panels
│   └── ui/              ← UI building blocks
├── pages/
│   ├── Simulator.jsx    ← Main page
│   ├── Library.jsx      ← Model library
│   └── Editor.jsx       ← Crease editor
└── utils/               ← Helper functions
```

---

## Next Steps

1. ✅ **Run the app** – `npm run dev`
2. 🎨 **Customize** – Edit colors in `tailwind.config.js`
3. 📦 **Add models** – Upload OBJ/GLTF files via the selector
4. 🚀 **Deploy** – Build with `npm run build` and host on Vercel/Netlify
5. 🤝 **Share** – Add your improvements and share!

---

## Need Help?

- **Read the full README** – `README.md` for detailed docs
- **Check the code** – All components are well-commented
- **Browser console** – Press F12 for errors and debugging

---

**Enjoy exploring physics-based origami! 🎉**
