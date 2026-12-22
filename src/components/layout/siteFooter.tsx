import { NewTabLink } from '@/components/newTabLink';
import { SITE } from '@/libs/site';
import { GithubIcon } from './githubIcon';

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<p>
				Missing a station?{' '}
				<NewTabLink className="site-footer__link" href={`${SITE.repository}/issues`}>
					Tell us, we'll tune it in.
				</NewTabLink>
			</p>
			<p>Not affiliated with Rockstar Games or Take-Two Interactive.</p>
			<NewTabLink className="site-footer__link" href={SITE.repository}>
				<GithubIcon className="site-footer__icon" aria-hidden="true" />
				The code on GitHub
			</NewTabLink>
		</footer>
	);
}
