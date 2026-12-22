import { NewTabLink } from '@/components/newTabLink';
import { getArchivePage, getBackgroundUrl, getLogoUrl } from '@/libs/catalogue';
import type { Game } from '@/libs/catalogue/types';

interface Props {
	game: Game;
}

export function GameCard({ game }: Props) {
	return (
		<article className="card game-card">
			<div className="game-card__picture">
				<img className="game-card__background" src={getBackgroundUrl(game)} alt="" width={512} height={512} />
				<img className="game-card__logo" src={getLogoUrl(game)} alt="" />
			</div>
			<div className="card-content game-card__content">
				<div>
					<h2 className="game-card__name">{game.name}</h2>
					<p>{`${game.stations.length} stations`}</p>
				</div>
				<NewTabLink href={getArchivePage(game)} className="button is-fullwidth game-card__get">
					{`Get ${game.shortName}`}
				</NewTabLink>
			</div>
		</article>
	);
}
