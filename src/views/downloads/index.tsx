import { NewTabLink } from '@/components/newTabLink';
import { GAMES } from '@/libs/catalogue';
import { GameCard } from './components/gameCard';

export function DownloadsView() {
	return (
		<div className="view">
			<div className="view__header">
				<h1 className="view__title">Take them with you</h1>
				<p className="view__intro">
					We don't host any of these files. They live on archive.org, a free library of the internet, and this
					site only plays them from there. Want them for a road trip? Get them at the source. It's free, and
					we don't charge you anything either.
				</p>
			</div>
			<ul className="game-grid">
				{GAMES.map((game) => (
					<li key={game.id}>
						<GameCard game={game} />
					</li>
				))}
			</ul>
			<p className="view__note">
				The archive runs on donations. If it saved you an evening of searching,{' '}
				<NewTabLink href="https://archive.org/donate" className="view__link">
					buy them a coffee
				</NewTabLink>
				.
			</p>
		</div>
	);
}
