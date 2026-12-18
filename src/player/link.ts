import { resumeSetting } from './settings';
import { stations } from '@radio/catalogue/stations';
import type { RadioStation } from '@radio/catalogue/types';

// Constants
const STATION_PARAM = 'station';

// Functions
export function getStationLink(station: RadioStation): string {
	return `${window.location.origin}/?${STATION_PARAM}=${station.key}`;
}

/**
 * Puts the station a shared link names where the player looks for last time's. The address loses it, so a
 * reload later doesn't bring it back over whatever was picked since.
 */
export function openSharedStation(): void {
	const address = new URL(window.location.href);
	const key = address.searchParams.get(STATION_PARAM);
	if (key === null) return;

	address.searchParams.delete(STATION_PARAM);
	window.history.replaceState(window.history.state, '', address);
	if (stations.some((station) => station.key === key)) resumeSetting.save({ key, position: 0, list: 'all' });
}
