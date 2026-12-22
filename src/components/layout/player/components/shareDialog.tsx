import { Check, Copy, Share2, X } from 'lucide-react';
import { useId, useState } from 'react';
import { IconButton } from '@/components/iconButton';
import { getStationLink } from '@/libs/address';
import type { RadioStation } from '@/libs/catalogue/types';
import { useModalDialog } from '../hooks/useModalDialog';

interface Props {
	station: RadioStation;
	onClose: () => void;
}

export function ShareDialog({ station, onClose }: Props) {
	const id = useId();
	const dialogRef = useModalDialog();
	const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

	// Derived values
	const link = getStationLink(station);
	const canShare = typeof navigator.share === 'function'; // Phones have a share sheet; most desktops don't.
	const isCopied = copyState === 'copied';

	// Handlers
	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(link);
			setCopyState('copied');
		} catch (error) {
			console.warn('The browser would not copy the link.', error);
			setCopyState('failed');
		}
	}

	async function handleShare() {
		try {
			await navigator.share({ title: station.name, url: link });
		} catch (error) {
			if (error instanceof DOMException && error.name === 'AbortError') return; // Closed without sharing.

			console.warn('The browser would not share the link.', error);
			setCopyState('failed');
		}
	}

	return (
		<dialog
			ref={dialogRef}
			className="share-dialog modal"
			aria-labelledby={`${id}-title`}
			aria-describedby={`${id}-text`}
			onClose={onClose}
		>
			<div className="modal-card">
				<header className="modal-card-head">
					<h2 className="modal-card-title" id={`${id}-title`}>
						Share this station
					</h2>
					<IconButton icon={X} label="Close" onClick={() => dialogRef.current?.close()} />
				</header>
				<div className="modal-card-body">
					<p id={`${id}-text`}>
						Send {station.name} to a friend. The link opens the site with it ready to play.
					</p>
					<label className="label mt-4" htmlFor={`${id}-link`}>
						Link
					</label>
					<input
						className="input"
						id={`${id}-link`}
						type="url"
						readOnly
						value={link}
						onFocus={(event) => event.target.select()}
					/>
					<p className="share-dialog__result" role="status">
						{isCopied && 'Copied. Now paste it to a friend.'}
						{copyState === 'failed' && 'That didn’t work. Select the link above and copy it by hand.'}
					</p>
				</div>
				<footer className="modal-card-foot">
					<button type="button" className="button is-primary" onClick={() => void handleCopy()}>
						{isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
						Copy link
					</button>
					{canShare && (
						<button type="button" className="button" onClick={() => void handleShare()}>
							<Share2 aria-hidden="true" />
							Share
						</button>
					)}
				</footer>
			</div>
		</dialog>
	);
}
