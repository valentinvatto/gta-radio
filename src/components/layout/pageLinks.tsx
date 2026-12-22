import { NavLink } from 'react-router';

// Constants
const PAGES = [
	{ label: 'Listen', address: '/' },
	{ label: 'Downloads', address: '/downloads' },
	{ label: 'About', address: '/about' },
];

interface Props {
	className: string;
	onClick?: () => void;
}

export function PageLinks({ className, onClick }: Props) {
	return PAGES.map(({ label, address }) => (
		<NavLink key={address} to={address} className={className} onClick={onClick}>
			{label}
		</NavLink>
	));
}
