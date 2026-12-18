export type ShipConfig = { official: string; releaseName: string };

export type ShipContext = {
	config: ShipConfig;
	version: string;
	branch: string;
	commit: string;
	repo: string; // owner/name on GitHub
};

export type CheckResult = { label: string; ok: boolean; hint: string };
