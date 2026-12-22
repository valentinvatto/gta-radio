import { Heart, Radio } from 'lucide-react';
import { Link } from 'react-router';

// Dependencies
import { useFavorites } from '@/hooks/useFavorites';
import { usePlayer } from '@/hooks/usePlayer';
import { buildAddress } from '@/libs/address';
import { getLogoUrl } from '@/libs/catalogue';
import { getListName, listStations } from '@/libs/catalogue/lists';
import { useCurrentList } from './hooks/useCurrentList';

// Types
import type { StationList } from '@/libs/catalogue/types';

interface Props {
	list: StationList;
}

export function LibraryLink({ list }: Props) {
	const isCurrent = useCurrentList() === list;
	const favorites = useFavorites();
	const { station } = usePlayer();

	const count = listStations(list, favorites).length;

	return (
		<Link
			to={buildAddress({ list }, station)}
			className="library-link"
			aria-current={isCurrent ? 'true' : undefined}
		>
			<ListPicture list={list} />
			<span className="library-link__name">{getListName(list)}</span>
			<span className="library-link__count">
				{count}
				<span className="is-sr-only">{count === 1 ? ' station' : ' stations'}</span>
			</span>
		</Link>
	);
}

interface ListPictureProps {
	list: StationList;
}

function ListPicture({ list }: ListPictureProps) {
	if (list === 'all') return <Radio className="library-link__icon" aria-hidden="true" />;
	if (list === 'favorites') return <Heart className="library-link__icon" aria-hidden="true" />;

	return <img className="library-link__logo" src={getLogoUrl(list)} alt="" width={48} height={48} />;
}
