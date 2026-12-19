import { useEffect, useRef, useState } from 'react'
import { ArrowPathIcon, PauseIcon, PlayIcon } from '@heroicons/react/24/outline'
import styles from '../styles/agent-session.module.css'

const prompt = 'This PR is failing CI. Find the cause, fix it, and check the next run.'

// Illustrative and abridged, not a recording or a performance claim.
const lines = [
  { type: 'tool', tool: 'Skill', text: 'actuated-cli', delay: 500 },
  { type: 'tool', tool: 'Bash', text: 'gh run view "$RUN_ID" --log-failed', delay: 850 },
  { type: 'output', text: 'Build terminated · exit code 137', delay: 850 },
  { type: 'tool', tool: 'Bash', text: 'actuated-cli logs --owner acme --id "$VM" builder-1', delay: 950 },
  { type: 'output', text: 'Out of memory: Killed process (node)', delay: 1100 },
  { type: 'response', text: 'The VM ran out of RAM. I’ll increase memory and keep CPU at 4.', delay: 1800 },
  { type: 'tool', tool: 'Edit', text: '.github/workflows/build.yml', delay: 750 },
  { type: 'removed', text: '− runs-on: actuated-4cpu-4gb', delay: 450 },
  { type: 'added', text: '+ runs-on: actuated-4cpu-8gb', delay: 1500 },
  { type: 'tool', tool: 'Bash', text: 'git push', delay: 850 },
  { type: 'output', text: 'PR updated · new workflow run queued', delay: 1100 },
  { type: 'tool', tool: 'Bash', text: 'gh run watch "$NEW_RUN_ID" --exit-status', delay: 1600 },
  { type: 'output', text: 'Build and tests passed', delay: 1000 },
  { type: 'response', text: 'The build passes with 8 GB. The workflow change is ready for review.', delay: 1300 },
  { type: 'success', text: '✓ Diagnosed, patched, and verified.', delay: 800 },
]

export default function AgentSession() {
  const [typed, setTyped] = useState(0)
  const [count, setCount] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)
  const frame = useRef(null)
  const viewport = useRef(null)
  const following = useRef(true)
  const complete = count === lines.length

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => {
      if (media.matches) { setCount(lines.length); setTyped(prompt.length); setPlaying(false) }
    }
    onMotion()
    media.addEventListener('change', onMotion)
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    if (frame.current) observer.observe(frame.current)
    const onVisibility = () => setTabVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', onMotion)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!playing || !inView || !tabVisible || complete) return
    const timer = setTimeout(() => {
      if (typed < prompt.length) setTyped(typed + 1)
      else setCount(count + 1)
    }, typed < prompt.length ? 20 : lines[count].delay)
    return () => clearTimeout(timer)
  }, [playing, inView, tabVisible, typed, count, complete])

  useEffect(() => {
    if (following.current && viewport.current) viewport.current.scrollTop = viewport.current.scrollHeight
  }, [typed, count])

  function replay() {
    following.current = true
    if (viewport.current) viewport.current.scrollTop = 0
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(lines.length); setTyped(prompt.length); setPlaying(false)
      if (viewport.current) viewport.current.scrollTop = viewport.current.scrollHeight
      return
    }
    setCount(0); setTyped(0); setPlaying(true)
  }

  return <section className={styles.session} ref={frame} aria-label="Illustrative agent workflow">
    <div className={styles.transcript}><h2>Example: diagnose and fix a CI failure</h2><p>This is an illustrative, abridged workflow.</p><p>{prompt}</p><ol>{lines.map((line, i) => <li key={i}>{line.tool ? `${line.tool}(${line.text})` : line.text}</li>)}</ol></div>
    <div className={styles.window}>
      <div className={styles.topbar}>
        <div className={styles.dots} aria-hidden="true"><i /><i /><i /></div>
        <span className={styles.title}>agent · ~/my-app</span>
        <div className={styles.controls}>
          <button aria-label={complete ? 'Play agent demo again' : playing ? 'Pause agent demo' : 'Play agent demo'} onClick={() => complete ? replay() : setPlaying(!playing)}>{playing && !complete ? <PauseIcon /> : <PlayIcon />}</button>
          <button aria-label="Replay agent demo" onClick={replay}><ArrowPathIcon /></button>
        </div>
      </div>
      <div className={styles.terminal} ref={viewport} tabIndex={0} role="region" aria-label="Scrollable example terminal; full transcript precedes the playback controls" onScroll={() => {
        const node = viewport.current
        following.current = node.scrollHeight - node.scrollTop - node.clientHeight < 24
      }}>
        <div aria-hidden="true">
          <div className={styles.prompt}><span>❯</span><p>{prompt.slice(0, typed)}{playing && inView && tabVisible && typed < prompt.length && <span className={styles.cursor} />}</p></div>
          {lines.slice(0, count).map((line, i) => <div key={i} className={`${styles.line} ${styles[line.type]}`}>
            {line.type === 'tool' ? <><span className={styles.toolMarker}>●</span><span><strong>{line.tool}</strong>({line.text})</span></> : line.type === 'output' ? <><span className={styles.branch}>⎿</span><span>{line.text}</span></> : <span>{line.text}</span>}
          </div>)}
        </div>
      </div>
    </div>
  </section>
}
