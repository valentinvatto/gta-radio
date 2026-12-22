import { getListName } from '@/libs/catalogue/lists';
import type { StationList } from '@/libs/catalogue/types';
import { SearchField } from './searchField';

interface Props {
	list: StationList;
	count: number;
	search: string;
	onSearch: (search: string) => void;
}

export function ListHeader({ list, count, search, onSearch }: Props) {
	return (
		<div className="list-header">
			<div className="list-header__title">
				<h1 className="view__title">{getListName(list)}</h1>
				<p className="list-header__count" role="status">
					{count === 1 ? '1 station' : `${count} stations`}
				</p>
			</div>
			<SearchField value={search} onChange={onSearch} />
		</div>
	);
}
