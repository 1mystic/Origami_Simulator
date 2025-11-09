# ✅ Pre-Launch Checklist

Before running `npm install && npm run dev`, verify everything is ready:

## System Requirements ✓

- [ ] **Node.js** installed (`node --version` → should show v16 or higher)
- [ ] **npm** installed (`npm --version` → should show v7 or higher)
- [ ] **Internet connection** active (for npm package download)
- [ ] **2 GB free disk space** available
- [ ] **Administrator access** (may be needed for some npm installs)

## Project Files ✓

- [ ] `package.json` exists
- [ ] `vite.config.js` exists
- [ ] `tailwind.config.js` exists
- [ ] `postcss.config.js` exists
- [ ] `index.html` exists
- [ ] `.eslintrc.json` exists
- [ ] `.gitignore` exists
- [ ] `src/` folder exists
- [ ] `src/main.jsx` exists
- [ ] `src/App.jsx` exists

## Source Code ✓

**Pages (3 pages)**
- [ ] `src/pages/Simulator.jsx` exists
- [ ] `src/pages/Library.jsx` exists
- [ ] `src/pages/Editor.jsx` exists

**Components (6+ components)**
- [ ] `src/components/Canvas3D.jsx` exists
- [ ] `src/components/PhysicsPanel.jsx` exists
- [ ] `src/components/FoldingControls.jsx` exists
- [ ] `src/components/ModelSelector.jsx` exists
- [ ] `src/components/ToolbarControls.jsx` exists
- [ ] `src/components/CollapsiblePanel.jsx` exists

**UI Components (6 components)**
- [ ] `src/components/ui/card.jsx` exists
- [ ] `src/components/ui/button.jsx` exists
- [ ] `src/components/ui/slider.jsx` exists
- [ ] `src/components/ui/label.jsx` exists
- [ ] `src/components/ui/badge.jsx` exists
- [ ] `src/components/ui/alert.jsx` exists

**Utilities**
- [ ] `src/utils/cn.js` exists
- [ ] `src/index.css` exists
- [ ] `src/Layout.jsx` exists

## Documentation ✓

- [ ] `START_HERE.md` ← Read this first!
- [ ] `RUN_COMMANDS.md` ← Copy commands from here
- [ ] `QUICKSTART.md`
- [ ] `SETUP.md`
- [ ] `README.md`
- [ ] `PROJECT_SUMMARY.md`
- [ ] `DOCUMENTATION_INDEX.md`

## Port Availability ✓

- [ ] Port 3000 is not in use
- [ ] You can access `http://localhost:3000`
- [ ] (If 3000 is taken, you can use `npm run dev -- --port 3001`)

## Browser Compatibility ✓

- [ ] You have Chrome, Firefox, Safari, or Edge installed
- [ ] Browser is up to date
- [ ] WebGL support enabled (test at https://get.webgl.org/)
- [ ] Hardware acceleration enabled in browser

## File Permissions ✓

- [ ] Can read/write in project directory
- [ ] node_modules can be created (if deleted)
- [ ] .git folder is accessible

## Network ✓

- [ ] Good internet connection (for npm download)
- [ ] npm registry is accessible (`npm ping`)
- [ ] No proxy/firewall blocking npm

---

## 🚀 Ready to Launch?

If all boxes are checked, run:

```powershell
cd "g:\synced-pc\1_Work\projects\Origami-simulator-new"
npm install
npm run dev
```

### Expected Sequence:

1. ✅ Terminal shows: "added XXX packages"
2. ✅ Vite shows: "VITE v5.0.8 ready in Xms"
3. ✅ Terminal shows: "➜ Local: http://localhost:3000"
4. ✅ Browser opens automatically
5. ✅ App loads with dark UI
6. ✅ 3D canvas shows paper airplane
7. ✅ All buttons glow and respond

## Troubleshooting Quick Reference

| Issue | Solution |
|-------|----------|
| npm not found | Install Node.js from nodejs.org |
| Port already in use | Use `npm run dev -- --port 3001` |
| Module not found | Run `npm install` again |
| Slow install | Check internet speed |
| Permission denied | Try with admin access |

---

## 📞 If You Get Stuck

1. **Read** `SETUP.md` → Troubleshooting section
2. **Check** browser console (F12 → Console tab)
3. **Try** `rm -r node_modules && npm install`
4. **Restart** terminal and try again

---

## ✨ Success Looks Like

When the app is running, you'll see:

```
✅ Dark themed interface
✅ "Physics Simulator" header
✅ 3D canvas with white paper plane
✅ 6 colored icon buttons at bottom
✅ Info message at top of canvas
✅ No error messages in console
```

---

## 🎉 Final Step

When you're ready:

```powershell
npm install && npm run dev
```

**That's it!** The browser does the rest. 🚀

---

**Made with ❤️ for origami enthusiasts**

*Happy simulating!* ✨
