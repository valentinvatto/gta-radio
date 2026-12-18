import { useEffect, useRef, useState, type ReactNode } from 'react';

// Dependencies
import { PlayerContext } from './context';
import { useFavorites } from '@radio/favorites';
import { useStoredValue } from '@radio/storage';
import { getBroadcastPosition } from './broadcast';
import { useMediaSession } from './useMediaSession';
import { stations } from '@radio/catalogue/stations';
import { findSharedStation, settleSharedStation } from './link';
import { findList, findNeighbour, getListId } from '@radio/catalogue/lists';
import { liveSetting, loopSetting, resumeSetting, volumeSetting } from './settings';

// Types
import type { Player, PlayerStatus } from './types';
import type { RadioStation, StationList } from '@radio/catalogue/types';

// Constants
const SAVE_EVERY = 5000; // In ms.

interface Props {
	children: ReactNode;
}

// Nothing here is memoized: it renders only when something the pages show has changed.
export function PlayerProvider({ children }: Props) {
	// Data
	const isLive = useStoredValue(liveSetting);
	const isLooping = useStoredValue(loopSetting);
	const volume = useStoredValue(volumeSetting);
	const favorites = useFavorites();

	// State
	const audioRef = useRef<HTMLAudioElement>(null);
	const [first] = useState(findFirst); // Waits in the bar, paused: music starts only when someone presses something.
	const startRef = useRef(first?.position ?? 0); // Where a recording starts when it isn't live, in seconds.
	const [station, setStation] = useState<RadioStation | null>(first?.station ?? null);
	const [list, setList] = useState<StationList>(first?.list ?? 'all'); // Where the next station comes from.
	const [status, setStatus] = useState<PlayerStatus>('paused');
	const [duration, setDuration] = useState<number | null>(null);

	// Derived values
	const isOn = status === 'loading' || status === 'playing';

	// Effects
	useEffect(settleSharedStation, []);

	useEffect(() => {
		if (audioRef.current) audioRef.current.volume = volume;
	}, [volume]);

	useEffect(() => {
		if (!station) return;
		const { key } = station;

		function save() {
			const audio = audioRef.current;
			if (!audio) return;

			const position = isLive ? 0 : readPosition(audio, startRef.current);
			resumeSetting.save({ key, position, list: getListId(list) });
		}

		save();
		const timer = isOn && !isLive ? setInterval(save, SAVE_EVERY) : undefined;
		window.addEventListener('pagehide', save);

		return () => {
			clearInterval(timer);
			window.removeEventListener('pagehide', save);
		};
	}, [station, list, isLive, isOn]);

	// Handlers
	function handlePlay(next: RadioStation, nextList: StationList) {
		setList(nextList);
		start(next);
	}

	function handleResume() {
		if (station) start(station);
	}

	function handlePause() {
		audioRef.current?.pause();
		setStatus('paused');
	}

	function handleStep(by: 1 | -1) {
		if (station) start(findNeighbour(station, by, list, favorites));
	}

	function handleStop() {
		const audio = audioRef.current;
		if (audio) {
			audio.pause();
			audio.removeAttribute('src'); // Not an empty src, which the browser reports as an error.
			audio.load();
		}
		resumeSetting.save(null);
		setStation(null);
		setStatus('paused');
		setDuration(null);
	}

	function handleSeek(position: number) {
		liveSetting.save(false);
		if (audioRef.current) audioRef.current.currentTime = position;
	}

	function handleLive(next: boolean) {
		const audio = audioRef.current;
		liveSetting.save(next);
		if (next && audio) audio.currentTime = getBroadcastPosition(audio.duration, Date.now());
	}

	function handleLoaded() {
		const audio = audioRef.current;
		if (!audio) return;

		audio.currentTime = isLive ? getBroadcastPosition(audio.duration, Date.now()) : startRef.current;
		setDuration(audio.duration);
	}

	function handleWaiting() {
		if (!audioRef.current?.paused) setStatus('loading');
	}

	function handlePaused() {
		if (!audioRef.current?.error) setStatus('paused'); // A station that fails reports a pause right after its error.
	}

	/** The one way music starts, whoever asks for it. */
	function start(next: RadioStation) {
		const audio = audioRef.current;
		if (!audio) return;

		const isLoaded = audio.getAttribute('src') === next.streamUrl; // Not after a reload, when only the bar is back.
		if (next !== station) startRef.current = 0;
		else if (isLoaded) startRef.current = readPosition(audio, startRef.current);
		setStation(next);
		setStatus('loading');

		// Live loads again even after a pause, because the station went on meanwhile.
		if (isLive || !isLoaded || audio.error) {
			setDuration(null);
			audio.src = next.streamUrl;
		}
		audio.play().catch((error: unknown) => {
			// A newer play ends this one with an AbortError, and a broken file reports itself through onError.
			if (error instanceof DOMException && error.name === 'NotAllowedError') setStatus('paused');
		});
	}

	const player: Player = {
		station,
		status,
		isOn,
		isStarting: status === 'loading' && duration === null,
		isLive,
		isLooping,
		duration,
		volume,
		getPosition: () => audioRef.current?.currentTime ?? 0,
		play: handlePlay,
		resume: handleResume,
		pause: handlePause,
		stop: handleStop,
		step: handleStep,
		seek: handleSeek,
		setLive: handleLive,
		setLooping: loopSetting.save,
		setVolume: volumeSetting.save,
	};
	useMediaSession(player);

	return (
		<PlayerContext value={player}>
			{children}
			<audio
				ref={audioRef}
				loop={isLive || isLooping}
				preload="none"
				onLoadedMetadata={handleLoaded}
				onPlaying={() => setStatus('playing')}
				onWaiting={handleWaiting}
				onPause={handlePaused}
				onEnded={() => handleStep(1)} // Never while it loops.
				onError={() => setStatus('failed')}
			/>
		</PlayerContext>
	);
}

// Internals
/** What waits in the bar: a shared link's station, or else the last one. Read once, not followed. */
function findFirst(): { station: RadioStation; position: number; list: StationList } | null {
	if (typeof window === 'undefined') return null; // The build writes the pages for everyone, without a visitor.

	const shared = findSharedStation();
	if (shared) return { station: shared, position: 0, list: shared.game };

	const saved = resumeSetting.read();
	const station = stations.find(({ key }) => key === saved?.key);

	return saved && station ? { station, position: saved.position, list: findList(saved.list) } : null;
}

/** In seconds. An audio element says 0 until its recording has loaded, so until then it is where it will start. */
function readPosition(audio: HTMLAudioElement, start: number): number {
	return audio.readyState === HTMLMediaElement.HAVE_NOTHING ? start : audio.currentTime;
}
