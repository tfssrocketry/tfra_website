import type { Route } from './+types/team-season';
import { loadContent } from '@/lib/tfra-content.server';
import { seo } from '@/lib/seo';
import { imagery } from '@/lib/tfra-content';
import { PageIntro } from '@/components/page-intro';
import { TeamDirectory } from '@/components/team/team-directory';
export async function loader({ request, params }: Route.LoaderArgs) { const content = await loadContent(request); const season = content.seasons.find(s => s.title.replace('–','-') === params.season); if (!season) throw new Response('Season not found', { status: 404 }); return { content, season }; }
export function meta({ matches, location, loaderData }: Route.MetaArgs) { return seo({ matches, location }, { title: `${loaderData?.season.title || 'Past season'} team archive — TFRA`, description: 'Preserving TFRA’s previous seasons and the student teams behind them. Explore leadership and association history as original records are confirmed.', image: imagery.team }); }
export default function TeamSeason({ loaderData, params }: Route.ComponentProps) { return <main><PageIntro label={`TEAM ARCHIVE / ${loaderData.season.title}`} title="THE PREVIOUS CHAPTER." text={loaderData.season.description}/><TeamDirectory content={loaderData.content} seasonSlug={params.season} past/></main>; }
