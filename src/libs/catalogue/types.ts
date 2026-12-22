export interface Station {
	/** Unique within its game; also the name of its cover file. */
	id: string;
	name: string;
	/** The file's name inside the game's archive.org item. */
	file: string;
}

export interface Game {
	/** Also the name of its covers' folder, its logo and its background. */
	id: string;
	name: string;
	/** What fans call it, for a title or under a station. */
	shortName: string;
	/** The last part of the collection's address on archive.org. */
	archiveItem: string;
	stations: Station[];
}

export interface Series {
	id: string;
	name: string;
	games: Game[];
}

export interface RadioStation extends Station {
	/** Unique across every game. */
	key: string;
	game: Game;
	streamUrl: string;
	coverUrl: string;
}

export type StationList = 'all' | 'favorites' | Game;

export interface Browsing {
	list: StationList;
	/** Empty when nobody is searching. A search looks everywhere and leaves the list as it was. */
	search: string;
	/** From 1. It may be past the last page: an old link, or a list that got shorter. */
	page: number;
}
