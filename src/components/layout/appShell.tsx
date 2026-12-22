import { Outlet } from 'react-router';

// Components
import { Library } from './library';
import { LibraryBar } from './libraryBar';
import { Player } from './player';
import { SiteFooter } from './siteFooter';
import { SiteHeader } from './siteHeader';
import { TabTitle } from './tabTitle';

// Dependencies
import { usePlayer } from '@/hooks/usePlayer';
import { useScrollToTop } from './hooks/useScrollToTop';

export function AppShell() {
	const { station } = usePlayer();
	useScrollToTop();

	return (
		<div className={`app-shell ${station ? 'app-shell--with-station' : ''}`}>
			<TabTitle />
			<a className="app-shell__skip-link" href="#content">
				Skip to the content
			</a>
			<SiteHeader />
			<Library />
			<LibraryBar />
			<main className="app-shell__content" id="content" tabIndex={-1}>
				<Outlet />
			</main>
			<SiteFooter />
			<div className="app-shell__player">
				<Player />
			</div>
		</div>
	);
}
