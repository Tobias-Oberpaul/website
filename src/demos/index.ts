/**
 * Demos that a project can show as its preview: frontmatter `demo: <key>`.
 * Every demo is a real piece of UI with sample data, rendered in the tile (size sm) and in the
 * project overlay (size md).
 */
import AiCompanion from './AiCompanion.astro';
import DesignSystem from './DesignSystem.astro';
import DesignSystemSite from './DesignSystemSite.astro';
import Journey from './Journey.astro';
import Modes from './Modes.astro';
import PassengerInformation from './PassengerInformation.astro';
import TravelAssistant from './TravelAssistant.astro';
import type { DemoKey } from './keys';

export type { DemoKey };

export const demos: Record<DemoKey, typeof DesignSystem> = {
	'design-system': DesignSystem,
	'design-system-site': DesignSystemSite,
	'travel-assistant': TravelAssistant,
	'ai-companion': AiCompanion,
	'passenger-information': PassengerInformation,
	journey: Journey,
	modes: Modes,
};
