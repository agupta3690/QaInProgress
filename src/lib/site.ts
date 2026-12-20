import { getCollection, type CollectionEntry } from 'astro:content';
export const siteName = 'QA in Progress';
export const description = 'AI-first software quality engineering: agentic testing, LLM evaluation, intelligent automation, test infrastructure and engineering leadership.';
export const categories = [
  { name: 'Intelligence', slug: 'intelligence', symbol: '✧', description: 'AI agents, LLM evaluation, RAG quality and agentic testing.' },
  { name: 'Automate', slug: 'automate', symbol: '〈/〉', description: 'AI-assisted automation, Playwright and resilient frameworks.' },
  { name: 'Engineer', slug: 'engineer', symbol: '▥', description: 'Test infrastructure, CI/CD, performance and AI system reliability.' },
  { name: 'Lead', slug: 'lead', symbol: '↗', description: 'Quality strategy, AI adoption and engineering leadership.' },
  { name: 'Labs', slug: 'labs', symbol: '⌘', description: 'Practical experiments, tools and open-source ideas.' },
] as const;
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
export const articleUrl = (article: CollectionEntry<'articles'>) => url('articles/' + article.id + '/');
export const articles = async () => (await getCollection('articles', ({data}) => !data.draft)).sort((a,b) => b.data.date.getTime()-a.data.date.getTime());
export const dateLabel = (date: Date) => new Intl.DateTimeFormat('en-GB', {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(date);
export const readingTime = (body?: string) => Math.max(1,Math.ceil((body || '').trim().split(/\s+/).length / 200));
