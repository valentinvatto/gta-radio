import { useEffect, type RefObject } from 'react';

/** Closes a `<dialog>` at a press outside its card, like Escape does by itself. Its children must cover all of it. */
export function useBackdropPress(dialogRef: RefObject<HTMLDialogElement | null>): void {
	useEffect(() => {
		const dialog = dialogRef.current;

		function handlePress(event: MouseEvent) {
			if (event.target === dialog) dialog?.close(); // A press on the backdrop counts as one on the dialog itself.
		}

		dialog?.addEventListener('click', handlePress);

		return () => dialog?.removeEventListener('click', handlePress);
	}, [dialogRef]);
}
