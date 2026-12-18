import type { ReactNode } from 'react';

// Grove
import { Text } from '@valentinvatto/grove/text';
import { Stack } from '@valentinvatto/grove/stack';
import { Section } from '@valentinvatto/grove/section';
import { Container } from '@valentinvatto/grove/container';

// Dependencies
import { site } from '@radio/seo/site';

export function AboutView() {
	return (
		<Section spacing="md">
			<Container size="text">
				<Stack gap="2xl">
					<Stack gap="md">
						<Text variant="h1">Just here for the radio</Text>
						<Text variant="body-lg">
							You steal a car, your song comes on, and the mission can wait. {site.name} is for that song:
							the radio stations we love from games, without starting the game.
						</Text>
					</Stack>
					<Answer question="Is it really live?">
						Sort of. We like to simulate the feeling of a radio: a station keeps going while you're away,
						you join it where it is right now, and everyone else hears the same.
					</Answer>
					<Answer question="Am I stuck with a song I don't like?">
						No. Drag the line, or go back to the start, however you want. That turns live off, and it stays
						off until you press Back to live. Without live, the next station starts when one ends, unless
						you turn on loop.
					</Answer>
					<Answer question="Where does the music come from?">
						From archive.org, where other fans saved it. We don't host the files. They're big and the
						archive is busy, so a station can take a moment to start.
					</Answer>
					<Answer question="Where are my favorites kept?">
						In this browser, and nowhere else. There's no account, so another phone or computer starts
						empty.
					</Answer>
				</Stack>
			</Container>
		</Section>
	);
}

// Internals
function Answer({ question, children }: { question: string; children: ReactNode }) {
	return (
		<Stack gap="xs">
			<Text variant="h3" as="h2">
				{question}
			</Text>
			<Text>{children}</Text>
		</Stack>
	);
}
