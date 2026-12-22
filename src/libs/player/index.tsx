import { useEffect, useRef, useState, type ReactNode } from 'react';

// Dependencies
import { useFavorites } from '@/hooks/useFavorites';
import { useStoredValue } from '@/hooks/useStoredValue';
import { readStation } from '@/libs/address';
import { STATIONS } from '@/libs/catalogue';
import { findList, findNeighbour, getListId } from '@/libs/catalogue/lists';
import { PlayerContext } from './context';
import { useMediaSession } from './hooks/useMediaSession';
import { getBroadcastPosition } from './parts/broadcast';
import { liveSetting, loopSetting, resumeSetting, volumeSetting } from './parts/settings';

// Types
import type { RadioStation, StationList } from '@/libs/catalogue/types';
import type { Player, PlayerStatus } from './types';

// Constants
const SAVE_INTERVAL_MS = 5000;

interface Props {
	children: ReactNode;
}

// Nothing here is memoized: it renders only when something the pages show has changed.
export function PlayerProvider({ children }: Props) {
	const isLive = useStoredValue(liveSetting);
	const isLooping = useStoredValue(loopSetting);
	const volume = useStoredValue(volumeSetting);
	const favorites = useFavorites();
	const audioRef = useRef<HTMLAudioElement>(null);
	const [first] = useState(findFirst); // Waits in the player, paused: music starts only when someone presses something.
	const startRef = useRef(first?.position ?? 0); // Where a recording starts when it isn't live, in seconds.
	const [station, setStation] = useState<RadioStation | null>(first?.station ?? null);
	const [list, setList] = useState<StationList>(first?.list ?? 'all'); // Where the next station comes from.
	const [status, setStatus] = useState<PlayerStatus>('paused');
	const [duration, setDuration] = useState<number | null>(null);

	// Derived values
	const isOn = status === 'loading' || status === 'playing';
	const player: Player = {
		station,
		next: station && findNeighbour(station, 1, list, favorites),
		status,
		isOn,
		isStarting: status === 'loading' && duration === null,
		isLive,
		isLooping,
		duration,
		volume,
		getPosition: () => audioRef.current?.currentTime ?? 0,
		play,
		resume,
		pause,
		stop,
		step,
		seek,
		setLive,
		setLooping: loopSetting.save,
		setVolume: volumeSetting.save,
	};

	// Effects
	useMediaSession(player);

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
		const timer = isOn && !isLive ? setInterval(save, SAVE_INTERVAL_MS) : undefined;
		window.addEventListener('pagehide', save);

		return () => {
			clearInterval(timer);
			window.removeEventListener('pagehide', save);
		};
	}, [station, list, isLive, isOn]);

	// Handlers
	function play(next: RadioStation, nextList: StationList) {
		setList(nextList);
		start(next);
	}

	function resume() {
		if (station) start(station);
	}

	function pause() {
		audioRef.current?.pause();
		setStatus('paused');
	}

	function step(by: 1 | -1) {
		if (station) start(findNeighbour(station, by, list, favorites));
	}

	function stop() {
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

	function seek(position: number) {
		liveSetting.save(false);
		if (audioRef.current) audioRef.current.currentTime = position;
	}

	function setLive(next: boolean) {
		const audio = audioRef.current;
		liveSetting.save(next);
		if (next && audio) audio.currentTime = getBroadcastPosition(audio.duration, Date.now());
	}

	/** The one way music starts, whoever asks for it. */
	function start(next: RadioStation) {
		const audio = audioRef.current;
		if (!audio) return;

		const isLoaded = audio.getAttribute('src') === next.streamUrl; // Not after a reload, when only the player is back.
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
				onEnded={() => step(1)} // Never while it loops.
				onError={() => setStatus('failed')}
			/>
		</PlayerContext>
	);
}

/** What waits in the player: the address's station, or else the last one. Read once, not followed. */
function findFirst(): { station: RadioStation; position: number; list: StationList } | null {
	const saved = resumeSetting.read();
	const shared = readStation(new URLSearchParams(window.location.search));
	if (shared && shared.key !== saved?.key) return { station: shared, position: 0, list: shared.game };

	const station = STATIONS.find(({ key }) => key === saved?.key);

	return saved && station ? { station, position: saved.position, list: findList(saved.list) ?? 'all' } : null;
}

/** In seconds. An audio element says 0 until its recording has loaded, so until then it is where it will start. */
function readPosition(audio: HTMLAudioElement, start: number): number {
	return audio.readyState === HTMLMediaElement.HAVE_NOTHING ? start : audio.currentTime;
}
