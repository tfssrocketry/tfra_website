import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { imagery, currentSeason } from '@/lib/tfra-content';
import { loadContent } from '@/lib/tfra-content.server';
import { Hero } from '@/components/home/hero';
import { CurrentSeason } from '@/components/home/current-season';
import { CompletedFlight } from '@/components/home/completed-flight';
import { RocketArchive } from '@/components/rocket-archive';
import { TeamPreview } from '@/components/home/team-preview';
import { NewsFeed } from '@/components/news-feed';
import { PartnerSection } from '@/components/partner-section';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'TFRA — Student-built rockets. Brampton, Ontario.', description: 'Follow TFRA’s student-built rockets, meet the current team, explore our flight archive and help support the next generation of engineering.', image: imagery.launch, jsonLd: [{ '@context':'https://schema.org', '@type':'WebSite', name:'TFRA' }, { '@context':'https://schema.org', '@type':'Organization', name:'TFRA', description:'Student rocketry association in Brampton, Ontario.' }] }); }
export const links: Route.LinksFunction = () => [{ rel: 'preload', as: 'image', href: imagery.launch, imageSrcSet: `${imagery.launch}?width=375 375w, ${imagery.launch}?width=768 768w, ${imagery.launch}?width=1024 1024w, ${imagery.launch} 1344w`, imageSizes: '100vw', fetchPriority: 'high' }];
export const loader = ({ request }: Route.LoaderArgs) => loadContent(request);
export default function HomePage({ loaderData: content }: Route.ComponentProps) { const season = currentSeason(content); const current = content.rockets.find(r => r.season === season?.id && r.status === 'In development'); return <main><Hero season={season?.title} rocket={current?.name}/><CurrentSeason rocket={current} season={season?.title}/><CompletedFlight rocket={content.rockets.find(r => r.status.startsWith('Flown'))}/><RocketArchive content={content}/><TeamPreview/><NewsFeed content={content} home/><PartnerSection content={content}/></main>; }
