import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

export function NotFoundView() {
	return (
		<Section>
			<Container size="text">
				<Stack gap="lg" align="center">
					<Text variant="h1" align="center">
						Nothing on this frequency
					</Text>
					<Text align="center">Just static here. The page moved, or it never existed.</Text>
					<Button href="/">Back to the stations</Button>
				</Stack>
			</Container>
		</Section>
	);
}
