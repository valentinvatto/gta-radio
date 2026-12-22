import { useLayoutEffect } from 'react';
import { NavigationType, useLocation, useNavigationType } from 'react-router';

/**
 * Starts a new visit at the top. Back and forward leave the place to the browser, and an address that is only
 * replaced, as when the next station starts, never moves the page.
 */
export function useScrollToTop(): void {
	const { key } = useLocation(); // New on every visit, also to the page that is already open.
	const navigation = useNavigationType();

	useLayoutEffect(() => {
		if (navigation === NavigationType.Push) window.scrollTo(0, 0);
	}, [key, navigation]);
}
