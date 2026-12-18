import { useCallback } from 'react';
import { ThemeProvider } from '@valentinvatto/grove';
import { Page, PageContent } from '@valentinvatto/grove/page';
import { Outlet, useRouter } from '@tanstack/react-router';

// Components
import { TabTitle } from './tabTitle';
import { PlayerBar } from './playerBar';
import { SiteFooter } from './siteFooter';
import { SiteHeader } from './siteHeader';

// Dependencies
import { PlayerProvider } from '@radio/player';

// The player sits above the pages, so the music goes on while someone looks around.
export function AppShell() {
	// State
	const router = useRouter();

	// Handlers
	const handleNavigate = useCallback((to: string) => router.history.push(to), [router]);

	return (
		<ThemeProvider navigate={handleNavigate}>
			<PlayerProvider>
				<TabTitle />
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
