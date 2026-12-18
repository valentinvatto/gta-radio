import type { LucideIcon } from 'lucide-react';

export type Station = {
	/** Unique within its game; also the name of its cover file. */
	id: string;
	name: string;
	genre: string;
	/** The file's name inside the game's archive.org item. */
	file: string;
};

export type Game = {
	/** Also the name of its covers' folder. */
	id: string;
	name: string;
	/** What fans call it, for a tab or under a station. */
	shortName: string;
	/** Beside the short name, where someone picks a game. */
	icon: LucideIcon;
	/** The last part of the collection's address on archive.org. */
	archiveItem: string;
	stations: Station[];
};

export type Series = {
	id: string;
	name: string;
	games: Game[];
};

export type RadioStation = Station & {
	/** Unique across every game. */
	key: string;
	game: Game;
	streamUrl: string;
	coverUrl: string;
};
