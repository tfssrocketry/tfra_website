import contacts from '@/data/contacts.json';
import type { Route } from './+types/page';
import { seo } from '@/lib/seo';
import { imagery } from '@/lib/tfra-content';
import { loadContent } from '@/lib/tfra-content.server';
import { PageIntro } from '@/components/page-intro';
import { RocketArchive } from '@/components/rocket-archive';
import { TeamDirectory } from '@/components/team/team-directory';
import { NewsFeed } from '@/components/news-feed';
import { JoinDetails } from '@/components/join/join-details';
import { OutreachContent } from '@/components/outreach/outreach-content';
import { SponsorContent } from '@/components/sponsors/sponsor-content';

const pages: Record<string, { title: string; heading: string; description: string }> = {
 rockets: { title: 'Rockets & flight archive — TFRA', heading: 'ENGINEERED HERE.\nLAUNCHED OUT THERE.', description: 'Follow the Skyfall build, read the Goldeneye and Spectre flight reports, and browse our past rockets.' },
 team: { title: 'The 2026–27 team — TFRA', heading: 'THE PEOPLE\nBEHIND THE FLIGHT.', description: 'Meet TFRA’s leadership and explore Hardware, Software and Administration: the departments behind student-built rockets in Brampton, Ontario.' },
 news: { title: 'News & Events — TFRA', heading: 'NEWS & EVENTS.', description: 'Follow Skyfall from the first sensor tests to Launch Canada 2027. See what we?re building, what we?re learning and what?s next.' },
 outreach: { title: 'Schools & community outreach — TFRA', heading: 'ENGINEERING IS\nBETTER SHARED.', description: 'Start a club at your school or meet engineers through our aerospace speaker series.' },
 sponsors: { title: 'Sponsor student rocketry — TFRA', heading: 'HELP BUILD\nWHAT’S NEXT.', description: 'Support TFRA through funding, materials, fabrication or mentorship. Discover the current mission and start a partnership with student engineers.' },
 join: { title: 'Join TFRA — Recruitment & roles', heading: 'YOUR IDEAS.\nOUR NEXT FLIGHT.', description: 'Explore roles in TFRA’s Hardware, Software and Administration departments. Find recruitment updates and ask about joining the 2026–27 team.' },
 contact: { title: 'Contact TFRA — Start a conversation', heading: 'MISSION CONTROL.\nLET’S CONNECT.', description: 'Contact TFRA in Brampton, Ontario about partnerships, materials, mentorship, speaker events or joining our student rocketry association.' },
};
export async function loader({ request, params }: Route.LoaderArgs) { const page = pages[params.page || '']; if (!page) throw new Response('Page not found', { status: 404 }); const content=await loadContent(request);
 const year=content.seasons.find(s=>s.current)?.title || '';
 return { content, page:{...page,title:page.title.replace('2026–27',year),description:page.description.replace('2026–27',year)}, key: params.page }; }
export function meta({ matches, location, loaderData }: Route.MetaArgs) { return seo({ matches, location }, { title: loaderData?.page.title || 'Page not found — TFRA', description: loaderData?.page.description || 'The requested TFRA page could not be found.', image: imagery.launch }); }
export default function Page({ loaderData: { content, page, key } }: Route.ComponentProps) { return <main><PageIntro title={page.heading} text={page.description} label={(key || '').toUpperCase()} join={key === 'team'}/>{key === 'rockets' && <RocketArchive content={content} full/>}{key === 'team' && <TeamDirectory content={content}/ >}{key === 'news' && <NewsFeed content={content}/ >}{key === 'outreach' && <OutreachContent/>}{key === 'sponsors' && <SponsorContent content={content}/ >}{key === 'join' && <JoinDetails content={content}/ >}{key === 'contact' && <section className="section"><a href={'mailto:'+contacts.email} className="button">Email TFRA →</a></section>}</main>; }
