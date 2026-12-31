import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Photo } from '@/components/photo';

export function TeamPreview() { return <section className="section team-preview"><Photo src="https://horizons-cdn.hostinger.com/12a965a3-1177-4e6b-a782-86c39023912c/55ecac53-c03b-4944-a7c6-113091c4c1b0-B9ZZV.jpg" alt="TFRA team holding their rocket at Launch Canada" note="" sizes="(min-width: 800px) 50vw, 100vw"/><div><p className="eyebrow">04 / THE PEOPLE BEHIND THE FLIGHT</p><h2>NOT JUST ROCKETS.<br/>ROCKET BUILDERS.</h2><p>We’re the Turner Fenton Rocketry Association at Turner Fenton Secondary School in Brampton, Ontario. Hardware, Software and Administration work together to take an idea from a sketch to the launch range.</p><div className="department-strip"><span>HARDWARE</span><span>SOFTWARE</span><span>ADMIN</span></div><div className="actions"><Link className="text-link" to="/team">Meet the team <ArrowUpRight size={18}/></Link></div></div></section>; }
