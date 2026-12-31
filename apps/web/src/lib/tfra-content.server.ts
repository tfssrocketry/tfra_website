import club from '@/data/club.json';
import type { Content } from './tfra-content';

export async function loadContent(_request: Request): Promise<Content> {
 const today = new Date().toISOString().slice(0,10);
 const posts = club.posts.filter(p => p.published).sort((a,b) => {
  const upcoming = (p: typeof a) => Boolean(p.event_date && p.event_date.slice(0,10) >= today);
  if (upcoming(a) !== upcoming(b)) return upcoming(a) ? -1 : 1;
  return upcoming(a) ? a.event_date.localeCompare(b.event_date) : b.date.localeCompare(a.date);
 });
 return { ...club, posts };
}
