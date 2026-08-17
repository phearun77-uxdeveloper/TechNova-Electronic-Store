import { useCallback, useEffect, useState } from "react";
import { loadFromStorage, saveToStorage } from "../services/storage";

const KEY = "technova.compare";
const MAX_COMPARE = 4;
const listeners = new Set();

function readIds() {
  return loadFromStorage(KEY, []);
}

function writeIds(ids) {
  saveToStorage(KEY, ids);
  listeners.forEach((fn) => fn(ids));
}

export function useCompareList() {
  const [ids, setIds] = useState(readIds);

  useEffect(() => {
    const listener = (next) => setIds(next);
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  const toggle = useCallback((id) => {
    const current = readIds();
    const next = current.includes(id)
      ? current.filter((i) => i !== id)
      : current.length >= MAX_COMPARE
      ? current
      : [...current, id];
    writeIds(next);
  }, []);

  const remove = useCallback((id) => {
    writeIds(readIds().filter((i) => i !== id));
  }, []);

  const clear = useCallback(() => writeIds([]), []);

  const isSelected = useCallback((id) => ids.includes(id), [ids]);
  const isFull = ids.length >= MAX_COMPARE;

  return { ids, toggle, remove, clear, isSelected, isFull, max: MAX_COMPARE };
}
