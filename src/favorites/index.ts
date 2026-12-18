import { createStoredValue, useStoredValue } from '@radio/storage';

// Constants
const favorites = createStoredValue<readonly string[]>('favorites', [], (saved) =>
	Array.isArray(saved) ? saved.filter((key) => typeof key === 'string') : null
);

// Functions
/** The keys of the stations this visitor loves. */
export function useFavorites(): readonly string[] {
	return useStoredValue(favorites);
}

export function toggleFavorite(key: string): void {
	const current = favorites.read();
	favorites.save(current.includes(key) ? current.filter((other) => other !== key) : [...current, key]);
}
