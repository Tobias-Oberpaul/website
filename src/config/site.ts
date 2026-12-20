/** Global settings. Texts live in src/i18n/ui.ts and src/data/profile.ts */
export const site = {
	name: 'Tobias Oberpaul',
	email: 'tobias@oberpaul.com',
	/**
	 * the address of the site as shown in the CV. With www: https://oberpaul.com without www does not
	 * open (checked 20 Dec 2026), only http:// redirects
	 */
	domain: 'www.oberpaul.com',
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
