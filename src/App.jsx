import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import SimulatorNew from './pages/SimulatorNew';
import Library from './pages/Library';
import ModelEditor from './pages/ModelEditor';
import { ModelProvider } from './contexts/ModelContext';

export default function App() {
  return (
    <ModelProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/simulator" replace />} />
            <Route path="/simulator" element={<SimulatorNew />} />
            <Route path="/library" element={<Library />} />
            <Route path="/editor" element={<ModelEditor />} />
          </Route>
        </Routes>
      </Router>
    </ModelProvider>
  );
}
