import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from '../styles/site.module.css'

const links = [
  { name: 'GitHub', href: '/' },
  { name: 'GitLab', href: '/gitlab' },
  { name: 'Agent tools', href: '/#agent-tools' },
  { name: 'Blog', href: '/blog' },
  { name: 'Pricing', href: '/pricing' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useRouter()
  return <header className={styles.header}>
    <Link href="/" className={styles.wordmark} aria-label="Actuated home" onClick={() => setOpen(false)}><img src="/images/actuated.png" width="28" height="28" alt="" />Actuated</Link>
    <button className={styles.menuToggle} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    <nav id="site-navigation" className={`${styles.navigation} ${open ? styles.navigationOpen : ''}`} aria-label="Main navigation">
      {links.map(({ name, href }) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={(href === '/' ? pathname === '/' : !href.includes('#') && pathname.startsWith(href)) ? 'page' : undefined}>{name}</Link>)}
      <a href="https://docs.actuated.com/">Docs</a><a href="https://dashboard.actuated.com" className={styles.signIn}>Sign in</a>
    </nav>
  </header>
}
