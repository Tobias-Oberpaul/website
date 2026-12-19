/**
 * Demos that a project can show as its preview: frontmatter `demo: <key>`.
 * Every demo is a real piece of UI with sample data, rendered in the tile (size sm) and in the
 * project overlay (size md).
 */
import DesignSystem from './DesignSystem.astro';
import Journey from './Journey.astro';
import Modes from './Modes.astro';
import PassengerInformation from './PassengerInformation.astro';

export const demos = {
	'design-system': DesignSystem,
	'passenger-information': PassengerInformation,
	journey: Journey,
	modes: Modes,
};

export type DemoKey = keyof typeof demos;
