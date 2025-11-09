# Origami Simulator

An interactive web-based origami simulator with physics-based aerodynamics. Upload origami models, fold them step-by-step, and simulate realistic airflow effects on fully folded 3D models.

## Features

- 🎨 **Interactive 3D Canvas** – Real-time visualization using Three.js
- 📥 **Model Upload** – Import custom origami models (OBJ, GLTF, GLB, JSON)
- 📐 **Step-by-Step Folding** – Guide users through fold sequences or fold manually
- 🌪️ **Physics Simulation** – Realistic wind, gravity, and air density effects
- 🎮 **Interactive Controls** – Drag to rotate, scroll to zoom, adjust physics in real-time
- 📚 **Model Library** – Browse pre-loaded origami designs (paper airplane, crane, tessellation)
- ✏️ **Crease Pattern Editor** – Design custom fold patterns
- 📊 **Live Statistics** – Monitor simulation parameters and fold progress

## Tech Stack

- **Frontend Framework**: React 18 with React Router
- **3D Graphics**: Three.js + OrbitControls
- **Styling**: Tailwind CSS with glass morphism effects
- **UI Components**: Custom shadcn/ui-inspired components
- **Build Tool**: Vite
- **Notifications**: Sonner

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── ui/             # Base UI components (Card, Button, Slider, etc.)
│   ├── Canvas3D.jsx    # Three.js canvas for 3D visualization
│   ├── PhysicsPanel.jsx       # Physics parameter controls
│   ├── FoldingControls.jsx    # Fold step navigation
│   ├── ModelSelector.jsx      # Model selection & upload
│   ├── ToolbarControls.jsx    # Bottom toolbar
│   └── CollapsiblePanel.jsx   # Collapsible side panels
├── pages/
│   ├── Simulator.jsx   # Main simulator page
│   ├── Library.jsx     # Model library browser
│   └── Editor.jsx      # Crease pattern editor
├── entities/
│   └── OrigamiModel.js # Model data structure
├── utils/
│   └── cn.js          # Utility functions
├── App.jsx            # Router setup
├── Layout.jsx         # Root layout
├── main.jsx           # React entry point
└── index.css          # Global styles
```

## Installation

### Prerequisites
- Node.js 16+ (or use the Node version from `.nvmrc`)
- npm or yarn

### Setup

1. **Clone or extract the project**
   ```bash
   cd Origami-simulator-new
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:3000`

## Usage

### Main Simulator Page

1. **Select a Model** – Click the model icon (📦) in the bottom toolbar
2. **Fold the Model** – Use the folding panel (📐) on the left:
   - Auto-fold with "Auto-Fold All" button
   - Step through folds manually with Previous/Next
   - Or drag the manual fold slider
3. **Run Physics Simulation** – Once fully folded, click the Play button (▶️)
4. **Adjust Physics** – Open the physics panel (🌪️) to control:
   - Wind strength & direction
   - Gravity
   - Air density
   - Paper stiffness

### Canvas Controls

- **Rotate** – Click and drag on the canvas
- **Zoom** – Mouse wheel or trackpad pinch
- **Pan** – Right-click and drag (or Alt + Left-click)

### Model Library

Browse pre-loaded origami models and download community designs.

### Crease Pattern Editor

Design custom origami fold patterns by drawing valley and mountain folds on a canvas.

## Development

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Code Quality

```bash
npm run lint
```

## Physics Simulation

The simulator applies real-time physics calculations:

- **Wind Effects** – Adjustable wind strength and direction affect model deformation
- **Gravity** – Models respond to gravitational forces
- **Air Particles** – Visual representation of airflow (300 particles)
- **Paper Deformation** – Mesh vertices move based on physics parameters

### Parameters

| Parameter | Range | Unit | Description |
|-----------|-------|------|-------------|
| Wind Strength | 0 - 10 | m/s | Wind velocity magnitude |
| Wind Direction | N/S/E/W | - | Wind vector direction |
| Gravity | 0 - 20 | m/s² | Gravitational acceleration |
| Air Density | 0.5 - 2 | kg/m³ | Air density (affects drag) |
| Paper Stiffness | 0.1 - 1 | - | Paper resistance to bending |

## Supported Model Formats

- **OBJ** – Wavefront OBJ format
- **GLTF** – GL Transmission Format
- **GLB** – Binary GLTF
- **JSON** – Custom JSON model format

## Known Limitations

- Custom model upload currently accepts file format but may require format validation
- Physics simulation is approximate and not based on rigid-body dynamics
- Large models (>10k vertices) may impact performance
- Mobile touch controls require implementation

## Future Enhancements

- [ ] Real-time crease pattern recognition from uploaded models
- [ ] Multi-body physics simulation
- [ ] Custom material properties per model
- [ ] Save/load simulation states
- [ ] Multiplayer collaboration
- [ ] VR/AR support
- [ ] Detailed physics solver (Verlet, constraint-based)
- [ ] Recording and playback
- [ ] Export simulations as videos

## Troubleshooting

**Canvas not rendering?**
- Ensure WebGL is supported by your browser
- Check browser console for errors

**Models not loading?**
- Verify file format is supported
- Check file size (< 50MB recommended)

**Physics simulation too slow?**
- Reduce particle count in Canvas3D.jsx
- Lower wind strength or resolution

## License

MIT License - feel free to use and modify for your projects

## Support & Contributing

- Found a bug? File an issue on GitHub
- Have a feature request? Open a discussion
- Want to contribute? Submit a pull request

---

**Made with ❤️ for origami enthusiasts and physics simulation fans**
