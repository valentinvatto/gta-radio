import { SurpriseButton } from '@/components/surpriseButton';
import { useSurprise } from '@/hooks/useSurprise';
import { Vinyl } from './vinyl';

export function EmptyPlayer() {
	const playSurprise = useSurprise();

	return (
		<div className="player-column player-column--empty">
			<div className="player-column__lone-vinyl">
				<Vinyl />
			</div>
			<h2 className="player-column__heading">Nothing on yet</h2>
			<p>Pick a station, or let the dice find your next favorite.</p>
			<SurpriseButton className="surprise-button--boxed" onClick={playSurprise} />
		</div>
	);
}
