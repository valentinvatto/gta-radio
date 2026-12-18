import { Heart, SearchX } from 'lucide-react';
import { Button } from '@valentinvatto/grove/button';
import { EmptyState } from '@valentinvatto/grove/emptyState';

interface Props {
	isSearch: boolean;
	onShowAll: () => void;
}

export function NoStations({ isSearch, onShowAll }: Props) {
	const action = <Button onPress={onShowAll}>Show all stations</Button>;

	if (isSearch) {
		return (
			<EmptyState
				icon={SearchX}
				title="Just static"
				description="Nothing here by that name. Try the name of a game."
				headingLevel={3}
				action={action}
			/>
		);
	}

	return (
		<EmptyState
			icon={Heart}
			title="No favorites yet"
			description="Press the heart on a station. It will wait for you here."
			headingLevel={3}
			action={action}
		/>
	);
}
