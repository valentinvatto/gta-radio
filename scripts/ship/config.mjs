/** @typedef {import('./types').ShipConfig} ShipConfig */

// What to change when this command is copied to another repository.
/** @type {ShipConfig} */
export default {
	official: 'main', // The only branch that releases.
	releaseName: 'Grand Theft Radio', // The release is titled "<name> <version>".
};
