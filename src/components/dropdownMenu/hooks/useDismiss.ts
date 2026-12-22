import { useEffect, useEffectEvent, type RefObject } from 'react';

interface Options {
	/** The trigger and the menu together. */
	boxRef: RefObject<HTMLElement | null>;
	/** Gets the focus back after Escape. */
	triggerRef: RefObject<HTMLElement | null>;
	isOpen: boolean;
	onDismiss: () => void;
}

/** Closes a menu on Escape, on a press outside it, and when the keyboard moves on. */
export function useDismiss({ boxRef, triggerRef, isOpen, onDismiss }: Options): void {
	const dismiss = useEffectEvent(onDismiss);

	useEffect(() => {
		if (!isOpen) return;

		function handleOutside(event: Event) {
			if (event.target instanceof Node && !boxRef.current?.contains(event.target)) dismiss();
		}

		function handleKey(event: KeyboardEvent) {
			if (event.key !== 'Escape') return;

			dismiss();
			triggerRef.current?.focus();
		}

		document.addEventListener('pointerdown', handleOutside);
		document.addEventListener('focusin', handleOutside);
		document.addEventListener('keydown', handleKey);

		return () => {
			document.removeEventListener('pointerdown', handleOutside);
			document.removeEventListener('focusin', handleOutside);
			document.removeEventListener('keydown', handleKey);
		};
	}, [isOpen, boxRef, triggerRef]);
}
