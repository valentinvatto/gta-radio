import type { RadioStation, StationList } from '@/libs/catalogue/types';

export type PlayerStatus = 'loading' | 'playing' | 'paused' | 'failed';

export interface Player {
	/** Null until the first station is picked. */
	station: RadioStation | null;
	/** What `step(1)` starts, in the list the station was picked from; null without a station. */
	next: RadioStation | null;
	status: PlayerStatus;
	/** Playing, or about to. */
	isOn: boolean;
	/** Starting, with nothing to pause yet. A wait in the middle of a station is not this: that one can be paused. */
	isStarting: boolean;
	/** Everyone hears the same moment. Off, someone moves around the recording as they like. */
	isLive: boolean;
	isLooping: boolean;
	/** The length of the station's recording in seconds; null until it is known. */
	duration: number | null;
	/** From 0 to 1. */
	volume: number;
	/** In seconds. A function, because it changes all the time and only the timeline shows it. */
	getPosition: () => number;
	/** Starts a station. The list it was picked from is where the next ones come from. */
	play: (station: RadioStation, list: StationList) => void;
	/** Goes on with the station in the player; also tries again after a failure. */
	resume: () => void;
	pause: () => void;
	/** Stops the audio and clears the station, which closes the player. */
	stop: () => void;
	/** To the next station of the list, or the one before. */
	step: (by: 1 | -1) => void;
	/** Goes to a moment of the recording, in seconds. This leaves live. */
	seek: (position: number) => void;
	setLive: (isLive: boolean) => void;
	setLooping: (isLooping: boolean) => void;
	setVolume: (volume: number) => void;
}

export interface Resume {
	key: string;
	/** In seconds; 0 when the station was live, where the clock decides. */
	position: number;
	/** A game's id, 'all' or 'favorites'. */
	list: string;
}
