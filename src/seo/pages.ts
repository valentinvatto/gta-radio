import { site } from './site';

export type PageInfo = {
	path: string;
	title: string;
	/** Search results cut it after about 160 characters. */
	description: string;
};

// Constants
export const notFoundPage: PageInfo = {
	path: '/404',
	title: `Nothing on this frequency | ${site.name}`,
	description: 'This page does not exist.',
};

export const pages: PageInfo[] = [
	{
		path: '/',
		title: `${site.name}: listen to GTA radio stations online`,
		description:
			'The mission can wait. Listen to the radio from GTA V, GTA IV, San Andreas, Vice City Stories and GTA III, free in your browser.',
	},
	{
		path: '/downloads',
		title: `Download GTA radio stations | ${site.name}`,
		description:
			'Where to get the GTA radio stations for offline listening: free from archive.org, where fans saved them.',
	},
	{
		path: '/about',
		title: `About | ${site.name}`,
		description:
			'Why Grand Theft Radio exists, how live radio works here, how to turn it off, and where the music comes from.',
	},
];

// Functions
export function findPage(path: string): PageInfo {
	return pages.find((page) => page.path === path) ?? notFoundPage;
}
