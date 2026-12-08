import Head from 'next/head'
import Link from 'next/link'
import Date from '../../components/date'
import { getSortedPostsMetadata, generateRssFeed } from '../../lib/posts'
import site from '../../styles/site.module.css'
import styles from '../../styles/blog.module.css'

export default function Blog({ posts }) {
  return <div className={site.page}>
    <Head><title>Actuated Blog</title><meta name="description" content="Product updates and guides for running CI with Actuated." key="description" /><meta property="og:title" content="Actuated Blog" key="og_title" /><meta property="twitter:title" content="Actuated Blog" key="tw_title" /><meta property="og:description" content="Product updates and guides for running CI with Actuated." key="og_description" /><meta property="twitter:description" content="Product updates and guides for running CI with Actuated." key="tw_description" /></Head>
    <header className={styles.indexHeader}><div><h1>Blog</h1><a href="/rss.xml" className={site.textLink}>RSS</a></div><p>Product updates and guides for running CI with Actuated.</p></header>
    <ol className={styles.archive}>{posts.map(({ slug, date, title, description }) => <li key={slug}><Date dateString={date} /><div><Link href={`/blog/${slug}`} className={styles.storyTitle}><h2>{title}</h2></Link><p>{description}</p></div></li>)}</ol>
  </div>
}

export async function getStaticProps() {
  await generateRssFeed()
  return { props: { posts: getSortedPostsMetadata() } }
}
