import Head from 'next/head'
import site from '../../styles/site.module.css'
import styles from '../../styles/product.module.css'

export default function Terms() {
  return <div className={site.page}>
    <Head><title>Terms &amp; Privacy — Actuated</title><meta name="description" content="The privacy policy, data security information, and end user licence agreement for Actuated." key="description" /><meta property="og:title" content="Terms &amp; Privacy — Actuated" key="og_title" /><meta property="twitter:title" content="Terms &amp; Privacy — Actuated" key="tw_title" /><meta property="og:description" content="The privacy policy, data security information, and end user licence agreement for Actuated." key="og_description" /><meta property="twitter:description" content="The privacy policy, data security information, and end user licence agreement for Actuated." key="tw_description" /></Head>
    <header className={site.pageIntro}><h1>Terms and privacy</h1><p className={site.pageDescription}>The policies and licence agreement for using Actuated.</p></header>
    <div className={styles.documentLinks}><a href="https://docs.actuated.com/faq/#privacy-policy-data-security"><h2>Privacy &amp; Data Security Policy</h2><span>Read policy</span></a><a href="https://github.com/self-actuated/actuated/blob/master/EULA.md"><h2>End User Licence Agreement</h2><span>Read agreement</span></a><a href="https://forms.gle/8XmpTTWXbZwWkfqT6"><h2>Questions about the terms?</h2><span>Contact us</span></a></div>
  </div>
}
