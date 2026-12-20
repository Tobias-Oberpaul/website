import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { demoKeys } from './demos/keys';

/**
 * Projects, one file per language: src/content/projects/<lang>/<slug>.mdx
 * The slug (file name) is the same in both languages, so the language switch finds the
 * translation. The body is free MDX: every project tells its story in its own structure.
 */
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		/** professional: my job; collaborative: with another team; independent: my own exploration */
		type: z.enum(['professional', 'collaborative', 'independent']),
		organization: z.string().optional(),
		/** mark of the product or organization in public/logos/, drawn in the text color on the tile */
		logo: z.string().optional(),
		/** the live product, linked at the top of the overlay */
		website: z.string().url().optional(),
		role: z.string(),
		period: z.string(),
		/** the whole project in a few sentences, shown first in the overlay */
		tldr: z.string().optional(),
		/**
		 * At most three results in large type. A number only where it was measured or calculated,
		 * with the qualification as note; otherwise a short statement. Never invented values.
		 */
		highlights: z
			.array(z.object({
					value: z.string(),
					label: z.string(),
					note: z.string().optional(),
					/** a few words for the tile on the home page; without it the highlight is not on the tile */
					short: z.string().optional(),
				}))
			.max(3)
			.optional(),
		/** sort order, ascending */
		order: z.number(),
		/** working UI preview from src/demos/index.ts, shown on the tile and in the overlay */
		demo: z.enum(demoKeys),
		/** hidden in production builds */
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
