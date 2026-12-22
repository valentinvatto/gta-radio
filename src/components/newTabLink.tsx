import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
	href: string;
	className?: string;
	children: ReactNode;
}

/** For a link that leaves the site: in a new tab, the music keeps playing in this one. */
export function NewTabLink({ href, className = '', children }: Props) {
	return (
		<a href={href} className={`new-tab-link ${className}`} target="_blank" rel="noreferrer">
			{children}
			<ArrowUpRight className="new-tab-link__icon" aria-hidden="true" />
			<span className="is-sr-only"> (opens in a new tab)</span>
		</a>
	);
}
