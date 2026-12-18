import { createMemoryHistory, createRootRoute, createRoute, createRouter } from '@tanstack/react-router';

// Views
import { AboutView } from '@radio/views/about';
import { ListenView } from '@radio/views/listen';
import { NotFoundView } from '@radio/views/notFound';
import { DownloadsView } from '@radio/views/downloads';

// Shared
import { AppShell } from '@radio/components/layout/appShell';

// Constants
const rootRoute = createRootRoute({ component: AppShell, notFoundComponent: NotFoundView });

const routeTree = rootRoute.addChildren([
	createRoute({ getParentRoute: () => rootRoute, path: '/', component: ListenView }),
	createRoute({ getParentRoute: () => rootRoute, path: '/downloads', component: DownloadsView }),
	createRoute({ getParentRoute: () => rootRoute, path: '/about', component: AboutView }),
]);

// Functions
/** Follows the browser's address, or stays on `path` where there is no browser: when the build writes pages. */
export function createAppRouter(path?: string) {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		history: path ? createMemoryHistory({ initialEntries: [path] }) : undefined,
	});
}

declare module '@tanstack/react-router' {
	interface Register {
		router: ReturnType<typeof createAppRouter>;
	}
}
