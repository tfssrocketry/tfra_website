import type { Config } from '@react-router/dev/config';
import club from './src/data/club.json';

const hosting = process.env.TFRA_STATIC === '1';

export default {
 appDirectory: 'src',
 buildDirectory: hosting ? '../../dist/hostinger' : '../../dist/apps/web',
 ssr: true,
 routeDiscovery: hosting ? { mode: 'initial' } : undefined,
 prerender: hosting ? [
   '/', '/rockets', '/team', '/news', '/outreach', '/sponsors', '/join', '/contact',
   ...club.rockets.map(r => '/rockets/' + r.slug),
   ...club.seasons.filter(s => !s.current).map(s => '/team/' + s.title.replace('–', '-')),
   ...club.posts.filter(p => p.published).map(p => '/news/' + p.slug),
   '/robots.txt', '/sitemap.xml',
 ] : undefined,
} satisfies Config;
