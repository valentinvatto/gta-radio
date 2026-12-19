import { useState } from 'react';
import { Share2 } from 'lucide-react';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { ShareDialog } from './shareDialog';
import type { RadioStation } from '@radio/libs/catalogue/types';

interface Props {
	station: RadioStation;
}

export function ShareButton({ station }: Props) {
	// State
	const [isOpen, setOpen] = useState(false);

	return (
		<>
			<IconButton icon={Share2} aria-label={`Share ${station.name}`} onPress={() => setOpen(true)} />
			<ShareDialog station={station} isOpen={isOpen} onOpenChange={setOpen} />
		</>
	);
}
