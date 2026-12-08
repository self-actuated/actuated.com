import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import site from '../../styles/site.module.css'
import styles from '../../styles/product.module.css'

const contact = 'https://forms.gle/8XmpTTWXbZwWkfqT6'

export default function GitLab() {
  const [playing, setPlaying] = useState(false)
  function playDemo() {
    setPlaying(true)
    document.getElementById('pipeline-demo')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
  }
  return <div className={site.page}>
    <Head><title>Actuated — Managed GitLab CI runners on your servers</title><meta name="description" content="Actuated provisions isolated VMs for GitLab CI jobs and maintains the Linux runner images. Use your own servers with GitLab.com or self-hosted GitLab." key="description" /><meta property="og:title" content="Actuated — Managed GitLab CI runners on your servers" key="og_title" /><meta property="twitter:title" content="Actuated — Managed GitLab CI runners on your servers" key="tw_title" /><meta property="og:description" content="You bring the servers. We manage the GitLab runners. Isolated job VMs and maintained Linux images for GitLab.com or self-hosted GitLab." key="og_description" /><meta property="twitter:description" content="You bring the servers. We manage the GitLab runners. Isolated job VMs and maintained Linux images for GitLab.com or self-hosted GitLab." key="tw_description" /></Head>
    <section className={styles.hero}>
      <div><p className={site.pageLabel}>Actuated for GitLab CI</p><h1>Your servers.<br />We manage the GitLab runners.</h1><p>Actuated provisions an isolated VM for each job and keeps the Linux runner images current. No Docker-in-Docker setup or CI Pods to manage.</p><div className={styles.actions}><button className={site.button} onClick={playDemo}>See a pipeline run</button><a className={site.secondaryButton} href={contact}>Talk to us</a></div><p className={styles.compatibility}>For GitLab.com and self-hosted GitLab.</p></div>
      <figure className={styles.demo} id="pipeline-demo"><div className={styles.demoFrame}>{playing ? <iframe src="https://www.youtube.com/embed/PybSPduDT6s?autoplay=1" title="Recorded Actuated for GitLab CI demonstration" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : <button onClick={playDemo} aria-label="Play the recorded GitLab CI demonstration"><img src="/images/gitlab-demo.jpg" width="1280" height="720" alt="GitLab pipeline and Actuated job VMs in the recorded demonstration" /><span>Play demonstration</span></button>}</div><figcaption>A recorded walkthrough of Actuated for GitLab CI.</figcaption></figure>
    </section>
    <section className={styles.split}><div><h2>Runner management is included.</h2><p>You maintain the hosts and choose the capacity. We handle the runner lifecycle.</p><Link href="/blog/faster-gitlab-builds#finding-more-speed" className={site.textLink}>Read about the job environment</Link></div><dl className={styles.capabilities}><div><dt>Provisioning and cleanup</dt><dd>Actuated creates a VM for the job, registers its runner, and removes it afterwards.</dd></div><div><dt>Maintained Linux images</dt><dd>Runner tools and Linux base-image updates are managed by Actuated.</dd></div><div><dt>A full VM for your build</dt><dd>Run Docker builds and integration tests inside the VM, without sharing the host’s Docker socket.</dd></div></dl></section>
    <section className={styles.split}><div><h2>Keep your pipeline.</h2><p>Use a tag to request CPU and RAM. Your build commands run inside the job VM.</p><p>Choose the Docker or Shell executor for your workload. You don’t need a Kubernetes cluster to host the runners.</p></div><div className={styles.codePanel}><div>.gitlab-ci.yml · Shell executor</div><pre><code>{`build:
  tags:
    - actuated-4cpu-8gb
    - shell
  script:
    - docker build -t myapp .`}</code></pre></div></section>
    <section className={styles.split}><div><p className={site.pageLabel}>From a published build comparison</p><h2>Same .NET project.<br />Your choice of compute.</h2><p>A nopCommerce build with 4 vCPU and 16 GB allocated to each runner. The underlying hardware differs; see the full setup and results.</p><Link href="/blog/faster-gitlab-builds" className={site.textLink}>Read the build comparison</Link></div><div className={styles.comparison}><p>nopCommerce · build stage</p><dl><div><dt>GitLab hosted</dt><dd>7m 21s</dd></div><div><dt>Actuated</dt><dd>5m 06s</dd></div></dl><p>4 vCPU / 16 GB · Docker executor<br />One published example, not a performance guarantee.</p></div></section>
    <section className={styles.contact}><div><h2>Tell us about your GitLab setup.</h2><p>Plans are tailored to your deployment and support requirements.</p></div><a href={contact} className={site.button}>Discuss your setup</a></section>
  </div>
}
