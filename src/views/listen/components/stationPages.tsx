import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { usePlayer } from '@/hooks/usePlayer';
import { buildAddress } from '@/libs/address';
import type { Browsing } from '@/libs/catalogue/types';

// Constants
const MAX_LINKS = 7; // With the gaps counted, so the row stays as wide on every page.

interface Props {
	browsing: Browsing;
	pageCount: number;
	/** Which stations this page shows, in words. */
	range: string;
}

export function StationPages({ browsing, pageCount, range }: Props) {
	const { station } = usePlayer();
	const { page } = browsing;

	function getPageAddress(target: number): string {
		return buildAddress({ ...browsing, page: target }, station);
	}

	return (
		<div className="station-pages">
			<p role="status">{range}</p>
			<nav className="pagination is-centered" aria-label="Pages">
				{/* At either end these lead to the page itself, so the keyboard's focus never gets lost. */}
				<Link
					className={`pagination-previous ${page === 1 ? 'is-disabled' : ''}`}
					to={getPageAddress(Math.max(1, page - 1))}
					aria-label="Previous page"
					aria-disabled={page === 1}
				>
					<ChevronLeft aria-hidden="true" />
				</Link>
				<ul className="pagination-list">
					{listPages(page, pageCount).map((target, index) => (
						<li key={target ?? `gap-${index}`}>
							{target === null ? (
								<span className="pagination-ellipsis">…</span>
							) : (
								<Link
									className={`pagination-link ${target === page ? 'is-current' : ''}`}
									to={getPageAddress(target)}
									aria-label={`Page ${target}`}
									aria-current={target === page ? 'page' : undefined}
								>
									{target}
								</Link>
							)}
						</li>
					))}
				</ul>
				<Link
					className={`pagination-next ${page === pageCount ? 'is-disabled' : ''}`}
					to={getPageAddress(Math.min(pageCount, page + 1))}
					aria-label="Next page"
					aria-disabled={page === pageCount}
				>
					<ChevronRight aria-hidden="true" />
				</Link>
			</nav>
		</div>
	);
}

/** The first, the last and those around this page; null is a gap between them. */
function listPages(page: number, last: number): (number | null)[] {
	if (last <= MAX_LINKS) return Array.from({ length: last }, (_, index) => index + 1);
	if (page <= 4) return [1, 2, 3, 4, 5, null, last];
	if (page >= last - 3) return [1, null, last - 4, last - 3, last - 2, last - 1, last];

	return [1, null, page - 1, page, page + 1, null, last];
}
