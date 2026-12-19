/**
 * Keys of the demos in ./index.ts. Kept in a plain module because the content config must not
 * import Astro components: in dev the content config then fails to load and the collection is
 * empty.
 */
export const demoKeys = [
	'design-system',
	'design-system-site',
	'travel-assistant',
	'ai-companion',
	'ai-companion-3d',
	'passenger-information',
	'journey',
	'modes',
] as const;

export type DemoKey = (typeof demoKeys)[number];

/** demos that bring their own frame (a device): shown without the cropped window panel */
export const bareDemos: readonly DemoKey[] = ['design-system-site', 'ai-companion-3d'];
