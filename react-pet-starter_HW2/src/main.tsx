import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { PetView } from './PetView.tsx';
import { applyAction, initialPet, removeEntry } from './pet.ts';
import type { Action, Entry } from './pet.ts';

function App() {
  const [name, setName] = useState('');
  const [pet, setPet] = useState(initialPet);
  const [entries, setEntries] = useState<Entry[]>([]);
  const nextId = useRef(1);

  function handleAction(action: Action) {
    setPet(previous => applyAction(previous, action));
    const entry = { id: nextId.current++, action };
    setEntries(previous => [...previous, entry]);
  }

  function reset() {
    setPet(initialPet);
    setEntries([]);
  }

  return <PetView name={name} pet={pet} entries={entries} onName={setName}
    onAction={handleAction} onRemove={id => setEntries(previous => removeEntry(previous, id))}
    onReset={reset} />;
}

createRoot(document.getElementById('root')!).render(<App />);
