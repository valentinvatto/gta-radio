import { useSyncExternalStore } from 'react';

export type StoredValue<T> = {
	read: () => T;
	save: (value: T) => void;
	subscribe: (notify: () => void) => () => void;
	initial: T;
};

// Functions
/**
 * Something the visitor chose, kept in their own browser and shared between tabs. `parse` turns what was
 * saved into a value, or returns null when it is damaged.
 */
export function createStoredValue<T>(key: string, initial: T, parse: (saved: unknown) => T | null): StoredValue<T> {
	const listeners = new Set<() => void>();
	let current: T | null = null; // Kept here as well, so a choice also works where storage is blocked.

	function read(): T {
		current ??= load(key, parse) ?? initial;

		return current;
	}

	function save(value: T) {
		current = value;
		try {
			localStorage.setItem(key, JSON.stringify(value));
		} catch (error) {
			console.warn(`"${key}" lasts until this page closes: the browser blocks storage.`, error);
		}
		for (const notify of listeners) notify();
	}

	function handleOtherTab(event: StorageEvent) {
		if (event.key !== key && event.key !== null) return; // Null when everything was cleared.

		current = null;
		for (const notify of listeners) notify();
	}

	function subscribe(notify: () => void) {
		listeners.add(notify);
		window.addEventListener('storage', handleOtherTab);

		return () => {
			listeners.delete(notify);
			if (listeners.size === 0) window.removeEventListener('storage', handleOtherTab);
		};
	}

	return { read, save, subscribe, initial };
}

export function useStoredValue<T>({ read, subscribe, initial }: StoredValue<T>): T {
	return useSyncExternalStore(subscribe, read, () => initial);
}

// Internals
function load<T>(key: string, parse: (saved: unknown) => T | null): T | null {
	try {
		return parse(JSON.parse(localStorage.getItem(key) ?? 'null'));
	} catch {
		return null; // Blocked or damaged storage is the same as nothing chosen yet.
	}
}
