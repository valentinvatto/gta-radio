import { Ellipsis, Repeat, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { DropdownMenu } from '@/components/dropdownMenu';
import { usePlayer } from '@/hooks/usePlayer';

interface Props {
	/** What this layout has no button for, above what neither has. */
	children?: ReactNode;
}

export function OptionsMenu({ children }: Props) {
	const { isLive, isLooping, setLooping, stop } = usePlayer();

	return (
		<div className="player-options">
			<DropdownMenu
				trigger={<Ellipsis aria-hidden="true" />}
				label="More options"
				triggerClassName="icon-button"
				placement="above"
				align="right"
			>
				{children}
				{!isLive && (
					<button
						type="button"
						className="dropdown-item"
						aria-pressed={isLooping}
						onClick={() => setLooping(!isLooping)}
					>
						<Repeat aria-hidden="true" />
						Loop this station
						<span className="player-options__state" aria-hidden="true">
							{isLooping ? 'On' : 'Off'}
						</span>
					</button>
				)}
				<button type="button" className="dropdown-item" onClick={stop}>
					<X aria-hidden="true" />
					Close the player
				</button>
			</DropdownMenu>
		</div>
	);
}
