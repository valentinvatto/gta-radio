import { useSyncExternalStore } from 'react';
import type { StoredValue } from '@/libs/storage';

export function useStoredValue<T>({ read, subscribe }: StoredValue<T>): T {
	return useSyncExternalStore(subscribe, read);
}
