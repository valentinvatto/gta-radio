import { Heart } from 'lucide-react';

// Components
import { GithubIcon } from './githubIcon';

// Grove
import { Link } from '@valentinvatto/grove/link';
import { Footer } from '@valentinvatto/grove/footer';
import { Inline } from '@valentinvatto/grove/inline';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';

// Dependencies
import { site } from '@radio/libs/site';

export function SiteFooter() {
	return (
		<Footer>
			<Container>
				<Inline justify="between" wrap={false}>
					<div className="site-footer">
						<p>
							Made with <Heart className="site-footer__heart" size="1em" role="img" aria-label="love" />{' '}
							and <Link href="https://github.com/valentinvatto/grove">Grove</Link>
						</p>
						<p className="site-footer__print">
							Not affiliated with Rockstar Games or Take-Two Interactive.
						</p>
					</div>
					<IconButton icon={GithubIcon} aria-label="The code on GitHub" href={site.repository} />
				</Inline>
			</Container>
		</Footer>
	);
}
