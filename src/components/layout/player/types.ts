/** Where the recording is, and how someone moves it. One for the whole player, however many sliders show it. */
export interface Seeking {
	/** In seconds. Follows the finger during a drag. */
	position: number;
	/** All the way along a drag. */
	drag: (position: number) => void;
	/** Once, where it is let go. */
	drop: (position: number) => void;
	/** Ends a drag that came back to where it began, for which there is no drop. */
	release: () => void;
}
