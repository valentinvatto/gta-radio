import { Coffee, Gamepad2 } from 'lucide-react';
import { NewTabLink } from '@/components/newTabLink';
import { SITE } from '@/libs/site';

// Constants
const LINKS = [
	{ label: 'Buy me a coffee', href: SITE.coffee, icon: Coffee },
	{ label: 'Visit VI:MP', href: SITE.multiplayer, icon: Gamepad2 },
];

interface Props {
	className?: string;
}

export function SupportLinks({ className = '' }: Props) {
	return LINKS.map(({ label, href, icon: Icon }) => (
		<NewTabLink key={href} href={href} className={`support-link ${className}`}>
			<Icon className="support-link__icon" aria-hidden="true" />
			{label}
		</NewTabLink>
	));
}
