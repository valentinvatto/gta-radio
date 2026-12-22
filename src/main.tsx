import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { PlayerProvider } from '@/libs/player';
import { App } from './app';
import './theme/index.scss';

const root = document.getElementById('root');
if (!root) throw new Error('index.html has lost its #root element.');

createRoot(root).render(
	<StrictMode>
		<BrowserRouter>
			{/* Above the pages, so the music goes on while someone looks around. */}
			<PlayerProvider>
				<App />
			</PlayerProvider>
		</BrowserRouter>
	</StrictMode>
);
