export const seo = ({
	title,
	description,
	keywords,
	image,
	url = 'https://igorsilva.pro',
	type = 'website',
}: {
	title: string;
	description?: string;
	image?: string;
	keywords?: string;
	url?: string;
	type?: 'website' | 'article';
}) => {
	const URL = 'https://igorsilva.pro';

	const tags = [
		{ title },
		{ name: 'description', content: description },
		{ name: 'keywords', content: keywords },
		{ name: 'twitter:title', content: title },
		{ name: 'twitter:description', content: description },
		{ name: 'twitter:creator', content: '@igor9silva' },
		{ name: 'twitter:site', content: '@igor9silva' },
		{ property: 'og:type', content: type },
		{ property: 'og:title', content: title },
		{ property: 'og:description', content: description },
		{ property: 'og:site_name', content: 'isPro' },
		{ property: 'og:url', content: url },
		...(image
			? [
					{ name: 'twitter:image', content: URL + image },
					{ name: 'twitter:card', content: 'summary_large_image' },
					{ property: 'og:image', content: URL + image },
				]
			: []),
	];

	return tags;
};
