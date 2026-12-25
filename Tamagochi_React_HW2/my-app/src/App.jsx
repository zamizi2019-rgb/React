import { useState } from 'react';
import { initialPet, applyAction, removeEntry } from './additional/pet';

function PetView({ journal, onRemove }) {
    return (
        <div>
            <h2>Journal</h2>

            {journal.map(entry => (
                <div key={entry.id}>
                    <span>#{entry.id} </span>
                    <span>{entry.action}</span>

                    <button onClick={() => onRemove(entry.id)}>
                        x
                    </button>
                </div>
            ))}
        </div>
    );
}

function App() {
    const [pet, setPet] = useState(initialPet);
    const [journal, setJournal] = useState([]);
    const [name, setName] = useState("Pixel");

    function handleAction(action) {
        setPet(currentPet => applyAction(currentPet, action));

        setJournal(currentJournal => [
            {
                id: currentJournal.length + 1,
                action: action
            },
            ...currentJournal
        ]);
    }

    function handleRemove(id) {
        setJournal(currentJournal => removeEntry(currentJournal, id));
    }

    function reset() {
        setPet(initialPet);
        setJournal([]);
    }

    return (
        <div>
            <h1>Virtual Pet</h1>

            <input
                type="text"
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Pet name"
            />

            <h2>{name}</h2>

            <p>Hunger: {pet.hunger} / 100</p>
            <p>Energy: {pet.energy} / 100</p>
            <p>Mood: {pet.mood} / 100</p>

            <h2>Actions</h2>

            <button onClick={() => handleAction("feed")}>
                Feed
            </button>

            <button onClick={() => handleAction("play")}>
                Play
            </button>

            <button onClick={() => handleAction("sleep")}>
                Sleep
            </button>

            <PetView
                journal={journal}
                onRemove={handleRemove}
            />

            <button onClick={reset}>
                New Game
            </button>
        </div>
    );
}

export default App;