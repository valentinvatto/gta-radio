import { Dices } from 'lucide-react';
import { usePlayer } from '@/hooks/usePlayer';
import { STATIONS } from '@/libs/catalogue';

interface Props {
	className?: string;
}

export function SurpriseButton({ className = '' }: Props) {
	const { station, play } = usePlayer();

	function handleClick() {
		const others = STATIONS.filter((other) => other !== station);
		play(others[Math.floor(Math.random() * others.length)], 'all');
	}

	return (
		<button type="button" className={`surprise-button ${className}`} onClick={handleClick}>
			<Dices className="surprise-button__icon" aria-hidden="true" />
			Surprise me
		</button>
	);
}
