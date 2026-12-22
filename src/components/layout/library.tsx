import { GAMES } from '@/libs/catalogue';
import { LibraryLink } from './libraryLink';
import { SupportLinks } from './supportLinks';

export function Library() {
	return (
		<div className="library is-hidden-touch">
			<nav aria-label="Stations">
				<LibraryLink list="all" />
				<LibraryLink list="favorites" />
				<hr className="library__divider" />
				<p className="library__heading" id="library-games">
					Browse by game
				</p>
				<ul className="library__games" aria-labelledby="library-games">
					{GAMES.map((game) => (
						<li key={game.id}>
							<LibraryLink list={game} />
						</li>
					))}
				</ul>
			</nav>
			<div className="library__support">
				<SupportLinks />
			</div>
		</div>
	);
}
