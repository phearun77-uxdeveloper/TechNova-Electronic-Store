import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../services/storage";

const SetupBuilderContext = createContext(null);

// selections shape: { [slotId]: product | null }
export function SetupBuilderProvider({ children }) {
  const [selections, setSelections] = useState(() => loadFromStorage(STORAGE_KEYS.SETUP, {}));
  const [setupName, setSetupName] = useState(() => loadFromStorage(`${STORAGE_KEYS.SETUP}.name`, "My Custom Setup"));
  const [savedSetups, setSavedSetups] = useState(() => loadFromStorage(`${STORAGE_KEYS.SETUP}.saved`, []));

  useEffect(() => saveToStorage(STORAGE_KEYS.SETUP, selections), [selections]);
  useEffect(() => saveToStorage(`${STORAGE_KEYS.SETUP}.name`, setupName), [setupName]);
  useEffect(() => saveToStorage(`${STORAGE_KEYS.SETUP}.saved`, savedSetups), [savedSetups]);

  const addItem = useCallback((slotId, product) => {
    setSelections((prev) => ({ ...prev, [slotId]: product }));
  }, []);

  const removeItem = useCallback((slotId) => {
    setSelections((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  }, []);

  const clearSetup = useCallback(() => setSelections({}), []);

  const calculateTotalPrice = useCallback(() => {
    return Object.values(selections).reduce((sum, p) => sum + (p?.price || 0), 0);
  }, [selections]);

  const selectedCount = useMemo(() => Object.values(selections).filter(Boolean).length, [selections]);
  const totalPrice = useMemo(() => calculateTotalPrice(), [calculateTotalPrice]);

  const saveCurrentSetup = useCallback(() => {
    const setup = {
      id: `setup_${Date.now()}`,
      name: setupName,
      selections,
      totalPrice,
      createdAt: new Date().toISOString(),
    };
    setSavedSetups((prev) => [setup, ...prev].slice(0, 20));
    return setup;
  }, [setupName, selections, totalPrice]);

  const deleteSavedSetup = useCallback((id) => {
    setSavedSetups((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      selections,
      setupName,
      setSetupName,
      addItem,
      removeItem,
      clearSetup,
      calculateTotalPrice,
      totalPrice,
      selectedCount,
      savedSetups,
      saveCurrentSetup,
      deleteSavedSetup,
    }),
    [selections, setupName, addItem, removeItem, clearSetup, calculateTotalPrice, totalPrice, selectedCount, savedSetups, saveCurrentSetup, deleteSavedSetup]
  );

  return <SetupBuilderContext.Provider value={value}>{children}</SetupBuilderContext.Provider>;
}

export function useSetupBuilder() {
  const ctx = useContext(SetupBuilderContext);
  if (!ctx) throw new Error("useSetupBuilder must be used within a SetupBuilderProvider");
  return ctx;
}
