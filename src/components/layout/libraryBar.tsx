import { ChevronDown, Gamepad2, Heart } from 'lucide-react';
import { Link } from 'react-router';

// Components
import { DropdownMenu } from '@/components/dropdownMenu';
import { SurpriseButton } from '@/components/surpriseButton';
import { LibraryLink } from './libraryLink';

// Dependencies
import { usePlayer } from '@/hooks/usePlayer';
import { useSurprise } from '@/hooks/useSurprise';
import { buildAddress } from '@/libs/address';
import { GAMES } from '@/libs/catalogue';
import { useCurrentList } from './hooks/useCurrentList';

/** The library on a phone or a tablet: one row that stays in sight while the stations scroll. */
export function LibraryBar() {
	const list = useCurrentList();
	const { station } = usePlayer();
	const playSurprise = useSurprise();

	const game = list === 'all' || list === 'favorites' ? null : list;

	return (
		<nav className="library-bar is-hidden-desktop" aria-label="Stations">
			<DropdownMenu
				trigger={
					<>
						<Gamepad2 className="library-bar__icon" aria-hidden="true" />
						<span className="library-bar__name">
							{game?.shortName ?? 'Games'}
							<ChevronDown className="library-bar__chevron" aria-hidden="true" />
						</span>
					</>
				}
				label={game ? `Games: ${game.shortName}` : undefined}
				triggerClassName={`library-bar__entry ${game ? 'library-bar__entry--current' : ''}`}
			>
				<LibraryLink list="all" />
				{GAMES.map((entry) => (
					<LibraryLink key={entry.id} list={entry} />
				))}
			</DropdownMenu>
			<Link
				to={buildAddress({ list: 'favorites' }, station)}
				className={`library-bar__entry ${list === 'favorites' ? 'library-bar__entry--current' : ''}`}
				aria-current={list === 'favorites' ? 'true' : undefined}
			>
				<Heart className="library-bar__icon" aria-hidden="true" />
				Favorites
			</Link>
			<SurpriseButton className="library-bar__entry" onClick={playSurprise} />
		</nav>
	);
}
