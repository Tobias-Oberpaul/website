import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
		team: z.string().optional(),
		tags: z.array(z.string()).default([]),
		/** shown on the home page */
		featured: z.boolean().default(false),
		/** sort order, ascending */
		order: z.number(),
		/** path in public/, without the base path. Without src a placeholder is shown */
		cover: z.object({ src: z.string().optional(), alt: z.string() }),
		links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
		/** hidden in production builds */
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
