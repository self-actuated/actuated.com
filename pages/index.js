import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import AgentSession from '../components/AgentSession'
import site from '../styles/site.module.css'
import styles from '../styles/home-2026.module.css'

const skillsURL = 'https://github.com/self-actuated/agent-skills'
const cliURL = 'https://github.com/self-actuated/actuated-cli'
const questions = [
  ['What do we maintain?', 'You maintain your hosts, network connectivity, and capacity. Actuated manages the control plane, runner provisioning, and Linux base-image updates. For macOS, you prepare your own base image with our tools.'],
  ['How much can we run?', 'Linux concurrency depends on your enrolled CPU and RAM. Each Mac supports up to two concurrent macOS job VMs. Jobs wait when matching capacity is full. Actuated does not charge per build minute.'],
  ['How many servers should we enroll?', 'Start with what you would run at peak and add servers as queues build. As a guide, a 16c/32t host may run 32 jobs at 1vCPU, or 16 at 2vCPU, 8 at 4vCPU, and so on. macOS runners are capped at two concurrent job VMs per Mac.'],
  ['What support is included?', 'Self-service plans: best-effort support via email. Custom plans are available for hands-on assistance and other support requirements.'],
]

function AgentSetup() {
  const [status, setStatus] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText('npx skills add self-actuated/agent-skills'); setStatus('Copied to clipboard') }
    catch { setStatus('Select and copy the command above.') }
  }
  return <section className={styles.agentSetup} id="agent-tools">
    <div><h2>Debug and tune jobs with your agent.</h2><p>Check queues, inspect hosts, read VM logs, and profile Linux jobs. Have your agent prepare a workflow fix and verify the next run.</p><p className={styles.compatibility}>For Claude Code, Codex, Cursor, and OpenCode.</p><div className={styles.links}><a href={skillsURL}>Install the skill</a><a href={cliURL}>Read the CLI reference</a></div></div>
    <div className={styles.install}><p>Install the Actuated skill</p><div><code>npx skills add self-actuated/agent-skills</code><button onClick={copy} aria-label="Copy agent skill installation command">{status === 'Copied to clipboard' ? 'Copied' : 'Copy'}</button></div><p className={styles.installNote}>Then authenticate actuated-cli for your GitHub account.</p><span role="status">{status}</span></div>
  </section>
}

function WorkflowExample() {
  const [platform, setPlatform] = useState('linux')
  const options = [
    { id: 'linux', label: 'Linux x64', before: 'ubuntu-latest', after: 'actuated-4cpu-8gb' },
    { id: 'arm64', label: 'Linux arm64', before: 'ubuntu-24.04-arm', after: 'actuated-arm64-4cpu-8gb' },
    { id: 'macos', label: 'macOS', before: 'macos-latest', after: 'actuated-macos-arm64-4cpu-8gb' },
  ]
  const selected = options.find((option) => option.id === platform)
  const mac = platform === 'macos'
  return <section className={styles.workflowSection} id="runners">
    <div><h2>Keep your GitHub workflow.</h2><p>Change the runner label. Your actions and build commands stay in place.</p><p className={styles.compatibility}>Linux: x86_64 or Arm.<br />macOS: Apple Silicon.</p>{mac && <p className={styles.compatibility}>Prepare your own macOS base image with our tools to comply with Apple's EULA. Up to two concurrent jobs per Mac.</p>}<a className={site.textLink} href={mac ? 'https://docs.actuated.com/install-macos-agent/' : 'https://docs.actuated.com/install-agent/'}>Set up {selected.label} runners</a></div>
    <div className={styles.diffBlock}><div className={styles.diffHeader}><span>build.yml</span><div aria-label="Workflow platform">{options.map((option) => <button key={option.id} aria-pressed={platform === option.id} onClick={() => setPlatform(option.id)}>{option.label}</button>)}</div></div><pre aria-label={`${selected.label} runner workflow diff`}><code><span>  jobs:{'\n'}    build:{'\n'}</span><span className={styles.removed}>−     runs-on: {selected.before}{'\n'}</span><span className={styles.added}>+     runs-on: {selected.after}{'\n'}</span><span>      steps:{'\n'}        # Your existing build steps</span></code></pre></div>
  </section>
}

export default function Home() {
  return <div className={styles.home}>
    <Head><title>Actuated — Managed GitHub Actions runners on your servers</title><meta name="description" content="Managed GitHub Actions runners on your Linux and macOS servers. Flat monthly pricing per server, fresh job VMs, and no runner cluster to operate." key="description" /><meta property="og:title" content="Actuated — Managed GitHub Actions runners on your servers" key="og_title" /><meta property="twitter:title" content="Actuated — Managed GitHub Actions runners on your servers" key="tw_title" /><meta property="og:description" content="You bring the servers. We run your CI. Linux and macOS runners, fresh job VMs, and flat monthly pricing per server." key="og_description" /><meta property="twitter:description" content="You bring the servers. We run your CI. Linux and macOS runners, fresh job VMs, and flat monthly pricing per server." key="tw_description" /></Head>
    <section className={styles.hero}><div className={styles.heroCopy}><p className={site.pageLabel}>Actuated for GitHub Actions</p><h1>You bring the servers.<br />We run your CI.</h1><p className={styles.heroDescription}>Run GitHub Actions on your Linux and macOS servers. Keep control of the hardware and network. We provision a fresh VM for every job.</p><div className={styles.actions}><Link href="/pricing" className={site.button}>See plans</Link><a href="#agent-tools" className={site.secondaryButton}>Add the agent skill</a></div><p className={styles.heroTerms}><strong>Flat rate. No per-minute charges.</strong><span>From $150 USD/month, plus your hardware and hosting.</span></p></div><AgentSession /></section>
    <section className={styles.benefits} aria-label="Cost, control, and flexibility">
      <div><h2>Flat-rate costs.</h2><p>You pay a fixed monthly fee per server, with no extra charges for build minutes or larger jobs.</p></div>
      <div><h2>Choose your infrastructure.</h2><p>Use your own hardware or rented servers. Choose the CPU, storage, location, and access to your private network.</p></div>
      <div><h2>A fresh microVM for every job.</h2><p>Run Docker, Kubernetes, and kernel tests on Linux. Use Apple Silicon hosts for native macOS builds.</p></div>
    </section>
    <section className={styles.proof} aria-label="CNCF project experience">
      <div className={styles.proofSummary}><img src="/images/cncf.png" width="435" height="76" alt="Cloud Native Computing Foundation" /><p className={styles.proofMetric}><strong>1.5M+ CI minutes</strong><span>116,000+ completed jobs</span><span>For CNCF projects on Ampere</span></p></div>
      <div><p className={styles.proofProjects}>Cilium · Falco · containerd · OpenTelemetry · etcd</p><blockquote className={styles.proofQuote}>“Huge thanks to Actuated for enabling us to run ARM64 tests without any mess.”</blockquote><p className={styles.proofAttribution}>Akihiro Suda, runc and containerd maintainer</p><Link href="/blog/millions-of-cncf-minutes" className={site.textLink}>Read the CNCF case study</Link></div>
    </section>
    <section className={styles.managed} aria-labelledby="managed-runners">
      <div><h2 id="managed-runners">CI runners without a Kubernetes cluster.</h2><p>If you’re maintaining Kubernetes and Actions Runner Controller (ARC) for CI, Actuated can take that runner management off your team.</p><p>Install an agent on your servers. You maintain the hosts and network; we manage the runners.</p></div>
      <div className={styles.managedWork}><h3>Managed by Actuated</h3><ul><li>Scheduling across your hosts</li><li>Runner registration and cleanup</li><li>A fresh, isolated VM for each job</li><li>Linux runner images and updates</li></ul></div>
    </section>
    <AgentSetup />
    <WorkflowExample />
    <section className={styles.engineering} aria-labelledby="engineering-story">
      <div className={styles.engineeringCopy}><h2 id="engineering-story">We fixed a ten-second wait in a cache action.</h2><p>While testing Discourse, we traced a minimum ten-second restore time to an S3 action’s timeout handling and sent a fix. Small restores dropped below a second.</p><Link href="/blog/local-caching-for-github-actions" className={site.textLink}>Read the experiment and fix</Link><div className={styles.teamNote}><img src="/images/alex.jpg" width="40" height="40" alt="Alex Ellis" loading="lazy" /><div><strong>Alex Ellis &amp; the OpenFaaS team</strong><Link href="/blog">More from our engineering work</Link></div></div></div>
      <div><figure className={styles.cacheResult}><figcaption>Small-cache restores in our published test</figcaption><dl><div><dt>Before the fix</dt><dd><span className={styles.beforeBar} aria-hidden="true" /><strong>10s minimum</strong></dd></div><div><dt>After our fix</dt><dd><span className={styles.afterBar} aria-hidden="true" /><strong>&lt;1s</strong></dd></div></dl></figure><div className={styles.rightSizing}><h3>Right-size jobs with vmmeter.</h3><p>Measure CPU and RAM usage in Linux builds. Adjust runner sizes to fit more jobs on each server.</p><div><a href="https://docs.actuated.com/tasks/right-size-vm/">Set up the vmmeter action</a><Link href="/blog/right-sizing-vms-github-actions">Read the right-sizing guide</Link></div></div></div>
    </section>
    <section className={styles.pricingStrip}><div><h2>Pay per server, not per minute.</h2><p><strong>$150 USD/month</strong> per server.</p><span>Hardware and hosting are separate. Usage is limited by your enrolled capacity.</span></div><Link href="/pricing" className={site.button}>See pricing</Link></section>
    <section className={styles.faqSection}><div><h2>Before you get started</h2><a href="https://docs.actuated.com/faq/" className={site.textLink}>Read the full FAQ</a></div><div className={styles.questions}>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section className={styles.slicerCallout}><div><h2>Build your own CI runner platform.</h2><p>Looking for more versatility? Use SlicerVM’s programmable Linux microVMs as the foundation. Your coding agent can build disposable runners for the CI system you choose.</p></div><a href="https://slicervm.com/" className={site.textLink}>Explore SlicerVM</a></section>
  </div>
}
