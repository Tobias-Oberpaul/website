import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/utils';

export type Project = CollectionEntry<'projects'>;
export type ProjectType = Project['data']['type'];
/** Foundation color of the type mark */
export const typeColor: Record<ProjectType, string> = {
	professional: 'blue',
	collaborative: 'violet',
	independent: 'green',
};

/** 'en/hack4rail' -> 'hack4rail' */
export const slugOf = (project: Project) => project.id.split('/').slice(1).join('/');

/** Projects of one language, sorted, without drafts in production */
export const getProjects = async (lang: Lang) =>
	(
		await getCollection(
			'projects',
			({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft)
		)
	).sort((a, b) => a.data.order - b.data.order);
