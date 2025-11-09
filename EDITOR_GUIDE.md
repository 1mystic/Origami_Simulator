# 🎨 Model Editor & Navigation Update

## 🎯 New Features Added

### 1. **Navigation Bar** 🧭
- **Location**: Fixed top navigation across all pages
- **Features**:
  - Origami Simulator logo and branding
  - Three main navigation links:
    - 🎮 **Simulator** - Main physics simulation page
    - 📚 **Library** - Browse preset models
    - ✏️ **Model Editor** - Create custom origami designs
  - Active page highlighting with blue accent
  - Smooth transitions and hover effects

### 2. **Model Context System** 🔄
- **Purpose**: Share custom models between Editor and Simulator
- **Features**:
  - Saves custom models to React context and localStorage
  - Automatically loads models when navigating between pages
  - Persistent storage across browser sessions
  - URL parameter support (`/simulator?model=custom`)

### 3. **Enhanced Model Editor** ✨

#### Paper Configuration
- **Shape Selection**: Square, Rectangle, Circle, Triangle
- **Size Controls**: Adjustable width and height (200-800px)
- **Visual Canvas**: Interactive 2D canvas with grid

#### Fold Line Drawing
- **Valley Folds**: Dashed cyan lines (- - -)
- **Mountain Folds**: Dash-dot amber lines (-·-·-)
- **Interactive Drawing**:
  - Click "Valley Fold" or "Mountain Fold" button
  - Click and drag on canvas to draw fold lines
  - Each line is numbered automatically
  - Lines show in fold sequence panel

#### Fold Sequence Manager
- **Automatic Sequencing**: Each fold line creates a step
- **Visual Indicators**: Color-coded badges (cyan/amber)
- **Step Descriptions**: Auto-generated descriptions
- **Delete Options**: Remove individual fold lines
- **Statistics Panel**: Shows total folds and types

#### Actions
- **Save Model**: Download as JSON file
- **Load Model**: Import previously saved designs
- **Test in Simulator**: Opens model in simulator with physics
- **Clear All**: Reset canvas and start over

#### Quick Start Guide
- Appears when editor is empty
- Step-by-step instructions
- Blue info panel with visual guidance

### 4. **Simulator Custom Model Support** 🎪

#### Custom Model Display
- Shows in model selector with sparkles icon
- Displays model name and fold count
- Cyan "custom" difficulty badge
- Automatic selection via URL parameter

#### 3D Visualization
- **Fold Lines Rendered**: Shows fold lines on 3D mesh
  - Valley folds: Cyan dashed lines
  - Mountain folds: Amber dash-dot lines
- **Coordinate Mapping**: Converts 2D canvas to 3D space
- **Interactive**: Fold lines follow mesh transformations
- **Physics Compatible**: Works with wind and gravity simulation

#### Fold Sequence
- Converts editor steps to simulator steps
- Each fold can be stepped through manually
- Compatible with physics simulation
- Shows step names and progress

## 🚀 How to Use

### Creating a Custom Model

1. **Navigate to Model Editor**
   - Click "Model Editor" in top navigation bar
   - Or go directly to `/editor`

2. **Configure Paper**
   - Choose shape (square, rectangle, circle, triangle)
   - Adjust width and height if needed

3. **Draw Fold Lines**
   - Click "Valley Fold" button (enables drawing mode)
   - Click and drag on canvas to draw a fold line
   - Line appears with number and color coding
   - Repeat for each fold in your design
   - Use "Mountain Fold" for opposite direction folds

4. **Review Sequence**
   - Check right panel for fold sequence
   - Each step shows fold type and description
   - Delete any unwanted folds

5. **Test in Simulator**
   - Click "Test in Simulator" button
   - Automatically saves and navigates to simulator
   - Model appears in model selector as "custom"
   - Your fold lines appear on the 3D mesh

6. **Simulate Physics**
   - Use folding controls to step through folds
   - Adjust physics parameters (wind, gravity, etc.)
   - Click "Start Simulation" to see effects
   - Watch your custom model react to forces!

### Loading a Custom Model in Simulator

**Method 1: From Editor**
- Click "Test in Simulator" in Model Editor

**Method 2: Direct Link**
- Navigate to `/simulator?model=custom`
- Model loads from localStorage automatically

**Method 3: Model Selector**
- Custom model appears at top of selector
- Click to select it
- Shown with sparkles icon and cyan badge

## 📦 Technical Details

### File Structure
```
src/
├── components/
│   ├── Navigation.jsx          # New navigation bar
│   ├── ModelSelector.jsx       # Updated with custom model support
│   └── Canvas3DEnhanced.jsx    # 3D fold line visualization
├── contexts/
│   └── ModelContext.jsx        # New shared model state
├── pages/
│   ├── ModelEditor.jsx         # Enhanced with full features
│   └── SimulatorNew.jsx        # Custom model integration
├── Layout.jsx                  # Updated with navigation
└── App.jsx                     # ModelProvider wrapper
```

### Model Data Format
```json
{
  "name": "My Custom Model",
  "paperSize": { "width": 400, "height": 400 },
  "paperShape": "square",
  "foldLines": [
    {
      "start": { "x": 100, "y": 200 },
      "end": { "x": 300, "y": 200 },
      "type": "valley"
    }
  ],
  "foldSteps": [
    {
      "foldLineIndex": 0,
      "type": "valley",
      "description": "Fold valley along line 1"
    }
  ],
  "createdAt": "2025-11-09T...",
  "isCustomModel": true
}
```

### Context API
- **Provider**: Wraps entire app in `App.jsx`
- **Methods**:
  - `saveCustomModel(model)` - Save to context and localStorage
  - `loadCustomModel()` - Retrieve from localStorage
- **State**: `customModel` - Current custom model object

### 3D Fold Line Rendering
- Converts 2D canvas coordinates to 3D mesh space
- Normalizes based on paper size (canvas px → mesh units)
- Creates THREE.Line with dashed material
- Attaches to mesh as child (follows transformations)
- Valley folds: 0x06B6D4, dash pattern [0.1, 0.1]
- Mountain folds: 0xF59E0B, dash pattern [0.1, 0.05]

## 🎨 UI Improvements

### Navigation Bar
- **Design**: Dark glass morphism with blur effect
- **Colors**: Blue/cyan accent matching app theme
- **Responsive**: Adapts to screen sizes
- **Accessibility**: Active state clearly indicated

### Model Editor Canvas
- **Grid**: 20px grid for precise fold placement
- **Colors**:
  - Paper: Light gray (#f8fafc)
  - Grid: Muted blue (#cbd5e1)
  - Valley: Cyan (#06B6D4)
  - Mountain: Amber (#F59E0B)
- **Interactions**:
  - Crosshair cursor in draw mode
  - Pointer cursor in select mode
  - Hover effects on fold lines
  - Click to select, delete button appears

### Quick Start Guide
- Blue info panel
- Only shows when no folds exist
- Numbered step-by-step instructions
- Dismisses when first fold is added

## 🔧 Configuration

### localStorage Keys
- `customOrigamiModel` - Stores current custom model JSON

### URL Parameters
- `model=custom` - Loads custom model in simulator

### Default Values
- Paper size: 400x400px
- Paper shape: square
- Model name: "Untitled Model"
- Canvas resolution: 60x60 segments (higher for better physics)

## 🐛 Error Handling

- Missing custom model: Shows error toast
- Invalid JSON file: Shows error toast
- Empty fold sequence: Prevents testing with warning
- Coordinate validation: Ensures fold lines are in bounds
- Fallback values for missing model data

## 🎯 Next Steps

1. **Export Options**: Add PDF/SVG diagram export
2. **Fold Patterns**: Preset fold pattern templates
3. **Undo/Redo**: History management for fold lines
4. **Snap to Grid**: Magnetic grid snapping
5. **Angle Indicators**: Show fold angles visually
6. **3D Preview**: Live 3D preview in editor
7. **Sharing**: Share models via URL/code
8. **Gallery**: Community model gallery

## 📝 Notes

- Custom models persist across browser sessions
- Fold line order determines step sequence
- 3D visualization shows fold lines on unfolded state
- Physics simulation works with custom fold patterns
- Delete fold lines by selecting and clicking trash icon
- Model name required for meaningful organization

---

**Version**: 2.0.0  
**Last Updated**: November 9, 2025  
**Author**: Origami Simulator Team
