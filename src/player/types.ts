import type { RadioStation } from '@radio/catalogue/types';

export type PlayerStatus = 'loading' | 'playing' | 'paused' | 'failed';

export type Player = {
	/** Null until the first station is picked. */
	station: RadioStation | null;
	status: PlayerStatus;
	/** Playing, or about to. */
	isOn: boolean;
	/** Everyone hears the same moment. Off, someone moves around the recording as they like. */
	isLive: boolean;
	isLooping: boolean;
	/** The length of the station's recording in seconds; null until it is known. */
	duration: number | null;
	/** From 0 to 1. */
	volume: number;
	/** In seconds. A function, because it changes all the time and only the timeline shows it. */
	getPosition: () => number;
	/** Also tries again after a failure. */
	play: (station: RadioStation) => void;
	pause: () => void;
	/** Stops the audio and clears the station, which closes the player. */
	stop: () => void;
	/** Plays the station, or pauses it when it is the one that is on. */
	toggle: (station: RadioStation) => void;
	step: (by: number) => void;
	/** Goes to a moment of the recording, in seconds. This leaves live. */
	seek: (position: number) => void;
	setLive: (isLive: boolean) => void;
	setLooping: (isLooping: boolean) => void;
	setVolume: (volume: number) => void;
};

/** What the next visit needs to pick up where this one ended. */
export type Resume = {
	key: string;
	/** In seconds; 0 when the station was live, where the clock decides. */
	position: number;
};
