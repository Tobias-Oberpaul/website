import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { demos } from './demos';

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
		role: z.string(),
		period: z.string(),
		/** sort order, ascending */
		order: z.number(),
		/** working UI preview from src/demos/index.ts, shown on the tile and in the overlay */
		demo: z.enum(Object.keys(demos) as [keyof typeof demos, ...(keyof typeof demos)[]]),
		/** hidden in production builds */
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
