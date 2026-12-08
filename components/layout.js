import Head from 'next/head'
import styles from '../styles/site.module.css'
import Navbar from './navbar'
import Footer from './footer'

const cardImageURL = new URL("/images/pilot.png", process.env.PUBLIC_URL).toString()

export default function Layout({ children }) {
  return (
    <div className={styles.site}>
      <a href="#content" className={styles.skipLink}>Skip to content</a>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" key="theme-color" />
        {process.env.ACTUATED_PREVIEW === '1' && <meta name="robots" content="noindex, nofollow" />}

        <meta
          name="description"
          content="Managed GitHub Actions and GitLab CI runners on your own infrastructure."
          key="description"
        />
        <meta name="author" content="OpenFaaS Ltd" />

        <meta property="twitter:title" content="Actuated — Managed CI runners on your infrastructure" key="tw_title"/>
        <meta property="twitter:description" content="Managed GitHub Actions and GitLab CI runners on your own infrastructure." key="tw_description"/>
        
        <meta property="og:title" content="Actuated — Managed CI runners on your infrastructure" key="og_title"/>
        <meta property="og:description" content="Managed GitHub Actions and GitLab CI runners on your own infrastructure." key="og_description"/>
        <meta property="og:image" content={cardImageURL} key="og_image"/>
        <meta name="twitter:image:src" content={cardImageURL} key="tw_image" />

        <meta name="twitter:card" content="summary_large_image" key="tw_card"/>

        <title>Actuated — Managed CI runners on your infrastructure</title>
      </Head>

      <Navbar />
      <main id="content">{children}</main>
      <Footer />
    </div>
  )
}