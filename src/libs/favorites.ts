import { createStoredValue } from './storage';

/** The keys of the stations this visitor loves. */
export const storedFavorites = createStoredValue<readonly string[]>('favorites', [], parseFavorites);

export function toggleFavorite(key: string): void {
	const current = storedFavorites.read();
	storedFavorites.save(current.includes(key) ? current.filter((other) => other !== key) : [...current, key]);
}

function parseFavorites(saved: unknown): string[] | null {
	return Array.isArray(saved) ? saved.filter((key) => typeof key === 'string') : null;
}
