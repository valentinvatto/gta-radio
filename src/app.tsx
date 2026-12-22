import { Route, Routes } from 'react-router';
import { AppShell } from '@/components/layout/appShell';
import { AboutView } from '@/views/about';
import { DownloadsView } from '@/views/downloads';
import { ListenView } from '@/views/listen';
import { NotFoundView } from '@/views/notFound';

export function App() {
	return (
		<Routes>
			<Route element={<AppShell />}>
				<Route path="/" element={<ListenView />} />
				<Route path="/downloads" element={<DownloadsView />} />
				<Route path="/about" element={<AboutView />} />
				<Route path="*" element={<NotFoundView />} />
			</Route>
		</Routes>
	);
}
