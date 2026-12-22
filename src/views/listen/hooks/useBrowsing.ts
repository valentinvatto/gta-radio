import { useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { usePlayer } from '@/hooks/usePlayer';
import { buildAddress, readBrowsing } from '@/libs/address';

/** What is shown of the catalogue. It lives in the address, together with the station in the player. */
export function useBrowsing() {
	const [params] = useSearchParams();
	const { pathname, search: query } = useLocation();
	const navigate = useNavigate();
	const { station } = usePlayer();
	const browsing = readBrowsing(params);
	const current = `${pathname}${query}`;
	const address = buildAddress(browsing, station);

	useEffect(() => {
		if (address !== current) void navigate(address, { replace: true });
	}, [address, current, navigate]);

	function setSearch(search: string) {
		void navigate(buildAddress({ list: browsing.list, search }, station), { replace: true });
	}

	return { ...browsing, setSearch };
}
