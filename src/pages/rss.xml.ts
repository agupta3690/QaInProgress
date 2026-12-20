import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import {articles, articleUrl,description,siteName} from '../lib/site';
export async function GET(context: APIContext){return rss({title:siteName,description,site:context.site!,items:(await articles()).map(a=>({title:a.data.title,description:a.data.description,pubDate:a.data.date,link:articleUrl(a)}))});}
