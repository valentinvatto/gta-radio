import { StrictMode } from 'react';
import { StaticRouter } from 'react-router';
import { renderToString } from 'react-dom/server';
import { App } from './app';
import { notFoundPage, pages, type PageInfo } from './seo/pages';
import { renderHead, renderRobots, renderSitemap } from './seo/files';

type SiteFile = { name: string; content: string };

// Constants
const HEAD_SLOT = '<!-- head -->';
const APP_SLOT = '<!-- app -->';

// Functions
/** What the build adds beside the app: one HTML file per address, and what search engines ask for. */
export function renderFiles(template: string): SiteFile[] {
	return [
		...[...pages, notFoundPage].map((page) => renderPage(template, page)),
		{ name: 'sitemap.xml', content: renderSitemap() },
		{ name: 'robots.txt', content: renderRobots() },
	];
}

// Internals
function renderPage(template: string, page: PageInfo): SiteFile {
	const html = renderToString(
		<StrictMode>
			<StaticRouter location={page.path}>
				<App />
			</StaticRouter>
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
