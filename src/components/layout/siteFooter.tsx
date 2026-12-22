import { SITE } from '@/libs/site';
import { GithubIcon } from './githubIcon';

/** Its links open in a new tab, so the music keeps playing in this one. */
export function SiteFooter() {
	return (
		<footer className="site-footer">
			<p>
				Missing a station?{' '}
				<a
					className="site-footer__link"
					href={`${SITE.repository}/issues`}
					target="_blank"
					rel="noopener noreferrer"
				>
					Tell us, we'll tune it in.
					<span className="is-sr-only"> (opens in a new tab)</span>
				</a>
			</p>
			<p>Not affiliated with Rockstar Games or Take-Two Interactive.</p>
			<a className="site-footer__link" href={SITE.repository} target="_blank" rel="noopener noreferrer">
				<GithubIcon className="site-footer__icon" aria-hidden="true" />
				The code on GitHub
				<span className="is-sr-only"> (opens in a new tab)</span>
			</a>
		</footer>
	);
}
