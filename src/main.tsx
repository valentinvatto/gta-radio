import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router';
import { createRoot } from 'react-dom/client';
import { App } from './app';
import '@valentinvatto/grove/theme.css';
import './theme/index.scss'; // After Grove's, to win from it.

const root = document.getElementById('root');
if (!root) throw new Error('index.html has lost its #root element.');

createRoot(root).render(
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>
);
