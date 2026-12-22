import { Menu, X } from 'lucide-react';
import { useRef } from 'react';
import { IconButton } from '@/components/iconButton';
import { SITE } from '@/libs/site';
import { useBackdropPress } from './hooks/useBackdropPress';
import { PageLinks } from './pageLinks';
import { SupportLinks } from './supportLinks';

/** The way to the pages on a phone or a tablet: a drawer over the page. */
export function SiteMenu() {
	const dialogRef = useRef<HTMLDialogElement>(null);
	useBackdropPress(dialogRef);

	function handleClose() {
		dialogRef.current?.close();
	}

	return (
		<>
			<div className="site-header__menu is-hidden-desktop">
				<IconButton icon={Menu} label="Menu" onClick={() => dialogRef.current?.showModal()} />
			</div>
			{/* Not hidden with its button: a tablet that is turned while it's open would stay blocked by it. */}
			<dialog ref={dialogRef} className="site-menu" aria-label="Menu">
				<div className="site-menu__card">
					<div className="site-menu__header">
						<p className="site-menu__name">{SITE.name}</p>
						<IconButton icon={X} label="Close the menu" onClick={handleClose} />
					</div>
					<nav aria-label="Main">
						<PageLinks className="site-menu__page" onClick={handleClose} />
					</nav>
					<div className="site-menu__support">
						<SupportLinks />
					</div>
				</div>
			</dialog>
		</>
	);
}
