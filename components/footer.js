import Link from 'next/link'
import styles from '../styles/site.module.css'

export default function Footer() {
  return <footer className={styles.footer}>
    <div className={styles.footerTop}><Link href="/" className={styles.wordmark}>Actuated</Link><p>Managed CI runners on your infrastructure.</p><a href="https://forms.gle/8XmpTTWXbZwWkfqT6">Talk to us</a></div>
    <div className={styles.footerBottom}><span>© {new Date().getFullYear()} OpenFaaS Ltd</span><nav aria-label="Footer navigation"><a href="https://docs.actuated.com/">Docs</a><Link href="/blog">Blog</Link><Link href="/gitlab">GitLab</Link><Link href="/terms">Terms &amp; privacy</Link></nav></div>
  </footer>
}
