import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Mic, Users } from 'lucide-react';
import { Link } from 'react-router';
import { InquiryForm } from '@/components/inquiry-form';
import contacts from '@/data/contacts.json';

const stories = [
  ['Student clubs', 'Moonshot 2025', 'We told more than 300 students how we started a rocketry team at Turner Fenton. After the keynote, we helped students at other schools start clubs of their own.'],
  ['Career fair', 'Peel Youth in Action Day', 'At a career fair attended by 3,000 students, we gave a keynote and ran a booth where students could ask how to start an aerospace project at school.'],
  ['On the air', 'TFRA on CBC Radio', 'In a 15-minute national radio interview, a TFRA student spoke about Artemis II, our club and the future of aerospace in Canada.'],
  ['NOCSA · 2026', 'Talking propulsion with NordSpace', 'A propulsion engineer shared their path into aerospace with 60 attendees. Students kept the conversation going for more than 30 minutes of questions.'],
  ['NOCSA · 2025', 'Satellite careers at MDA Space', 'Our first speaker event brought together 45 people from several high schools to hear how an engineer built a career in MDA Space’s satellite division.'],
];

const options = [
  { title: 'Start a rocketry club', icon: Users, interest: 'Mentorship',
    text: 'Ask us how we brought students together, divided the work and prepared for our first competition.', subject: 'Starting a school rocketry club' },
  { title: 'Plan a speaker session', icon: Mic, interest: 'General inquiry',
    text: 'Invite TFRA to a career fair or share your own path into aerospace with high school students through our speaker series.', subject: 'Speaker session' },
];

export function OutreachContent() {
  const [topic, setTopic] = useState<number | null>(null);
  const selected = options[topic ?? 0];
  return <>
    <section className="section community-log">
      <div className="section-heading">
        <div><p className="eyebrow">01 / In the community</p><h2>BEYOND THE LAUNCH PAD.</h2></div>
        <Link className="text-link" to="/news/aerospace-speakers">Our speaker series <ArrowUpRight size={18}/></Link>
      </div>
      <div className="post-grid">
        {stories.map(([category,title,body]) => <article className="post-card" key={title}>
          <p className="eyebrow">{category}</p><h3>{title}</h3><p>{body}</p>
        </article>)}
      </div>
    </section>
    <section id="get-involved" className="section outreach-options">
      <div className="section-heading"><div><p className="eyebrow">02 / Get involved</p><h2>WORK WITH TFRA.</h2></div></div>
      <div className="post-grid">
        {options.map(({title,icon: Icon,text},i) => (
          <button key={title} type="button" aria-pressed={(topic ?? 0) === i} aria-controls="outreach-topic" onClick={() => setTopic(i)}>
            <Icon size={26} aria-hidden="true"/><strong>{title}</strong><span>{text}</span>
          </button>
        ))}
      </div>
      <div id="outreach-topic" aria-live="polite">
        <a className="button" href={'mailto:'+contacts.email+'?subject='+encodeURIComponent('TFRA • '+selected.subject)}>Email us about {['your club','a speaker session'][topic ?? 0]} <ArrowUpRight size={18}/></a>
        <a className="text-link" href="#inquiry" onClick={() => setTopic(topic ?? 0)}>Use the inquiry form <ArrowDown size={16}/></a>
      </div>
    </section>
    <InquiryForm interest={topic === null ? 'General inquiry' : selected.interest}/>
  </>;
}
