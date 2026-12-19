/** Global settings. Texts live in src/i18n/ui.ts and src/data/profile.ts */
export const site = {
	name: 'Tobias Oberpaul',
	email: 'tobias@oberpaul.com',
	links: {
		linkedin: 'https://www.linkedin.com/in/tobiasoberpaul/',
		github: 'https://github.com/Tobias-Oberpaul',
	},
	/** File in public/, for example 'cv-tobias-oberpaul.pdf'. null hides the download */
	cv: null as string | null,
	/**
	 * true while the content is placeholder text: pages get noindex and robots.txt blocks crawlers.
	 * Set to false before the launch on oberpaul.com.
	 */
	draft: true,
};
