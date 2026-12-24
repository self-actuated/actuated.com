import Head from 'next/head'
import { CheckIcon } from '@heroicons/react/24/outline'
import PriceCalculator from '../../components/PriceCalculator'
import site from '../../styles/site.module.css'
import styles from '../../styles/pricing.module.css'

const features = [
  'Managed control plane and runner provisioning',
  'Linux on x86_64 and Arm64',
  'A fresh VM for every job',
  'OTA updates and regularly updated base OS images',
  'actuated-cli and skills for your agents',
  'Usage reports for your GitHub account, repositories and users',
  'Unlimited minutes, CPUs, RAM and concurrency',
]

export default function Pricing() {
  return <div className={`${site.page} ${styles.pricing}`}>
    <Head><title>Plans & Pricing — Actuated</title><meta name="description" content="Predictable GitHub Actions pricing per server. Personal accounts start at $25 USD/month. Teams pay $150 USD/month per server. Hardware and hosting are separate." key="description" /><meta property="og:title" content="Plans &amp; Pricing — Actuated" key="og_title" /><meta property="twitter:title" content="Plans &amp; Pricing — Actuated" key="tw_title" /><meta property="og:description" content="Predictable GitHub Actions pricing per server. Personal accounts start at $25 USD/month. Teams pay $150 USD/month per server. Hardware and hosting are separate." key="og_description" /><meta property="twitter:description" content="Predictable GitHub Actions pricing per server. Personal accounts start at $25 USD/month. Teams pay $150 USD/month per server. Hardware and hosting are separate." key="tw_description" /></Head>
    <header className={site.pageIntro}>
      <p className={site.pageLabel}>Plans &amp; pricing / GitHub.com</p>
      <h1>Flat monthly pricing</h1>
      <p className={site.pageDescription}>Pay a fixed monthly fee per server, with no per-minute charges. Hardware, hosting, and any GitHub charges are separate.</p>
    </header>
    <PriceCalculator />
    <section className={styles.included}>
      <h2 className={site.sectionTitle}>Included in every plan</h2>
      <ul>
        {features.map(feature => (
          <li key={feature}><CheckIcon aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </section>
    <section className={styles.contact}><div><h2 className={site.sectionTitle}>Custom plans and support</h2><p>Talk to us about hardware, hands-on assistance, or a custom support arrangement.</p></div><a href="https://forms.gle/8XmpTTWXbZwWkfqT6" className={site.button}>Talk to us</a></section>
  </div>
}
