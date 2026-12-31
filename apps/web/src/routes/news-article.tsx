import type { Route } from './+types/news-article';
import { loadContent } from '@/lib/tfra-content.server';
import { seo } from '@/lib/seo';
import { imagery } from '@/lib/tfra-content';
import { NewsArticle } from '@/components/news/article';
export async function loader({ request, params }: Route.LoaderArgs) { const content = await loadContent(request); const post = content.posts.find(p => p.slug === params.slug); if (!post) throw new Response('Article not found', { status: 404 }); return { content, post }; }
export function meta({ matches, location, loaderData }: Route.MetaArgs) { const p = loaderData?.post; return seo({ matches, location }, { title: p ? `${p.title} — TFRA` : 'Article not found — TFRA', description: p?.summary || 'The requested article could not be found.', image: p?.image || imagery.launch, type: 'article', jsonLd: p ? { '@context':'https://schema.org', '@type':'Article', headline:p.title, datePublished:p.date.length >= 10 ? p.date : undefined, author: { '@type':'Organization', name:'TFRA' } } : undefined }); }
export default function ArticlePage({ loaderData }: Route.ComponentProps) { return <main><NewsArticle {...loaderData}/></main>; }
