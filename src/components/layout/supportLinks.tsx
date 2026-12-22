import { ArrowUpRight, Coffee, Gamepad2 } from 'lucide-react';
import { SITE } from '@/libs/site';

// Constants
const LINKS = [
	{ label: 'Buy me a coffee', href: SITE.coffee, icon: Coffee },
	{ label: 'Visit VI:MP', href: SITE.multiplayer, icon: Gamepad2 },
];

interface Props {
	className?: string;
}

/** They open in a new tab, so the music keeps playing in this one. */
export function SupportLinks({ className = '' }: Props) {
	return LINKS.map(({ label, href, icon: Icon }) => (
		<a key={href} className={`support-link ${className}`} href={href} target="_blank" rel="noopener noreferrer">
			<Icon className="support-link__icon" aria-hidden="true" />
			{label}
			<span className="is-sr-only"> (opens in a new tab)</span>
			<ArrowUpRight className="support-link__arrow" aria-hidden="true" />
		</a>
	));
}
