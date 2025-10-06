const STORAGE_KEY = 'personal_diary_entries';

export const loadEntries = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading entries:', error);
    return [];
  }
};

export const saveEntries = (entries) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch (error) {
    console.error('Error saving entries:', error);
    return false;
  }
};

export const addEntry = (entry) => {
  const entries = loadEntries();
  const newEntry = {
    id: Date.now().toString(),
    ...entry,
    createdAt: new Date().toISOString(),
  };
  entries.push(newEntry);
  saveEntries(entries);
  return newEntry;
};

export const checkEntryExistsForDate = (date) => {
  const entries = loadEntries();
  return entries.some(entry => entry.date === date);
};
