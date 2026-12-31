import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Photo } from '@/components/photo';
import type { Rocket } from '@/lib/tfra-content';
export function CompletedFlight({ rocket }: { rocket?: Rocket }) { if (!rocket) return null; return <section className="completed"><Photo src={rocket.image} alt={rocket.name + " on the launch rail"} note=""/><div className="completed-copy"><p className="eyebrow">02 / LATEST COMPLETED FLIGHT</p><span className="status">{rocket.status} / LAUNCH CANADA</span><h2>{rocket.name.toUpperCase()}<span className="orange">.</span></h2><p>{rocket.summary}</p><p className="small-muted">{rocket.figures}</p><Link to={'/rockets/'+rocket.slug} className="button">Read the flight report <ArrowUpRight size={18}/></Link></div></section>; }
