export type StepName = 'release' | 'site';

export interface ShipConfig {
	/** The only branch that releases. */
	official: string;
	/** The release is titled "<name> <version>". */
	releaseName: string;
	/** The workflow file that must have passed for the commit. */
	workflow: string;
	/** What `pnpm ship` runs, in order. */
	steps: StepName[];
	site: {
		/** Where the build ends up. */
		folder: string;
		/** What the host serves. Only the site step writes to it. */
		branch: string;
	};
}

export interface ShipContext {
	config: ShipConfig;
	version: string;
	commit: string;
	/** Empty when HEAD is detached, as it is on a tag. */
	branch: string;
}

export interface ShipStep {
	/** What it does, as `--dry` says it after "would". */
	plan: string;
	/** Returns what happened, and where to look. */
	run: (context: ShipContext) => string;
}

export interface CheckResult {
	label: string;
	ok: boolean;
	/** How to fix it when it fails. */
	hint: string;
}
