import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import type { RadioStation } from '@/libs/catalogue/types';
import { toggleFavorite } from '@/libs/favorites';
import { IconButton } from './iconButton';

interface Props {
	station: RadioStation;
	className?: string;
}

export function FavoriteButton({ station, className = '' }: Props) {
	const favorites = useFavorites();

	return (
		<IconButton
			icon={Heart}
			label={`Love ${station.name}`}
			isPressed={favorites.includes(station.key)}
			className={`favorite-button ${className}`}
			onClick={() => toggleFavorite(station.key)}
		/>
	);
}
