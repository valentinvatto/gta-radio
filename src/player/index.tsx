import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';

// Dependencies
import { PlayerContext } from './context';
import { useStoredValue } from '@radio/storage';
import { useMediaSession } from './useMediaSession';
import { getBroadcastPosition } from './broadcast';
import { liveSetting, loopSetting } from './settings';
import { findNeighbour } from '@radio/catalogue/stations';

// Types
import type { Player, PlayerStatus } from './types';
import type { RadioStation } from '@radio/catalogue/types';

interface Props {
	children: ReactNode;
}

export function PlayerProvider({ children }: Props) {
	// Data
	const isLive = useStoredValue(liveSetting);
	const isLooping = useStoredValue(loopSetting);

	// State
	const audioRef = useRef<HTMLAudioElement>(null);
	const startRef = useRef(0); // Where a recording starts when it isn't live, in seconds.
	const [station, setStation] = useState<RadioStation | null>(null);
	const [status, setStatus] = useState<PlayerStatus>('paused');
	const [duration, setDuration] = useState<number | null>(null);
	const [volume, setVolume] = useState(1);

	// Derived values
	const isOn = status === 'loading' || status === 'playing';

	// Handlers
	const handlePlay = useCallback(
		(next: RadioStation) => {
			const audio = audioRef.current;
			if (!audio) return;

			const isSame = next === station;
			setStation(next);
			setStatus('loading');

			// Live loads again even after a pause, because the station went on meanwhile.
			if (isLive || !isSame || audio.error) {
				startRef.current = isSame ? audio.currentTime : 0;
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

	const handleVolume = useCallback((next: number) => {
		if (audioRef.current) audioRef.current.volume = next;
		setVolume(next);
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
			toggle: handleToggle,
			step: handleStep,
			seek: handleSeek,
			setLive: handleLive,
			setLooping: loopSetting.save,
			setVolume: handleVolume,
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
			handleToggle,
			handleStep,
			handleSeek,
			handleLive,
			handleVolume,
		]
	);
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
