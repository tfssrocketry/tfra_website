import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
 route('rockets/:slug', 'routes/rocket.tsx'),
 route('team/:season', 'routes/team-season.tsx'),
 route('news/:slug', 'routes/news-article.tsx'),
 route(':page', 'routes/page.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('llms.txt', 'routes/generated-llms.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
