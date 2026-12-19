import { Heart } from 'lucide-react';
import { IconButton } from '@valentinvatto/grove/iconButton';
import type { RadioStation } from '@radio/libs/catalogue/types';
import { toggleFavorite, useFavorites } from '@radio/libs/favorites';

interface Props {
	station: RadioStation;
	size?: 'sm' | 'md';
}

export function HeartButton({ station, size }: Props) {
	// Data
	const favorites = useFavorites();

	return (
		<IconButton
			icon={Heart}
			selectedIcon={Heart}
			size={size}
			aria-label={`Love ${station.name}`}
			isSelected={favorites.includes(station.key)}
			onSelectedChange={() => toggleFavorite(station.key)}
		/>
	);
}
