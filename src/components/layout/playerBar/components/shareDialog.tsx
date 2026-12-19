import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Dialog } from '@valentinvatto/grove/dialog';
import { TextField } from '@valentinvatto/grove/textField';

// Dependencies
import { getStationLink } from '@radio/libs/address';

// Types
import type { RadioStation } from '@radio/libs/catalogue/types';

interface Props {
	station: RadioStation;
	isOpen: boolean;
	onOpenChange: (isOpen: boolean) => void;
}

type CopyState = 'idle' | 'copied' | 'failed';

export function ShareDialog({ station, isOpen, onOpenChange }: Props) {
	// State
	const [copyState, setCopyState] = useState<CopyState>('idle');

	// Derived values
	const link = isOpen ? getStationLink(station) : '';
	const canShare = isOpen && typeof navigator.share === 'function'; // Phones have a share sheet; most desktops don't.

	// Handlers
	function handleCopy() {
		navigator.clipboard.writeText(link).then(
			() => setCopyState('copied'),
			() => setCopyState('failed')
		);
	}

	function handleShare() {
		// Closing the sheet without sharing rejects; that is an answer, not an error.
		navigator.share({ title: station.name, url: link }).catch(() => undefined);
	}

	function handleOpenChange(next: boolean) {
		if (!next) setCopyState('idle');
		onOpenChange(next);
	}

	return (
		<Dialog
			isOpen={isOpen}
			onOpenChange={handleOpenChange}
			title="Share this station"
			description={`Send ${station.name} to a friend. The link opens the site with it ready to play.`}
			size="sm"
			footer={
				<>
					{canShare && (
						<Button variant="outlined" startIcon={Share2} onPress={handleShare}>
							Share
						</Button>
					)}
					<Button startIcon={copyState === 'copied' ? Check : Copy} onPress={handleCopy}>
						{copyState === 'copied' ? 'Copied' : 'Copy link'}
					</Button>
				</>
			}
		>
			<Stack gap="sm">
				<TextField label="Link" value={link} isReadOnly type="url" />
				<div role="status">
					{copyState === 'failed' && (
						<Text variant="caption" tone="soft">
							Your browser would not copy it. Select the link above and copy it by hand.
						</Text>
					)}
				</div>
			</Stack>
		</Dialog>
	);
}
