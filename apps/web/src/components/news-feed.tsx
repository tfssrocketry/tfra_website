import { Link } from 'react-router';
import { ArrowDown, ArrowUpRight, CircuitBoard, Radio, ScanLine, Activity } from 'lucide-react';
import { Photo } from '@/components/photo';
import { postDate, type Content, type Post } from '@/lib/tfra-content';

const icons: Record<string, typeof Radio> = {
  'Payload Development': ScanLine,
  Software: CircuitBoard,
  Research: Activity,
};

function StoryCard({ post }: { post: Post }) {
  const Icon = icons[post.category] ?? Radio;
  return (
    <article className="dispatch">
      <Link to={'/news/' + post.slug}>
        <div className="dispatch-head">
          <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
          <span className="eyebrow">{post.category}</span>
          <ArrowUpRight className="dispatch-arrow" size={21} aria-hidden="true" />
        </div>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <span className="eyebrow dispatch-date">{postDate(post)}</span>
      </Link>
    </article>
  );
}

export function NewsFeed({ content, home = false }: { content: Content; home?: boolean }) {
  const [feature, ...stories] = content.posts.filter(post => !post.archived);
  const rocket = content.rockets.find(r => r.id === feature?.rocket);
  const photo = feature?.image || rocket?.image;
  const events = content.events;
  return <>
    <section className="section news-feed" id="team-updates">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{home ? '05 / FIELD NOTES' : '01 / TEAM UPDATES'}</p>
          <h2>{home ? 'THE LATEST FROM TFRA.' : 'FROM THE WORKSHOP.'}</h2>
        </div>
        {home ? <Link className="text-link" to="/news">All news &amp; events <ArrowUpRight size={18}/></Link>
          : events.length > 0 && <a className="text-link" href="#upcoming-events">Upcoming events ({events.length}) <ArrowDown size={18}/></a>}
      </div>
      {feature && (
        <article className={'news-feature' + (photo ? '' : ' no-photo')}>
          {photo && <Photo src={photo} alt={feature.image ? feature.title : rocket?.name + ' project in the TFRA workshop'} note="" sizes="(max-width: 800px) 100vw, 45vw" eager={!home}/>}
          <div className="feature-story">
            <p className="eyebrow">{postDate(feature)} · {feature.category}</p>
            <h3>{feature.title}</h3>
            <p>{feature.summary}</p>
            <Link className="button" to={'/news/' + feature.slug}>Read the full story <ArrowUpRight size={18}/></Link>
          </div>
        </article>
      )}
      {stories.length > 0 && <div className="post-grid dispatches">
        {stories.map(post => <StoryCard key={post.id} post={post}/>)}
      </div>}
      {home && events.length > 0 && <Link className="text-link event-preview" to="/news#upcoming-events">Explore {events.length} upcoming events <ArrowUpRight size={18}/></Link>}
    </section>
    {!home && events.length > 0 && (
      <section className="section event-schedule" id="upcoming-events">
        <div className="section-heading">
          <div><p className="eyebrow">02 / CALENDAR</p><h2>UPCOMING EVENTS.</h2></div>
          <a className="text-link" href="#team-updates">Back to updates ↑</a>
        </div>
        <ol>
          {events.map((event,i) => (
            <li key={event.title}>
              <span className="row-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
              <div><p className="eyebrow">{event.when}</p><h3>{event.title}</h3></div>
              <p>{event.description}</p>
            </li>
          ))}
        </ol>
      </section>
    )}
  </>;
}
