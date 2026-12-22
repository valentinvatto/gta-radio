import { storedFavorites } from '@/libs/favorites';
import { useStoredValue } from './useStoredValue';

/** The keys of the stations this visitor loves. */
export function useFavorites(): readonly string[] {
	return useStoredValue(storedFavorites);
}
