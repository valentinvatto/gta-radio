import type { ReactNode } from 'react';
import { Car, Coffee, Drama, Flag, Gamepad2, Radio, type LucideIcon } from 'lucide-react';

// Grove
import { Icon } from '@valentinvatto/grove/icon';
import { Text } from '@valentinvatto/grove/text';
import { Badge } from '@valentinvatto/grove/badge';
import { Stack } from '@valentinvatto/grove/stack';
import { Button } from '@valentinvatto/grove/button';
import { Inline } from '@valentinvatto/grove/inline';
import { Surface } from '@valentinvatto/grove/surface';

// Dependencies
import { site } from '@radio/libs/site';

export function SideCards() {
	return (
		<aside className="side-cards" aria-label="Support, news and requests">
			<div className="side-cards__first">
				<SideCard
					icon={Coffee}
					title="A word from our sponsor"
					text="That's me. I run on coffee."
					action="Buy me a coffee"
					href={site.coffee}
				/>
				<SideCard
					icon={Gamepad2}
					title="GTA 6 Multiplayer"
					text="Cruise GTA VI with your friends, FiveM style. Can't wait? Same here."
					action="Visit VI:MP"
					href={site.multiplayer}
				>
					<Inline gap="xs">
						<Badge tone="primary" dot>
							In the making
						</Badge>
						<Badge icon={Car}>Freeroam</Badge>
						<Badge icon={Drama}>Roleplay</Badge>
						<Badge icon={Flag}>Derby</Badge>
					</Inline>
				</SideCard>
			</div>
			<SideCard
				icon={Radio}
				title="Missing a station?"
				text="Tell us, we'll tune it in."
				action="Ask on GitHub"
				href={`${site.repository}/issues`}
			/>
		</aside>
	);
}

// Internals
interface SideCardProps {
	icon: LucideIcon;
	title: string;
	text: string;
	action: string;
	href: string;
	children?: ReactNode;
}

function SideCard({ icon, title, text, action, href, children }: SideCardProps) {
	return (
		<Surface padding="lg">
			<Stack gap="lg">
				<Stack gap="md">
					<Inline gap="sm" wrap={false}>
						<span className="side-cards__icon">
							<Icon icon={icon} size={24} />
						</span>
						<Text variant="label" as="h2">
							{title}
						</Text>
					</Inline>
					<Text variant="body-sm" tone="soft" as="p">
						{text}
					</Text>
					{children}
				</Stack>
				{/* A new tab, so the music keeps playing in this one. */}
				<Button variant="outlined" fullWidth href={href} target="_blank">
					{action}
				</Button>
			</Stack>
		</Surface>
	);
}
