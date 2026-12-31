import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Photo } from '@/components/photo';
import { postDate, type Content, type Post } from '@/lib/tfra-content';
export function NewsArticle({ post, content }: { post: Post; content: Content }) { const rocket = content.rockets.find(r => r.id === post.rocket); const stories = content.posts.filter(item => !item.archived);
 const index = stories.findIndex(item => item.id === post.id);
 const next = index >= 0 ? stories[index + 1] : undefined;
 return <article className="section article"><Link to="/news" className="eyebrow">← ALL NEWS & EVENTS</Link><p className="eyebrow">{postDate(post)} · {post.category}</p><h1>{post.title}</h1><p className="lead-body">{post.summary}</p>{post.image && <Photo src={post.image} alt={post.title} note="" eager/>}{post.body.split('\n\n').map(p => <p key={p}>{p}</p>)}{rocket && <Link className="button" to={`/rockets/${rocket.slug}`}>{rocket.slug === 'goldeneye' ? 'Read Goldeneye’s flight report' : `Explore ${rocket.name}`}<ArrowUpRight size={18}/></Link>}{post.category.toLowerCase() === 'outreach' && <Link className="text-link" to="/outreach">Explore TFRA outreach <ArrowUpRight size={18}/></Link>}
 {index >= 0 && <nav className="story-next" aria-label="Continue reading">
   <p className="eyebrow">{next ? 'NEXT STORY' : 'UPCOMING EVENTS'}</p>
   <Link to={next ? '/news/' + next.slug : '/news#upcoming-events'}>
     {next?.title ?? 'Explore the team calendar'} <ArrowUpRight size={24}/>
   </Link>
 </nav>}
 </article>; }
