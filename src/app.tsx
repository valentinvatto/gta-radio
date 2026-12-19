import { ThemeProvider } from '@valentinvatto/grove';
import { Route, Routes, useNavigate } from 'react-router';

// Views
import { AboutView } from '@/views/about';
import { ListenView } from '@/views/listen';
import { NotFoundView } from '@/views/notFound';
import { DownloadsView } from '@/views/downloads';

// Shared
import { AppShell } from '@/components/layout/appShell';

// Dependencies
import { PlayerProvider } from '@/libs/player';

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
