import { useEffect, useRef, type RefObject } from 'react';
import { useBackdropPress } from '../../hooks/useBackdropPress';

/** Opens a `<dialog>` over the page as soon as it is there. */
export function useModalDialog(): RefObject<HTMLDialogElement | null> {
	const dialogRef = useRef<HTMLDialogElement>(null);
	useBackdropPress(dialogRef);

	useEffect(() => {
		if (!dialogRef.current?.open) dialogRef.current?.showModal();
	}, []);

	return dialogRef;
}
