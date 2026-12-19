import { Text } from '@valentinvatto/grove/text';
import { Link } from '@valentinvatto/grove/link';
import { Card } from '@valentinvatto/grove/card';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Section } from '@valentinvatto/grove/section';
import { Grid, GridItem } from '@valentinvatto/grove/grid';
import { Container } from '@valentinvatto/grove/container';

// Dependencies
import { games, getArchivePage } from '@radio/libs/catalogue/parts/stations';

export function DownloadsView() {
	return (
		<Section spacing="md">
			<Container size="text">
				<Stack gap="xl">
					<Stack gap="md">
						<Text variant="h1">Take them with you</Text>
						<Text variant="body-lg">
							We don't host any of these files. They live on archive.org, a free library of the internet,
							and this site only plays them from there. Want them for a road trip? Get them at the source.
							It's free, and we don't charge you anything either.
						</Text>
					</Stack>
					<Grid as="ul" columns={{ base: 1, sm: 2 }}>
						{games.map((game) => (
							<GridItem key={game.id} as="li">
								<Card
									title={game.name}
									headingLevel={2}
									description={`${game.stations.length} stations.`}
									actions={
										<Button variant="outlined" href={getArchivePage(game)}>
											{`Get ${game.shortName}`}
										</Button>
									}
								/>
							</GridItem>
						))}
					</Grid>
					<Text>
						The archive runs on donations. If it saved you an evening of searching,{' '}
						<Link href="https://archive.org/donate">buy them a coffee</Link>.
					</Text>
				</Stack>
			</Container>
		</Section>
	);
}
