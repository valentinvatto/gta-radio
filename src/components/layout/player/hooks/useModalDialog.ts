import { useEffect, useRef, type RefObject } from 'react';

/** Opens a `<dialog>` over the page as soon as it is there. A press outside its card closes it, like Escape does. */
export function useModalDialog(): RefObject<HTMLDialogElement | null> {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		function handlePress(event: MouseEvent) {
			if (event.target === dialog) dialog?.close(); // The dialog fills the window; its card is a child.
		}

		if (!dialog.open) dialog.showModal();
		dialog.addEventListener('click', handlePress);

		return () => dialog.removeEventListener('click', handlePress);
	}, []);

	return dialogRef;
}
