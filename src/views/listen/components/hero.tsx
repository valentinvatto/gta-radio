import { Dices } from 'lucide-react';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Container } from '@valentinvatto/grove/container';
import { SearchField } from '@valentinvatto/grove/searchField';

// Dependencies
import heroPicture from '@assets/hero.svg';
import narrowPicture from '@assets/heroNarrow.svg';

interface Props {
	query: string;
	onSearch: (query: string) => void;
	onSearchSubmit: () => void;
	onSurprise: () => void;
}

// Not Grove's Banner: its text sits at the bottom, and this one belongs in the middle.
export function Hero({ query, onSearch, onSearchSubmit, onSurprise }: Props) {
	return (
		<div className="hero">
			<picture>
				<source media="not all and (min-width: 64rem)" srcSet={narrowPicture} />
				<img src={heroPicture} alt="" className="hero__picture" />
			</picture>
			<div className="hero__content">
				<Container>
					<Stack gap="md">
						<Text variant="display" align="center">
							The mission can wait.
						</Text>
						<Text variant="body-lg" align="center">
							The radio from GTA V, GTA IV, San Andreas and more, all in one place.
						</Text>
						<div className="hero__search">
							<SearchField
								aria-label="Search stations"
								placeholder="Station, game or genre"
								size="lg"
								value={query}
								onChange={onSearch}
								onSubmit={onSearchSubmit}
							/>
							<Button size="lg" startIcon={Dices} onPress={onSurprise}>
								Surprise me
							</Button>
						</div>
					</Stack>
				</Container>
			</div>
		</div>
	);
}
