import Head from 'next/head'
import Link from 'next/link'
import site from '../styles/site.module.css'

export default function NotFound() {
  return <div className={site.page}>
    <Head><title>Page not found — Actuated</title></Head>
    <header className={site.pageIntro}><h1>Page not found</h1><p className={site.pageDescription}>Check the address, or return to the homepage.</p></header>
    <Link href="/" className={site.button}>Back to Actuated</Link>
  </div>
}
