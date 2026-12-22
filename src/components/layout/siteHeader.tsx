import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { DropdownMenu } from '@/components/dropdownMenu';
import { SurpriseButton } from '@/components/surpriseButton';
import { useSurprise } from '@/hooks/useSurprise';
import { SupportLinks } from './supportLinks';

// Constants
const PAGES = [
	{ label: 'Listen', address: '/' },
	{ label: 'Downloads', address: '/downloads' },
	{ label: 'About', address: '/about' },
];

export function SiteHeader() {
	const playSurprise = useSurprise();

	return (
		<header className="site-header">
			<Link to="/" className="site-header__brand">
				<img className="site-header__monogram" src="/assets/monogram.svg" alt="" width={52} height={50} />
				<span>
					Grand Theft <span className="site-header__accent">Radio</span>
				</span>
			</Link>

			<nav className="site-header__pages is-hidden-touch" aria-label="Main">
				{PAGES.map(({ label, address }) => (
					<NavLink key={address} to={address} className="site-header__page">
						{label}
					</NavLink>
				))}
			</nav>
			<div className="is-hidden-touch">
				<SurpriseButton className="surprise-button--boxed" onClick={playSurprise} />
			</div>

			<nav className="site-header__menu is-hidden-desktop" aria-label="Main">
				<DropdownMenu
					trigger={<Menu aria-hidden="true" />}
					label="Menu"
					triggerClassName="icon-button"
					align="right"
				>
					{PAGES.map(({ label, address }) => (
						<NavLink key={address} to={address} className="dropdown-item">
							{label}
						</NavLink>
					))}
					<hr className="dropdown-divider" />
					<SupportLinks className="dropdown-item" />
				</DropdownMenu>
			</nav>
		</header>
	);
}
