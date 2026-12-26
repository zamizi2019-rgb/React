export type Pet = { fullness: number; energy: number; mood: number };
export type Action = 'feed' | 'play' | 'sleep';
export type Entry = { id: number; action: Action };

export const initialPet: Pet = { fullness: 50, energy: 50, mood: 50 };

const limit = (value: number) => Math.max(0, Math.min(value, 100));

export function applyAction(pet: Pet, action: Action): Pet {
  switch (action) {
    case 'feed':
      return { ...pet, fullness: limit(pet.fullness + 20) };
    case 'play':
      return {
        fullness: limit(pet.fullness - 5),
        energy: limit(pet.energy - 10),
        mood: limit(pet.mood + 15),
      };
    case 'sleep':
      return {
        ...pet,
        fullness: limit(pet.fullness - 10),
        energy: limit(pet.energy + 25),
      };
  }
}

export function removeEntry(entries: Entry[], id: number): Entry[] {
  return entries.filter(entry => entry.id !== id);
}
