import { findList, getListId } from '@radio/catalogue/lists';
import { createStoredValue, useStoredValue } from '@radio/storage';
import type { StationList } from '@radio/catalogue/types';

// Constants
const category = createStoredValue('category', 'all', (saved) => (typeof saved === 'string' ? saved : null));

// Functions
/** The list picked on the homepage: a game, the favorites or everything. */
export function useCategory(): StationList {
	return findList(useStoredValue(category));
}

export function setCategory(next: StationList): void {
	category.save(getListId(next));
}
