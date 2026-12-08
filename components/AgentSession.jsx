import { useEffect, useRef, useState } from 'react'
import styles from '../styles/agent-session.module.css'

const prompt = 'This PR is failing CI. Find the cause, fix it, and check the next run.'

// An illustrative, abridged agent workflow, not a recording or benchmark.
// Commands follow the Actuated diagnostic skill; names and results are examples.
const scenes = [
  { title: 'Diagnose', lines: [
    { type: 'tool', text: 'gh run view "$RUN_ID" --log-failed', delay: 750 },
    { type: 'output', text: 'Build terminated · exit code 137', delay: 850 },
    { type: 'tool', text: 'actuated-cli logs --owner acme \\\n  --id "$VM" builder-1', delay: 950 },
    { type: 'output', text: 'Out of memory: Killed process (node)', delay: 1000 },
    { type: 'response', text: 'Kernel log confirms an OOM kill.', delay: 2300 },
  ] },
  { title: 'Fix', lines: [
    { type: 'response', text: 'Give the job more RAM. Keep CPU at 4.', delay: 1000 },
    { type: 'tool', text: 'Edit(.github/workflows/build.yml)', delay: 750 },
    { type: 'removed', text: '− runs-on: actuated-4cpu-4gb', delay: 500 },
    { type: 'added', text: '+ runs-on: actuated-4cpu-8gb', delay: 2600 },
  ] },
  { title: 'Verify', lines: [
    { type: 'tool', text: 'git push', delay: 750 },
    { type: 'output', text: 'PR updated · new workflow run queued', delay: 850 },
    { type: 'tool', text: 'gh run watch "$NEW_RUN_ID" --exit-status', delay: 1300 },
    { type: 'success', text: '✓ Build and tests passed', delay: 1000 },
    { type: 'response', text: 'Build passes. Workflow fix ready for review.', delay: 6500 },
  ] },
]
const frames = [{ scene: 0, count: 0, delay: 450 }, ...scenes.flatMap((scene, index) => scene.lines.map((line, i) => ({ scene: index, count: i + 1, delay: line.delay })))]
const lastFrame = frames.length - 1

export default function AgentSession() {
  const [position, setPosition] = useState(0)
  const [typed, setTyped] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)
  const frame = useRef(null)
  const current = frames[position]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) { setPosition(lastFrame); setTyped(prompt.length); setPlaying(false) }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    if (frame.current) observer.observe(frame.current)
    const onVisibility = () => setTabVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility) }
  }, [])

  useEffect(() => {
    if (!playing || !inView || !tabVisible) return
    const timer = setTimeout(() => {
      if (typed < prompt.length) setTyped(typed + 1)
      else if (position === lastFrame) { setPosition(0); setTyped(0) }
      else setPosition(position + 1)
    }, typed < prompt.length ? 18 : current.delay)
    return () => clearTimeout(timer)
  }, [playing, inView, tabVisible, typed, position, current.delay])

  function replay() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPosition(lastFrame); setTyped(prompt.length); setPlaying(false); return }
    setPosition(0); setTyped(0); setPlaying(true)
  }
  function selectScene(index) {
    setPosition(frames.findIndex((item) => item.scene === index && item.count === scenes[index].lines.length))
    setTyped(prompt.length)
    setPlaying(false)
  }

  return <section className={styles.session} ref={frame} aria-label="Illustrative agent workflow">
    <div className={styles.transcript}><h2>Example: diagnose and fix a CI failure</h2><p>This is an illustrative, abridged workflow.</p><p>{prompt}</p>{scenes.map((scene) => <div key={scene.title}><h3>{scene.title}</h3><ol>{scene.lines.map((line, i) => <li key={i}>{line.text}</li>)}</ol></div>)}</div>
    <div className={styles.topbar}><strong>agent · CI</strong><button onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button><button onClick={replay}>Replay</button></div>
    <div className={styles.terminal} aria-hidden="true">
      <div className={styles.prompt}><span aria-hidden="true">❯</span><p>{prompt.slice(0, typed)}{playing && typed < prompt.length && <span className={styles.cursor} aria-hidden="true" />}</p></div>
      <div className={styles.scenes}>{scenes.map((scene, index) => <div className={`${styles.scene} ${current.scene !== index ? styles.pending : ''}`} key={scene.title} aria-hidden={current.scene !== index} aria-label={scene.title}>
        {scene.lines.map((line, i) => <div key={i} className={`${styles.line} ${styles[line.type]} ${current.scene === index && i >= current.count ? styles.pending : ''}`} aria-hidden={current.scene !== index || i >= current.count}>{line.type === 'tool' && <span className={styles.toolMarker} aria-hidden="true">●</span>}<span>{line.text}</span></div>)}
      </div>)}</div>
    </div>
    <div className={styles.footer}><nav aria-label="Demo chapters">{scenes.map((scene, index) => <button key={scene.title} aria-pressed={current.scene === index} onClick={() => selectScene(index)}>{scene.title}</button>)}</nav><span>Illustrative demo</span></div>
  </section>
}
