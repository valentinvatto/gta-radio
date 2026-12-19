import { useLayoutEffect } from 'react';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { NavigationType, Outlet, useLocation, useNavigationType } from 'react-router';

// Components
import { TabTitle } from './tabTitle';
import { PlayerBar } from './playerBar';
import { SiteFooter } from './siteFooter';
import { SiteHeader } from './siteHeader';

export function AppShell() {
	// Data
	const { key } = useLocation(); // New on every visit, also to the page that is already open.
	const navigation = useNavigationType();

	// Effects
	useLayoutEffect(() => {
		if (navigation !== NavigationType.Pop) window.scrollTo(0, 0); // On back and forward the browser finds the old place.
	}, [key, navigation]);

	return (
		<>
			<TabTitle />
			<Page>
				<SiteHeader />
				<PageContent>
					<Outlet />
				</PageContent>
				<SiteFooter />
				<PlayerBar />
			</Page>
		</>
	);
}
