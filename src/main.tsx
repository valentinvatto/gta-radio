import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { createAppRouter } from './router';
import { openSharedStation } from './player/link';
import '@valentinvatto/grove/theme.css';
import './theme/index.css'; // After Grove's, to win from it.

// Constants
const root = document.getElementById('root');
if (!root) throw new Error('index.html has lost its #root element.');

// Main
// The page arrives already written, for search engines and a fast first look. React draws it again
// instead of taking it over, and waits for the route first, so nothing flickers.
const router = createAppRouter();
await router.load();
openSharedStation();

createRoot(root).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>
);
