import { describe, expect, it } from 'vitest';
import { buildAddress, readBrowsing, readStation } from '@/libs/address';
import { STATIONS } from '@/libs/catalogue';
import { findList } from '@/libs/catalogue/lists';
import type { Browsing } from '@/libs/catalogue/types';

const flash = STATIONS.find(({ key }) => key === 'gta-vi/flash-fm')!;
const sanAndreas = findList('gta-san-andreas')!;

function open(address: string) {
	return new URL(address, 'https://example.com').searchParams;
}

describe('the address of the Listen page', () => {
	it('opens a shared station among the others from its game', () => {
		const params = open('/?station=gta-vi/flash-fm');

		expect(readStation(params)).toBe(flash);
		expect(readBrowsing(params)).toEqual({ list: flash.game, search: '', page: 1 });
	});

	it('comes back to the same place after a reload', () => {
		// Every kind of list, with and without a station that belongs to another one.
		const places: Browsing[] = [
			{ list: 'all', search: '', page: 4 },
			{ list: 'favorites', search: '', page: 1 },
			{ list: sanAndreas, search: "rock & roll, don't stop", page: 2 },
			{ list: flash.game, search: '', page: 3 },
		];

		for (const place of places) {
			for (const station of [null, flash]) {
				const params = open(buildAddress(place, station));

				expect(readBrowsing(params)).toEqual(place);
				expect(readStation(params)).toBe(station ?? undefined);
			}
		}
	});

	it('spells a search as the browser does, or the page would go on replacing its own address', () => {
		const address = buildAddress({ search: 'don\'t & "stop" (é) + 100%' });

		const inBrowser = new URL(address, 'https://example.com');

		expect(inBrowser.pathname + inBrowser.search).toBe(address);
	});

	it('shows all stations when someone broke the address', () => {
		for (const address of ['/?list=gta-ix&page=2.5', '/?station=nope&page=-1', '/?page=abc']) {
			expect(readBrowsing(open(address))).toEqual({ list: 'all', search: '', page: 1 });
		}
	});
});
