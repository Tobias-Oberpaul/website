/**
 * Keys of the demos in ./index.ts. Kept in a plain module because the content config must not
 * import Astro components: in dev the content config then fails to load and the collection is
 * empty.
 */
export const demoKeys = [
	'design-system',
	'travel-assistant',
	'ai-companion',
	'passenger-information',
	'journey',
	'modes',
] as const;

export type DemoKey = (typeof demoKeys)[number];
