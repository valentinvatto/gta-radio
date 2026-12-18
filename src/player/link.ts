import { setCategory } from '@radio/category';
import { stations } from '@radio/catalogue/stations';
import type { RadioStation } from '@radio/catalogue/types';

// Constants
const STATION_PARAM = 'station';

// Functions
export function getStationLink(station: RadioStation): string {
	return `${window.location.origin}/?${STATION_PARAM}=${station.key}`;
}

/** The station a shared link asks for, if this page was opened with one. */
export function findSharedStation(): RadioStation | undefined {
	const key = new URL(window.location.href).searchParams.get(STATION_PARAM);

	return stations.find((station) => station.key === key);
}

/**
 * Shows the shared station's game on the homepage, then cleans the address, so a reload later doesn't bring the
 * station back over one picked since.
 */
export function settleSharedStation(): void {
	const station = findSharedStation();
	if (station) setCategory(station.game);

	const address = new URL(window.location.href);
	if (!address.searchParams.has(STATION_PARAM)) return;

	address.searchParams.delete(STATION_PARAM);
	window.history.replaceState(window.history.state, '', address);
}
