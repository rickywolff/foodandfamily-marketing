import { articlePath, articles } from '../../lib/blog'
import { SITE } from '../../lib/site'

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Food &amp; Family</title><link>${SITE}/blog</link><description>Planning, cooking and eating together.</description><language>en</language>${articles.map((article) => `<item><title>${escape(article.data.title)}</title><link>${SITE + articlePath(article)}</link><guid>${SITE + articlePath(article)}</guid><pubDate>${article.data.date.toUTCString()}</pubDate><description>${escape(article.data.description)}</description></item>`).join('')}</channel></rss>`)
