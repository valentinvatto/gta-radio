import type { RadioStation } from '@/libs/catalogue/types';
import { useSeeking } from '../hooks/useSeeking';
import { PlayerBar } from './playerBar';
import { PlayerColumn } from './playerColumn';

interface Props {
	station: RadioStation;
	onShare: () => void;
}

/** Both layouts are here, and the theme shows the one that fits the window: the other is there for nobody. */
export function StationPlayer({ station, onShare }: Props) {
	const seeking = useSeeking();

	return (
		<>
			<PlayerColumn station={station} seeking={seeking} onShare={onShare} />
			<PlayerBar station={station} seeking={seeking} onShare={onShare} />
		</>
	);
}
