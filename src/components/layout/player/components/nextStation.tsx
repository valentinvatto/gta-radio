import { SkipForward } from 'lucide-react';
import { IconButton } from '@/components/iconButton';
import { usePlayer } from '@/hooks/usePlayer';
import type { RadioStation } from '@/libs/catalogue/types';

interface Props {
	station: RadioStation;
}

export function NextStation({ station }: Props) {
	const { step } = usePlayer();

	return (
		<div className="player-next">
			<img className="player-next__cover" src={station.coverUrl} alt="" width={65} height={65} />
			<div className="player-next__names">
				<p className="player-next__label">Next station</p>
				<p className="player-next__name">{station.name}</p>
			</div>
			<IconButton
				icon={SkipForward}
				label={`Skip to ${station.name}`}
				variant="outlined"
				onClick={() => step(1)}
			/>
		</div>
	);
}
