import { useLocation } from 'react-router';
import { useEffect, useRef, useState } from 'react';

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
import { readStation, showInAddress } from '@radio/libs/address';
import { useFavorites } from '@radio/libs/favorites';
import { usePlayer } from '@radio/libs/player/context';
import { isInList } from '@radio/libs/catalogue/parts/lists';
import { stations } from '@radio/libs/catalogue/parts/stations';
import { matchesSearch } from '@radio/libs/catalogue/parts/search';

// Types
import type { StationList } from '@radio/libs/catalogue/types';

export function ListenView() {
	// Data
	const player = usePlayer();
	const favorites = useFavorites();
	const { key } = useLocation(); // New on every visit, also to the page that is already open.

	// State
	const listRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState<StationList>(() => readStation()?.game ?? 'all');

	// Derived values
	const filter = query ? 'all' : category; // A search looks everywhere, and leaves the category as it was.
	const isOneGame = typeof filter === 'object';
	const shown = stations.filter((station) => isInList(station, filter, favorites) && matchesSearch(station, query));

	// Effects
	useEffect(() => showInAddress(player.station), [player.station, key]);

	// Handlers
	function handlePick(next: StationList) {
		setQuery('');
		setCategory(next);
	}

	function handleSurprise() {
		const others = stations.filter((station) => station !== player.station);
		player.play(others[Math.floor(Math.random() * others.length)], 'all');
	}

	return (
		<>
			<Hero
				query={query}
				onSearch={setQuery}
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
							<GameFilter value={filter} onChange={handlePick} />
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
										<NoStations isSearch={query !== ''} onShowAll={() => handlePick('all')} />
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
													list={filter}
													detail={isOneGame ? undefined : station.game.shortName}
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
function getListTitle(filter: StationList): string {
	if (filter === 'all') return 'All stations';
	if (filter === 'favorites') return 'Your favorites';

	return `${filter.shortName} stations`;
}
