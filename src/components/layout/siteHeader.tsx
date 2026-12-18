import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Link, useLocation } from '@tanstack/react-router';

// Grove
import { Show } from '@valentinvatto/grove/show';
import { Text } from '@valentinvatto/grove/text';
import { Sheet } from '@valentinvatto/grove/sheet';
import { Stack } from '@valentinvatto/grove/stack';
import { Inline } from '@valentinvatto/grove/inline';
import { Container } from '@valentinvatto/grove/container';
import { IconButton } from '@valentinvatto/grove/iconButton';
import { SidebarItem, SidebarSection } from '@valentinvatto/grove/sidebar';
import { NavBar, NavBarItem, NavBarItems } from '@valentinvatto/grove/navBar';

// Dependencies
import { site } from '@radio/seo/site';
import monogram from '/assets/monogram.svg';

// Constants
const LINKS = [
	{ label: 'Listen', href: '/' },
	{ label: 'Downloads', href: '/downloads' },
	{ label: 'About', href: '/about' },
];

export function SiteHeader() {
	// State
	const { pathname } = useLocation();
	const [isMenuOpen, setMenuOpen] = useState(false);

	return (
		<NavBar>
			<Container>
				<Inline justify="between" wrap={false}>
					<Link to="/" className="brand">
						<img src={monogram} alt="" width={36} height={36} />
						<Text variant="h3" as="span">
							{site.name}
						</Text>
					</Link>
					<Show from="md">
						<NavBarItems aria-label="Main">
							{LINKS.map((link) => (
								<NavBarItem key={link.href} {...link} isCurrent={link.href === pathname} />
							))}
						</NavBarItems>
					</Show>
					<Show below="md">
						<IconButton
							icon={Menu}
							aria-label="Menu"
							variant="outlined"
							onPress={() => setMenuOpen(true)}
						/>
					</Show>
				</Inline>
			</Container>
			<Sheet isOpen={isMenuOpen} onOpenChange={setMenuOpen} title="Menu" placement="end">
				<Stack as="nav" aria-label="Main">
					<SidebarSection>
						{LINKS.map((link) => (
							<SidebarItem
								key={link.href}
								{...link}
								isCurrent={link.href === pathname}
								onPress={() => setMenuOpen(false)}
							/>
						))}
					</SidebarSection>
				</Stack>
			</Sheet>
		</NavBar>
	);
}
