import { StrictMode } from 'react';
import { BrowserRouter } from 'react-router';
import { createRoot } from 'react-dom/client';
import { App } from './app';
import '@valentinvatto/grove/theme.css';
import './theme/index.css'; // After Grove's, to win from it.

const root = document.getElementById('root');
if (!root) throw new Error('index.html has lost its #root element.');

// The page arrives already written, for search engines and a fast first look. React draws it again
// instead of taking it over.
createRoot(root).render(
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>
);
