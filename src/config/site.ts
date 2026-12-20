/** Global settings. Texts live in src/i18n/ui.ts and src/data/profile.ts */
export const site = {
	name: 'Tobias Oberpaul',
	email: 'tobias@oberpaul.com',
	/** the address of the site as people should type it, shown in the CV; Tobias forwards it to the site */
	domain: 'oberpaul.com',
	links: {
		linkedin: 'https://www.linkedin.com/in/tobiasoberpaul/',
		github: 'https://github.com/Tobias-Oberpaul',
	},
	/**
	 * true while the content is placeholder text: pages get noindex and robots.txt blocks crawlers.
	 * Set to false before the launch on oberpaul.com.
	 */
	draft: true,
};
