import { LoaderCircle, Pause, Play } from 'lucide-react';
import { FavoriteButton } from '@/components/favoriteButton';
import { usePlayer } from '@/hooks/usePlayer';
import type { RadioStation, StationList } from '@/libs/catalogue/types';
import { useSharedCard } from '../hooks/useSharedCard';

interface Props {
	station: RadioStation;
	/** The list it is shown in, which plays on after it. */
	list: StationList;
}

export function StationCard({ station, list }: Props) {
	const player = usePlayer();
	const cardRef = useSharedCard(station);

	const isCurrent = player.station === station;
	const isOn = isCurrent && player.isOn;
	const isStarting = isCurrent && player.isStarting;
	const hasFailed = isCurrent && player.status === 'failed';
	const game = typeof list === 'string' ? station.game.shortName : null; // A game's own list already says it.
	const name = game ? `${station.name}, ${game}` : station.name;

	function handlePress() {
		if (isOn) player.pause();
		else player.play(station, list);
	}

	return (
		<div ref={cardRef} className={`station-card ${isCurrent ? 'station-card--current' : ''}`}>
			<img
				className="station-card__cover"
				src={station.coverUrl}
				alt=""
				width={512}
				height={512}
				loading="lazy"
				decoding="async"
			/>
			{(isStarting || hasFailed) && (
				<span className="station-card__state">{isStarting ? 'Buffering' : 'No signal'}</span>
			)}
			<div className="station-card__text">
				<p className="station-card__name">{station.name}</p>
				{game && <p className="station-card__game">{game}</p>}
			</div>
			<span className={`station-card__play ${isOn ? 'station-card__play--on' : ''}`} aria-hidden="true">
				<PlayIcon isOn={isOn} isStarting={isStarting} />
			</span>
			<button
				type="button"
				className="station-card__press"
				aria-label={`${isOn ? 'Pause' : 'Play'} ${name}`}
				aria-current={isCurrent || undefined}
				aria-busy={isStarting || undefined}
				onClick={handlePress}
			/>
			<FavoriteButton station={station} className="station-card__favorite" />
		</div>
	);
}

interface PlayIconProps {
	isOn: boolean;
	isStarting: boolean;
}

function PlayIcon({ isOn, isStarting }: PlayIconProps) {
	if (isStarting) return <LoaderCircle className="station-card__spinner" />;

	return isOn ? <Pause /> : <Play />;
}
