import { useCallback, useEffect } from 'react';
import { ThemeProvider } from '@valentinvatto/grove';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { Outlet, useLocation, useRouter } from '@tanstack/react-router';

// Theme
import { palette } from '@radio/theme/palette';

// Components
import { PlayerBar } from './playerBar';
import { SiteFooter } from './siteFooter';
import { SiteHeader } from './siteHeader';

// Dependencies
import { findPage } from '@radio/seo/pages';
import { PlayerProvider } from '@radio/player';

// The player sits above the pages, so the music goes on while someone looks around.
export function AppShell() {
	// State
	const router = useRouter();
	const { pathname } = useLocation();

	// Effects
	useEffect(() => {
		document.title = findPage(pathname).title;
	}, [pathname]);

	// Handlers
	const handleNavigate = useCallback((to: string) => router.history.push(to), [router]);

	return (
		<ThemeProvider palette={palette} navigate={handleNavigate}>
			<PlayerProvider>
				<Page>
					<SiteHeader />
					<PageContent>
						<Outlet />
					</PageContent>
					<SiteFooter />
					<PlayerBar />
				</Page>
			</PlayerProvider>
		</ThemeProvider>
	);
}
