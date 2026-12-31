import { Compass, Cpu, CodeXml, Megaphone } from 'lucide-react';
import { departments, currentSeason, type Content } from '@/lib/tfra-content';
import { Photo } from '@/components/photo';
const leadIcons: Record<string, typeof Compass> = {
 Hardware: Cpu,
 Software: CodeXml,
 Administration: Megaphone,
};

export function TeamDirectory({ content, past = false, seasonSlug = '2025-26' }: { content: Content; past?: boolean; seasonSlug?: string }) { const season = past ? content.seasons.find(s => s.title.replace('–','-') === seasonSlug) : currentSeason(content); const roster = content.members.filter(m => m.season === season?.id); const members = roster.filter(m => !m.group);
 const students = roster.filter(m => m.group === 'competition');
 return <><section className="section"><div className="section-heading"><div><p className="eyebrow">{past ? 'PAST SEASON' : `${season?.title || 'CURRENT SEASON'} / LEADERSHIP`}</p><h2>{past ? `THE ${season?.title || seasonSlug} TEAM.` : 'ONE TEAM. MANY DISCIPLINES.'}</h2></div></div>{!past && <Photo src="https://horizons-cdn.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/sam07818-Q1e8e.JPG" alt="TFRA team" note=""/>}
 {members.length > 0 && (
   <div className="member-list">
     {members.map((member, index) => {
       const Icon = member.role === 'President' ? Compass : leadIcons[member.department] ?? Compass;
       return (
         <article className="lead-card" key={member.id}>
           <div className="lead-card-header">
             <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
             <p className="eyebrow">{member.role}</p>
             <span className="row-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
           </div>
           {member.image && <img src={member.image} alt="" width={200} height={240} loading="lazy" />}
           <h3>{member.name}</h3>
         </article>
       );
     })}
   </div>
 )}
 {season?.supervisor && <p className="team-supervisor"><span className="eyebrow">Teacher supervisor</span> {season.supervisor}</p>}
 {students.length > 0 && <details><summary>Competition members</summary>{students.map(m => <p key={m.id}>{m.name} · {m.department}</p>)}</details>}
 </section>{!past && <section className="section department-section"><p className="eyebrow">HOW WE WORK</p>{departments.map(d => <article key={d.name}><span className="orange">{d.number}</span><h2>{d.name.toUpperCase()}</h2><div><h3>{d.title}</h3><p>{d.text}</p><p className="small-muted">{d.example}</p>{roster.filter(m => m.group === 'executive' && m.department === d.name).map(m => <p key={m.id}>{m.role} · {m.name}</p>)}</div></article>)}</section>}</>; }
