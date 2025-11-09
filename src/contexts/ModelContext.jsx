import React, { createContext, useContext, useState } from 'react';

const ModelContext = createContext();

export function ModelProvider({ children }) {
  const [customModel, setCustomModel] = useState(null);

  const saveCustomModel = (model) => {
    setCustomModel(model);
    // Also save to localStorage for persistence
    localStorage.setItem('customOrigamiModel', JSON.stringify(model));
  };

  const loadCustomModel = () => {
    const saved = localStorage.getItem('customOrigamiModel');
    if (saved) {
      try {
        const model = JSON.parse(saved);
        setCustomModel(model);
        return model;
      } catch (e) {
        console.error('Failed to load custom model', e);
      }
    }
    return null;
  };

  return (
    <ModelContext.Provider value={{ customModel, saveCustomModel, loadCustomModel }}>
      {children}
    </ModelContext.Provider>
  );
}

export function useModel() {
  const context = useContext(ModelContext);
  if (!context) {
    throw new Error('useModel must be used within a ModelProvider');
  }
  return context;
}
