import { usePlayer } from '@/hooks/usePlayer';
import type { RadioStation } from '@/libs/catalogue/types';
import { buildWaveShape } from '../parts/waveShape';
import type { Seeking } from '../types';
import { SeekSlider } from './seekSlider';

// Constants
const BARS = 83;
const WIDTH = 390;
const HEIGHT = 62;
const BAR_WIDTH = 3;
const GAP = (WIDTH - BAR_WIDTH) / (BARS - 1);

interface Props {
	station: RadioStation;
	seeking: Seeking;
}

export function Waveform({ station, seeking }: Props) {
	const { duration } = usePlayer();
	const playedBars = duration ? (seeking.position / duration) * BARS : 0;

	return (
		<div className="player-waveform">
			<svg className="player-waveform__picture" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
				{buildWaveShape(station.key, BARS).map((height, index) => (
					<rect
						key={index}
						className={`player-waveform__bar ${index < playedBars ? 'player-waveform__bar--played' : ''}`}
						x={index * GAP}
						y={((1 - height) * HEIGHT) / 2}
						width={BAR_WIDTH}
						height={height * HEIGHT}
						rx={BAR_WIDTH / 2}
					/>
				))}
			</svg>
			<SeekSlider seeking={seeking} />
		</div>
	);
}
