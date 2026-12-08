import Head from 'next/head'
import { CheckIcon } from '@heroicons/react/24/outline'
import PriceCalculator from '../../components/PriceCalculator'
import site from '../../styles/site.module.css'
import styles from '../../styles/pricing.module.css'

const features = [
  'Managed control plane and runner provisioning',
  'Linux x86_64 and Arm, and macOS on Apple Silicon',
  'A fresh VM for each job',
  'actuated-cli and open agent skills',
  'Usage reports across organisations, repositories, and users',
  'Prometheus metrics for servers and jobs',
  'Managed Linux images and macOS base-image tooling',
  'Community support, best-effort via email',
]

export default function Pricing() {
  return <div className={`${site.page} ${styles.pricing}`}>
    <Head><title>Plans & Pricing — Actuated</title><meta name="description" content="Predictable GitHub Actions pricing per server. Self-service starts at $150 per month, plus your hardware and hosting costs." key="description" /><meta property="og:title" content="Plans &amp; Pricing — Actuated" key="og_title" /><meta property="twitter:title" content="Plans &amp; Pricing — Actuated" key="tw_title" /><meta property="og:description" content="Predictable GitHub Actions pricing per server. Self-service starts at $150 per month, plus your hardware and hosting costs." key="og_description" /><meta property="twitter:description" content="Predictable GitHub Actions pricing per server. Self-service starts at $150 per month, plus your hardware and hosting costs." key="tw_description" /></Head>
    <header className={site.pageIntro}><p className={site.pageLabel}>Plans &amp; pricing / GitHub.com</p><h1>Flat monthly pricing</h1><p className={site.pageDescription}>Pay for the servers you enrol. Build minutes and job sizes do not add to your Actuated fee. Hardware, hosting, and any GitHub charges are separate.</p></header>
    <PriceCalculator />
    <section className={styles.included}><div><p className={site.pageLabel}>The subscription</p><h2 className={site.sectionTitle}>The machinery<br /><em>is included.</em></h2></div><ul>{features.map((feature) => <li key={feature}><CheckIcon aria-hidden="true" />{feature}</li>)}</ul></section>
    <section className={styles.contact}><div><h2 className={site.sectionTitle}>Custom plans and support</h2><p>Talk to us about hardware, hands-on assistance, or a custom support arrangement.</p></div><a href="https://forms.gle/8XmpTTWXbZwWkfqT6" className={site.button}>Talk to us</a></section>
  </div>
}
