export const imagery = {
 launch: 'https://images.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/24e6957b-894d-4327-a5f7-ccb02510c592.png',
 build: 'https://images.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/5d7e66d1-c030-4538-a706-862d11d91d59.png',
 team: 'https://images.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/efe2d7cf-9bd6-4a01-898f-106ea3fd6b6d.png',
};
export type Season = { supervisor?: string; description: string; id: string; title: string; current: boolean; recruitment: string; commitments: string; application_url: string; package_url: string };
export type Rocket = { specs: string[]; gallery: string[]; id: string; name: string; slug: string; season: string; status: string; summary: string; body: string; image: string; image_note: string; order: number; figures: string; telemetry: { time: number; altitude: number; event?: string; source?: string }[] | null; video_url: string };
export type Member = { group?: string; id: string; name: string; role: string; department: string; season: string; bio: string; image: string };
export type Post = { archived?: boolean; id: string; title: string; slug: string; category: string; date: string; summary: string; body: string; image: string; rocket: string; season: string; event_date: string };
export type Sponsor = { id: string; name: string; logo: string; url: string; tier: string };
export type Content = { events: { title:string; when:string; description:string }[]; pastRockets: string[]; seasons: Season[]; rockets: Rocket[]; members: Member[]; posts: Post[]; sponsors: Sponsor[] };
export const departments = [
 { name: 'Hardware', number: '01', title: 'From airframe to flight.', text: 'Structures, propulsion integration, recovery, fabrication and testing. Hardware turns a design into a flight-ready vehicle.', example: 'Current focus: airframe and recovery systems.' },
 { name: 'Software', number: '02', title: 'Make every flight measurable.', text: 'Avionics, onboard logging, ground-station tools and flight analysis. Software connects engineering decisions to data.', example: 'Engineering reference: Goldeneye’s student-built data acquisition system.' },
 { name: 'Administration', number: '03', title: 'Build the mission around it.', text: 'Partnerships, communications, logistics and outreach. Administration makes the work possible and shares it with the community.', example: 'Current focus: partnerships and school outreach.' },
];
export function currentSeason(content: Content) { return content.seasons.find(s => s.current); }
export function photoSrcSet(url: string) { return url.includes('images.hostinger.com') ? `${url}?width=375 375w, ${url}?width=768 768w, ${url}?width=1024 1024w, ${url} 1344w` : undefined; }

export function postDate(post: Post) {
 if (post.date.length !== 7) return post.date.slice(0,10);
 return new Date(post.date + '-01T00:00:00Z').toLocaleDateString('en-CA', {
   month: 'long', year: 'numeric', timeZone: 'UTC'
 });
}
