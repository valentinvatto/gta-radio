import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { RouterProvider } from '@tanstack/react-router';
import { createAppRouter } from './router';
import { notFoundPage, pages, type PageInfo } from './seo/pages';
import { renderHead, renderRobots, renderSitemap } from './seo/files';

type SiteFile = { name: string; content: string };

// Constants
const HEAD_SLOT = '<!-- head -->';
const APP_SLOT = '<!-- app -->';

// Functions
/** What the build adds beside the app: one HTML file per address, and what search engines ask for. */
export async function renderFiles(template: string): Promise<SiteFile[]> {
	const files = await Promise.all([...pages, notFoundPage].map((page) => renderPage(template, page)));

	return [
		...files,
		{ name: 'sitemap.xml', content: renderSitemap() },
		{ name: 'robots.txt', content: renderRobots() },
	];
}

// Internals
async function renderPage(template: string, page: PageInfo): Promise<SiteFile> {
	const router = createAppRouter(page.path);
	await router.load();
	const html = renderToString(
		<StrictMode>
			<RouterProvider router={router} />
		</StrictMode>
	);

	return {
		name: page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`,
		content: fillSlot(fillSlot(template, HEAD_SLOT, renderHead(page)), APP_SLOT, html),
	};
}

function fillSlot(template: string, slot: string, content: string): string {
	if (!template.includes(slot)) throw new Error(`index.html has lost its ${slot} comment.`);

	return template.replace(slot, () => content); // A function, because "$" means something in a plain string.
}
