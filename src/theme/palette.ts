import { grove } from '@valentinvatto/grove';
import type { Palette } from '@valentinvatto/grove';

// Lime marks only what is active or the main action. Roles that are not here keep Grove's colour.
export const palette: Palette = {
	id: 'grand-theft-radio',
	name: 'Grand Theft Radio',
	colors: {
		...grove.colors,
		canvas: '#0D0D0F',
		surface: '#17171A',
		raised: '#202024',
		edge: '#2C2C31',
		edgeStrong: '#777780',

		ink: '#F6F5F0',
		inkSoft: '#CBCAC6',
		inkMuted: '#A5A4A3',
		inkDisabled: '#7C7C80',

		primary: '#D7FF3E',
		primaryHover: '#E2FF70',
		primaryPressed: '#BEE52B',
		onPrimary: '#12140B',
		primaryText: '#D7FF3E',

		focusRing: '#F6F5F0',
	},
};
