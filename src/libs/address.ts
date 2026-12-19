import { stations } from './catalogue/parts/stations';
import type { RadioStation } from './catalogue/types';

// Constants
const PARAM = 'station';

// Functions
export function getStationLink(station: RadioStation): string {
	return `${window.location.origin}${buildAddress(station)}`;
}

/** The station a link or a reload asks for, if the address has one. */
export function readStation(): RadioStation | undefined {
	const key = new URL(window.location.href).searchParams.get(PARAM);

	return stations.find((station) => station.key === key);
}

/** Keeps the homepage's address on the station in the player, so a reload or a copied link opens with it. */
export function showInAddress(station: RadioStation | null): void {
	window.history.replaceState(window.history.state, '', buildAddress(station));
}

// Internals
function buildAddress(station: RadioStation | null): string {
	return station ? `/?${PARAM}=${station.key}` : '/';
}
