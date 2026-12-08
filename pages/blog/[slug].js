import { getPostBySlug, getPostData, getPosts } from '../../lib/posts';
import Head from 'next/head';
import Date from '../../components/date';
import Link from 'next/link';
import site from '../../styles/site.module.css';
import styles from '../../styles/blog.module.css';

const siteURL = process.env.PUBLIC_URL

export default function Post({ post }) {
  let imageURL = post.image ? new URL(post.image, siteURL).toString(): ""

  return (
    <>
      <Head>
        <title>{post.title}</title>
        <meta name="description" content={post.description} key="description" />

        <meta property="twitter:title" content={post.title} key="tw_title" />
        <meta
          property="twitter:description"
          content={post.description}
          key="tw_description"
        />

        <meta property="og:title" content={post.title} key="og_title" />
        <meta
          property="og:description"
          content={post.description}
          key="og_description"
        />

        {post.image &&
          <>
            <meta name="twitter:image:src" content={imageURL} key="tw_image" /> 
            <meta property="og:image" content={imageURL} key="og_image"/>
          </>
        }

        {post.canonical &&
          <link rel="canonical" href={post.canonical} />
        }
      </Head>
      <article className={styles.articlePage}>
        <header className={styles.articleHeader}>
          <Link href="/blog" className={styles.backLink}>Back to the blog</Link>
          <h1 id="post_title">{post.title}</h1>
          <div className={styles.byline}>
            {post.author_img && <img src={`/images/${post.author_img}.jpg`} alt="" />}
            <div>{post.author && <p id="post_author">{post.author}</p>}<Date id="post_date" dateString={post.date} /></div>
          </div>
        </header>
        <p id="post_description" className={styles.articleLead}>{post.description}</p>
        <div id="post_content" className={`prose ${styles.articleBody}`} dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        <div className={styles.articleEnd}><Link href="/blog" className={site.textLink}>More posts</Link></div>
      </article>
    </>
  );
}

export async function getStaticPaths() {
  const paths = getPosts().map(post => {
    return {
      params: { slug: post.slug }
    }
  })

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug)
  const postData = await getPostData(post);
  return {
    props: {
      post: { ...post, ...postData }
    },
  };
}
