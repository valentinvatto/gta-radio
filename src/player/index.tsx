import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

// Dependencies
import { PlayerContext } from './context';
import { useStoredValue } from '@radio/storage';
import { useMediaSession } from './useMediaSession';
import { getBroadcastPosition } from './broadcast';
import { liveSetting, loopSetting, resumeSetting, volumeSetting } from './settings';
import { findNeighbour, stations } from '@radio/catalogue/stations';

// Types
import type { Player, PlayerStatus, Resume } from './types';
import type { RadioStation } from '@radio/catalogue/types';

// Constants
const SAVE_EVERY = 5000; // In ms.

interface Props {
	children: ReactNode;
}

export function PlayerProvider({ children }: Props) {
	// Data
	const isLive = useStoredValue(liveSetting);
	const isLooping = useStoredValue(loopSetting);
	const volume = useStoredValue(volumeSetting);
	const saved = useStoredValue(resumeSetting);

	// State
	const audioRef = useRef<HTMLAudioElement>(null);
	const [last] = useState(() => findLast(saved)); // Waits in the bar, paused: music starts only when someone presses something.
	const startRef = useRef(last?.position ?? 0); // Where a recording starts when it isn't live, in seconds.
	const [station, setStation] = useState<RadioStation | null>(last?.station ?? null);
	const [status, setStatus] = useState<PlayerStatus>('paused');
	const [duration, setDuration] = useState<number | null>(null);

	// Derived values
	const isOn = status === 'loading' || status === 'playing';

	// Handlers
	const handlePlay = useCallback(
		(next: RadioStation) => {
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
		},
		[station, isLive]
	);

	const handlePause = useCallback(() => {
		audioRef.current?.pause();
		setStatus('paused');
	}, []);

	const handleStop = useCallback(() => {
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
	}, []);

	const handleToggle = useCallback(
		(next: RadioStation) => {
			if (isOn && next === station) handlePause();
			else handlePlay(next);
		},
		[isOn, station, handlePlay, handlePause]
	);

	const handleStep = useCallback(
		(by: number) => {
			if (station) handlePlay(findNeighbour(station, by));
		},
		[station, handlePlay]
	);

	const handleSeek = useCallback((position: number) => {
		liveSetting.save(false);
		if (audioRef.current) audioRef.current.currentTime = position;
	}, []);

	const handleLive = useCallback((next: boolean) => {
		const audio = audioRef.current;
		liveSetting.save(next);
		if (next && audio) audio.currentTime = getBroadcastPosition(audio.duration, Date.now());
	}, []);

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

	const player = useMemo<Player>(
		() => ({
			station,
			status,
			isOn,
			isLive,
			isLooping,
			duration,
			volume,
			getPosition: () => audioRef.current?.currentTime ?? 0,
			play: handlePlay,
			pause: handlePause,
			stop: handleStop,
			toggle: handleToggle,
			step: handleStep,
			seek: handleSeek,
			setLive: handleLive,
			setLooping: loopSetting.save,
			setVolume: volumeSetting.save,
		}),
		[
			station,
			status,
			isOn,
			isLive,
			isLooping,
			duration,
			volume,
			handlePlay,
			handlePause,
			handleStop,
			handleToggle,
			handleStep,
			handleSeek,
			handleLive,
		]
	);
	useMediaSession(player);

	// Effects
	useEffect(() => {
		if (audioRef.current) audioRef.current.volume = volume;
	}, [volume]);

	useEffect(() => {
		if (!station) return;
		const { key } = station;

		function save() {
			const audio = audioRef.current;
			if (audio) resumeSetting.save({ key, position: isLive ? 0 : readPosition(audio, startRef.current) });
		}

		save();
		const timer = isOn && !isLive ? setInterval(save, SAVE_EVERY) : undefined;
		window.addEventListener('pagehide', save);

		return () => {
			clearInterval(timer);
			window.removeEventListener('pagehide', save);
		};
	}, [station, isLive, isOn]);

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
function findLast(saved: Resume | null): { station: RadioStation; position: number } | null {
	const station = stations.find(({ key }) => key === saved?.key);

	return saved && station ? { station, position: saved.position } : null;
}

/** In seconds. An audio element says 0 until its recording has loaded, so until then it is where it will start. */
function readPosition(audio: HTMLAudioElement, start: number): number {
	return audio.readyState === HTMLMediaElement.HAVE_NOTHING ? start : audio.currentTime;
}
