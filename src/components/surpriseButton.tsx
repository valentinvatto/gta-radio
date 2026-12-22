import { Dices } from 'lucide-react';

interface Props {
	className?: string;
	onClick: () => void;
}

export function SurpriseButton({ className = '', onClick }: Props) {
	return (
		<button type="button" className={`surprise-button ${className}`} onClick={onClick}>
			<Dices className="surprise-button__icon" aria-hidden="true" />
			Surprise me
		</button>
	);
}
