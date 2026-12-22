import { Link } from 'react-router';

export function NotFoundView() {
	return (
		<div className="view">
			<div className="view__header">
				<h1 className="view__title">Nothing on this frequency</h1>
				<p className="view__intro">Just static here. The page moved, or it never existed.</p>
				<Link className="button is-primary" to="/">
					Back to the stations
				</Link>
			</div>
		</div>
	);
}
