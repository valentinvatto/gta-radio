import { LoaderCircle, type LucideIcon } from 'lucide-react';

interface Props {
	icon: LucideIcon;
	/** What it does, for screen readers and as its tooltip. */
	label: string;
	variant?: 'plain' | 'outlined' | 'primary';
	/** For a button that switches something on and off. */
	isPressed?: boolean;
	isLoading?: boolean;
	className?: string;
	onClick: () => void;
}

export function IconButton({
	icon: Icon,
	label,
	variant = 'plain',
	isPressed,
	isLoading = false,
	className = '',
	onClick,
}: Props) {
	return (
		<button
			type="button"
			className={`icon-button icon-button--${variant} ${className}`}
			aria-label={label}
			title={label}
			aria-pressed={isPressed}
			aria-busy={isLoading || undefined}
			onClick={onClick}
		>
			{isLoading ? <LoaderCircle aria-hidden="true" /> : <Icon aria-hidden="true" />}
		</button>
	);
}
