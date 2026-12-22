interface Props {
	isSpinning?: boolean;
}

export function Vinyl({ isSpinning = false }: Props) {
	return <div className={`player-vinyl ${isSpinning ? 'player-vinyl--spinning' : ''}`} aria-hidden="true" />;
}
