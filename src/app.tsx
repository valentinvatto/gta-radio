import { ThemeProvider } from '@valentinvatto/grove';
import { Route, Routes, useNavigate } from 'react-router';

// Views
import { AboutView } from '@radio/views/about';
import { ListenView } from '@radio/views/listen';
import { NotFoundView } from '@radio/views/notFound';
import { DownloadsView } from '@radio/views/downloads';

// Shared
import { AppShell } from '@radio/components/layout/appShell';

// Dependencies
import { PlayerProvider } from '@radio/player';

// Everything but the router itself: the browser has its own, and the build another to write the pages with.
export function App() {
	const navigate = useNavigate();

	return (
		<ThemeProvider navigate={(to) => void navigate(to)}>
			{/* Above the pages, so the music goes on while someone looks around. */}
			<PlayerProvider>
				<Routes>
					<Route element={<AppShell />}>
						<Route path="/" element={<ListenView />} />
						<Route path="/downloads" element={<DownloadsView />} />
						<Route path="/about" element={<AboutView />} />
						<Route path="*" element={<NotFoundView />} />
					</Route>
				</Routes>
			</PlayerProvider>
		</ThemeProvider>
	);
}
