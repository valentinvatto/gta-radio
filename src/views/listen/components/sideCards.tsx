import { site } from '@radio/seo/site';
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Surface } from '@valentinvatto/grove/surface';

export function SideCards() {
	return (
		<aside className="side-cards" aria-label="Sponsors and requests">
			<div className="sponsor-card">
				<Stack gap="sm">
					<Text variant="label" as="h2">
						A word from our sponsors
					</Text>
					<Surface>
						<div className="sponsor-card__message">
							<Text variant="title" as="p" align="center">
								Hope you enjoy the radios.
							</Text>
						</div>
					</Surface>
				</Stack>
			</div>
			<Surface>
				<Stack gap="md">
					<Text variant="title" as="h2">
						Missing a station?
					</Text>
					<Text variant="body-sm">Tell us which one, and where to find it.</Text>
					<Button variant="outlined" fullWidth href={`${site.repository}/issues`}>
						Ask on GitHub
					</Button>
				</Stack>
			</Surface>
		</aside>
	);
}
