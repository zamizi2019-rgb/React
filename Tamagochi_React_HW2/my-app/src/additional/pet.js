export const initialPet = {
    hunger: 50,
    energy: 50,
    mood: 50
};

export function applyAction(pet, action) {
    let hunger = pet.hunger;
    let energy = pet.energy;
    let mood = pet.mood;

    if (action === "feed") {
        hunger += 20;
    }
    else if (action === "play") {
        hunger -= 5;
        energy -= 10;
        mood += 15;
    }
    else if (action === "sleep") {
        hunger -= 10;
        energy += 25;
    }

    return {
        hunger: Math.min(100, Math.max(0, hunger)),
        energy: Math.min(100, Math.max(0, energy)),
        mood: Math.min(100, Math.max(0, mood))
    };
}

export function removeEntry(journal, id) {
    return journal.filter(entry => entry.id !== id);
}