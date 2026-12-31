import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
export function PageIntro({ label, title, text, join = false }: { label: string; title: string; text: string; join?: boolean }) { return <section className="page-intro"><p className="eyebrow">TFRA / {label}</p><h1>{title}</h1><div className="intro-bottom"><p>{text}</p>{join && <Link to="/join" className="button">Join TFRA <ArrowUpRight size={18}/></Link>}<span className="intro-cross" aria-hidden="true">+</span></div></section>; }
