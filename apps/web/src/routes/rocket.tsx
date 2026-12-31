import type { Route } from './+types/rocket';
import { loadContent } from '@/lib/tfra-content.server';
import { seo } from '@/lib/seo';
import { RocketReport } from '@/components/rockets/rocket-report';
export async function loader({ request, params }: Route.LoaderArgs) { const content = await loadContent(request); const rocket = content.rockets.find(r => r.slug === params.slug); if (!rocket) throw new Response('Rocket not found', { status: 404 }); return { content, rocket }; }
export function meta({ matches, location, loaderData }: Route.MetaArgs) { return seo({ matches, location }, { title: `${loaderData?.rocket.name || 'Rocket'} — TFRA project report`, description: loaderData?.rocket.summary || 'TFRA’s student-built rocket project archive.', image: loaderData?.rocket.image }); }
export default function RocketPage({ loaderData }: Route.ComponentProps) { return <main><RocketReport {...loaderData}/></main>; }
