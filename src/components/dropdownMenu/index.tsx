import { useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useDismiss } from './hooks/useDismiss';

interface Props {
	/** What the button says or shows. */
	trigger: ReactNode;
	/** For a trigger that is only an icon. */
	label?: string;
	triggerClassName?: string;
	placement?: 'below' | 'above';
	align?: 'left' | 'right';
	/** Bulma's `dropdown-item`s. Pressing a button or a link closes the menu; anything else, such as a slider, doesn't. */
	children: ReactNode;
}

export function DropdownMenu({
	trigger,
	label,
	triggerClassName = '',
	placement = 'below',
	align = 'left',
	children,
}: Props) {
	const menuId = useId();
	const boxRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const [isOpen, setOpen] = useState(false);
	useDismiss({ boxRef, triggerRef, isOpen, onDismiss: () => setOpen(false) });

	function handleMenuClick(event: MouseEvent) {
		if (!(event.target instanceof Element) || !event.target.closest('a, button')) return;

		setOpen(false);
		triggerRef.current?.focus(); // The pressed item disappears, and the focus would be lost with it.
	}

	return (
		<div
			ref={boxRef}
			className={`dropdown ${isOpen ? 'is-active' : ''} ${placement === 'above' ? 'is-up' : ''} ${align === 'right' ? 'is-right' : ''}`}
		>
			<div className="dropdown-trigger">
				<button
					ref={triggerRef}
					type="button"
					className={triggerClassName}
					aria-label={label}
					title={label}
					aria-expanded={isOpen}
					aria-controls={menuId}
					onClick={() => setOpen(!isOpen)}
				>
					{trigger}
				</button>
			</div>
			<div className="dropdown-menu" id={menuId}>
				{/* The presses it hears come from the buttons and links inside, which the keyboard reaches by itself. */}
				<div className="dropdown-content" role="presentation" onClick={handleMenuClick}>
					{children}
				</div>
			</div>
		</div>
	);
}
