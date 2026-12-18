import { useRef, useState } from 'react';

// Components
import { Hero } from './components/hero';
import { SideCards } from './components/sideCards';
import { GameFilter } from './components/gameFilter';
import { NoStations } from './components/noStations';
import { StationCard } from './components/stationCard';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { Section } from '@valentinvatto/grove/section';
import { Grid, GridItem } from '@valentinvatto/grove/grid';
import { Container } from '@valentinvatto/grove/container';

// Dependencies
import { useFavorites } from '@radio/favorites';
import { usePlayer } from '@radio/player/context';
import { stations } from '@radio/catalogue/stations';
import { matchesSearch } from '@radio/catalogue/search';

// Types
import type { Filter } from './types';
import type { RadioStation } from '@radio/catalogue/types';

export function ListenView() {
	// Data
	const player = usePlayer();
	const favorites = useFavorites();

	// State
	const listRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState('');
	const [filter, setFilter] = useState<Filter>('all');

	// Derived values
	const isOneGame = typeof filter === 'object';
	const shown = stations.filter((station) => isInFilter(station, filter, favorites) && matchesSearch(station, query));

	// Handlers
	function handleSearch(next: string) {
		setQuery(next);
		if (next) setFilter('all'); // A search looks everywhere, whatever was picked before.
	}

	function handleSurprise() {
		const others = stations.filter((station) => station !== player.station);
		player.play(others[Math.floor(Math.random() * others.length)]);
	}

	function handleShowAll() {
		setQuery('');
		setFilter('all');
	}

	return (
		<>
			<Hero
				query={query}
				onSearch={handleSearch}
				onSearchSubmit={() => listRef.current?.scrollIntoView()}
				onSurprise={handleSurprise}
			/>
			<Section spacing="md">
				<Container>
					<Stack gap="2xl">
						<Stack gap="md">
							<Text variant="h2" id="browse">
								Browse by game
							</Text>
							<GameFilter value={filter} onChange={setFilter} />
						</Stack>
						<div className="listen-layout">
							<div ref={listRef}>
								<Stack gap="lg">
									<Inline justify="between" align="baseline">
										<Text variant="h2">{getListTitle(filter)}</Text>
										<div role="status">
											<Text variant="caption">
												{shown.length === 1 ? '1 station' : `${shown.length} stations`}
											</Text>
										</div>
									</Inline>
									{shown.length === 0 && (
										<NoStations isSearch={query !== ''} onShowAll={handleShowAll} />
									)}
									<Grid
										as="ul"
										columns={{ base: 2, sm: 3, lg: 4, xl: 5 }}
										gap={{ base: 'md', sm: 'lg' }}
									>
										{shown.map((station) => (
											<GridItem key={station.key} as="li">
												<StationCard
													station={station}
													detail={isOneGame ? station.genre : station.game.shortName}
												/>
											</GridItem>
										))}
									</Grid>
								</Stack>
							</div>
							<SideCards />
						</div>
					</Stack>
				</Container>
			</Section>
		</>
	);
}

// Internals
function isInFilter(station: RadioStation, filter: Filter, favorites: readonly string[]): boolean {
	if (filter === 'all') return true;
	if (filter === 'favorites') return favorites.includes(station.key);

	return station.game === filter;
}

function getListTitle(filter: Filter): string {
	if (filter === 'all') return 'All stations';
	if (filter === 'favorites') return 'Your favorites';

	return `${filter.shortName} stations`;
}
