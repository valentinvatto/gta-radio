import { site } from './site';
import { pages, type PageInfo } from './pages';

// Constants
const IMAGE = `${site.url}/social.png`;

// Functions
/** The tags that belong in a page's head. */
export function renderHead(page: PageInfo): string {
	const address = getAddress(page);
	const isFound = pages.includes(page);
	const tags = [
		`<title>${escapeHtml(page.title)}</title>`,
		`<meta name="description" content="${escapeHtml(page.description)}" />`,
		isFound ? `<link rel="canonical" href="${address}" />` : '<meta name="robots" content="noindex" />',
		'<meta property="og:type" content="website" />',
		`<meta property="og:site_name" content="${site.name}" />`,
		`<meta property="og:title" content="${escapeHtml(page.title)}" />`,
		`<meta property="og:description" content="${escapeHtml(page.description)}" />`,
		`<meta property="og:url" content="${address}" />`,
		`<meta property="og:image" content="${IMAGE}" />`,
		'<meta property="og:image:width" content="1200" />',
		'<meta property="og:image:height" content="630" />',
		`<meta property="og:image:alt" content="${site.name}" />`,
		'<meta name="twitter:card" content="summary_large_image" />',
	];
	if (page.path === '/') tags.push(renderSiteName());

	return tags.join('\n\t\t');
}

export function renderSitemap(): string {
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...pages.map((page) => `\t<url><loc>${getAddress(page)}</loc></url>`),
		'</urlset>\n',
	].join('\n');
}

export function renderRobots(): string {
	return `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;
}

// Internals
function getAddress(page: PageInfo): string {
	return `${site.url}${page.path}`;
}

/** Google shows this name above a search result instead of the bare domain. */
function renderSiteName(): string {
	const data = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: `${site.url}/` };

	return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function escapeHtml(text: string): string {
	return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}
