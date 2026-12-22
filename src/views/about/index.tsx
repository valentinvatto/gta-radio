import { NewTabLink } from '@/components/newTabLink';
import { SITE } from '@/libs/site';

export function AboutView() {
	return (
		<div className="view">
			<div className="view__header">
				<h1 className="view__title">Just here for the radio</h1>
				<p className="view__intro">
					You steal a car, your song comes on, and the mission can wait. {SITE.name} is for that song: the
					radio stations we love from games, without starting the game.
				</p>
			</div>
			<div className="content about">
				<h2>Why this project?</h2>
				<p>
					A long time ago I wanted to listen to the GTA radio stations, and I couldn't find them. I spent
					hours looking. When I finally found a link, it had taken so much effort that I posted it on Reddit,
					in a comment under someone asking, "does anyone have the radios?"
				</p>
				<p>
					That was years ago, and people still turn up in that thread asking for links, and thanking me for
					it. So this is that comment, grown up: the stations in one place, a press away, and nobody has to
					spend an afternoon hunting for it.
				</p>
				<h2>Is it really live?</h2>
				<p>
					Sort of. It works like the radio in a car: a station keeps going while you're away, you join it
					where it is right now, and everyone else hears the same.
				</p>
				<h2>Am I stuck with a song I don't like?</h2>
				<p>
					No. Drag the line, or go back to the start, however you want. That turns live off, and it stays off
					until you press Go live. Without live, the next station starts when one ends, unless you turn on
					loop in the player's options.
				</p>
				<h2>Where does the music come from?</h2>
				<p>
					From archive.org, where other fans saved it. We don't host the files. They're big and the archive is
					busy, so a station can take a moment to start. And we're not affiliated with Rockstar Games or
					Take-Two Interactive.
				</p>
				<h2>Is a station missing?</h2>
				<p>
					<NewTabLink href={`${SITE.repository}/issues`} className="view__link">
						Tell us on GitHub
					</NewTabLink>
					, and we'll tune it in.
				</p>
				<h2>Where can I see the source code of this?</h2>
				<p>
					All of it is{' '}
					<NewTabLink href={SITE.repository} className="view__link">
						on GitHub
					</NewTabLink>
					. Have a look around.
				</p>
			</div>
		</div>
	);
}
