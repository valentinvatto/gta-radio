// What to change when this command is copied to another repo
/** @type {import('./types').ShipConfig} */
export default {
	official: 'main',
	releaseName: 'Grand Theft Radio',
	workflow: 'check.yml',
	steps: ['release', 'site'],
	site: { folder: 'dist', branch: 'dist' },
};
