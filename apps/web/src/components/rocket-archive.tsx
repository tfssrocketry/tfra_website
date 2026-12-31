import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Photo } from '@/components/photo';
import type { Content } from '@/lib/tfra-content';

export function RocketArchive({ content, full = false }: { content: Content; full?: boolean }) { return <section className={`section archive ${full ? 'archive-full' : ''}`}><div className="section-heading"><div><p className="eyebrow">{full ? 'PROJECT INDEX' : '03 / OUR FLIGHT HERITAGE'}</p><h2>{full ? 'THE ROCKETS.' : 'EVERY BUILD. A STEP FORWARD.'}</h2></div>{!full && <Link to="/rockets" className="text-link">Explore the archive <ArrowUpRight size={18}/></Link>}</div><div className="rocket-list">{content.rockets.map((r,i) => <Link className="rocket-row" key={r.id} to={`/rockets/${r.slug}`}><span className="row-number">0{i+1}</span><Photo src={r.image} alt={r.name + " project photograph"} note="" sizes="220px"/><div className="rocket-row-title"><p className="eyebrow">{content.seasons.find(s => s.id === r.season)?.title || 'HISTORICAL'}</p><h3>{r.name.toUpperCase()}</h3>{full && <p>{r.summary}</p>}</div><span className={`tag ${i === 0 ? 'orange-tag' : ''}`}>{r.status}</span><ArrowUpRight className="row-arrow" size={25}/></Link>)}</div><p className="caption">Explore each project through TFRA’s photographs and flight reports.</p>
 {full && content.pastRockets.length > 0 && (
   <section id="past-rockets" className="past-rockets" aria-labelledby="past-rockets-title">
     <div className="section-heading">
       <div>
         <p className="eyebrow">FLIGHT ARCHIVE</p>
         <h2 id="past-rockets-title">PAST ROCKETS.</h2>
       </div>
     </div>
     <ul className="rocket-list">
       {content.pastRockets.map((name, index) => (
         <li className="rocket-row" key={name}>
           <span className="row-number">{String(content.rockets.length + index + 1).padStart(2, '0')}</span>
           <Photo src={'/' + name.toLowerCase() + '.webp'} alt={name + ' on the launch pad'} note="" sizes="210px"/>
           <h3>{name.toUpperCase()}</h3>
         </li>
       ))}
     </ul>
   </section>
 )}
 </section>; }
