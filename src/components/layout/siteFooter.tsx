import { Text } from '@valentinvatto/grove/text';
import { Link } from '@valentinvatto/grove/link';
import { Stack } from '@valentinvatto/grove/stack';
import { Footer } from '@valentinvatto/grove/footer';
import { Inline } from '@valentinvatto/grove/inline';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';

// Dependencies
import { site } from '@radio/seo/site';
import { GithubIcon } from './githubIcon';

export function SiteFooter() {
	return (
		<Footer>
			<Container>
				<Inline justify="between" wrap={false}>
					<Stack gap="2xs">
						<Text variant="body-sm">
							Made with love with <Link href="https://github.com/valentinvatto/grove">Grove</Link>
						</Text>
						<Text variant="caption" as="p">
							Not affiliated with Rockstar Games or Take-Two Interactive.
						</Text>
					</Stack>
					<IconButton icon={GithubIcon} aria-label="The code on GitHub" href={site.repository} />
				</Inline>
			</Container>
		</Footer>
	);
}
