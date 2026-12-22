import { Link } from 'react-router';
import { SurpriseButton } from '@/components/surpriseButton';
import { useSurprise } from '@/hooks/useSurprise';
import { PageLinks } from './pageLinks';
import { SiteMenu } from './siteMenu';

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
				<PageLinks className="site-header__page" />
			</nav>
			<div className="is-hidden-touch">
				<SurpriseButton className="surprise-button--boxed" onClick={playSurprise} />
			</div>

			<SiteMenu />
		</header>
	);
}
