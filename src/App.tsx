import { useEffect, useMemo, useRef, useState } from 'react'
import { letterParagraphs, memories, reasons, relationship } from './data/content'

type Heart = {
  id: number
  left: number
  delay: number
  size: number
}

function App() {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState<number[]>([])
  const [celebrating, setCelebrating] = useState(false)
  const [hearts, setHearts] = useState<Heart[]>([])
  const contentRef = useRef<HTMLDivElement>(null)

  const allRevealed = revealed.length === reasons.length

  const progress = useMemo(
    () => Math.round((revealed.length / reasons.length) * 100),
    [revealed.length],
  )

  useEffect(() => {
    if (!opened) return
    const timer = window.setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 620)
    return () => window.clearTimeout(timer)
  }, [opened])

  useEffect(() => {
    if (!celebrating) return
    const nextHearts = Array.from({ length: 22 }, (_, index) => ({
      id: index,
      left: 3 + Math.random() * 94,
      delay: Math.random() * 0.9,
      size: 14 + Math.random() * 18,
    }))
    setHearts(nextHearts)
    const timer = window.setTimeout(() => setCelebrating(false), 3600)
    return () => window.clearTimeout(timer)
  }, [celebrating])

  const revealReason = (index: number) => {
    setRevealed((current) =>
      current.includes(index) ? current : [...current, index],
    )
  }

  const revealAll = () => {
    setRevealed(reasons.map((_, index) => index))
  }

  return (
    <main className="page-shell">
      <section className={`intro ${opened ? 'intro--opened' : ''}`} aria-label="Abrir carta">
        <div className="intro-stars" aria-hidden="true">✦ · ✧ · ✦</div>
        <p className="eyebrow">Una pequeña carta para ti</p>
        <h1>Tengo algo que decirte <span className="title-heart" aria-hidden="true">♥</span></h1>
        <p className="intro-copy">Nueve meses después, sigo encontrando nuevas razones para elegirte.</p>

        <div className={`envelope ${opened ? 'envelope--open' : ''}`} aria-hidden="true">
          <div className="envelope__back" />
          <div className="envelope__letter">
            <span>Para mi persona favorita</span>
            <strong>9 meses contigo</strong>
          </div>
          <div className="envelope__front" />
          <div className="envelope__flap" />
          <div className="envelope__seal">♥</div>
        </div>

        <button className="primary-button" type="button" onClick={() => setOpened(true)} disabled={opened}>
          {opened ? 'Carta abierta ❤️' : 'Abrir nuestra carta'}
        </button>
      </section>

      <div ref={contentRef} className={`letter-content ${opened ? 'letter-content--visible' : ''}`}>
        <section className="hero section-block">
          <div className="hero__ornament" aria-hidden="true">♥</div>
          <p className="eyebrow">{relationship.startDate} — {relationship.anniversaryDate}</p>
          <h2>{relationship.months} meses contigo</h2>
          <p className="hero__lead">Nueve meses de encontrarnos, aprender, crecer y seguir eligiéndonos.</p>
          <div className="poem">
            <p>No todos nuestros días han sido fáciles,</p>
            <p>pero incluso cuando el camino se hizo complicado,</p>
            <p>de alguna manera nuestros corazones encontraron</p>
            <p>nuevamente el camino hacia el otro.</p>
            <span>Y después de nueve meses, sigo queriendo caminar contigo.</span>
          </div>
        </section>

        <section className="section-block memories-section">
          <p className="eyebrow">Lo nuestro también vive aquí</p>
          <h2>Pequeños momentos, grandes recuerdos</h2>
          <div className="memories-grid">
            {memories.map((memory) => (
              <article className="memory-card" key={memory.title}>
                <div className="memory-card__emoji" aria-hidden="true">{memory.emoji}</div>
                <h3>{memory.title}</h3>
                <p>{memory.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block reasons-section">
          <p className="eyebrow">Una por cada mes</p>
          <h2>9 razones por las que te adoro</h2>
          <p className="section-description">Toca cada corazón. Hay algo que quería recordarte detrás de cada uno.</p>

          <div className="progress-wrap" aria-label={`${progress}% de razones descubiertas`}>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span>{revealed.length} / {reasons.length}</span>
          </div>

          <div className="reasons-grid">
            {reasons.map((reason, index) => {
              const isRevealed = revealed.includes(index)
              return (
                <button
                  className={`reason-card ${isRevealed ? 'reason-card--revealed' : ''}`}
                  type="button"
                  key={reason}
                  onClick={() => revealReason(index)}
                  aria-pressed={isRevealed}
                >
                  <span className="reason-card__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="reason-card__heart" aria-hidden="true">♥</span>
                  <span className="reason-card__text">{isRevealed ? reason : 'Tócame para descubrirlo'}</span>
                </button>
              )
            })}
          </div>

          {!allRevealed && (
            <button className="text-button" type="button" onClick={revealAll}>Quiero leerlas todas</button>
          )}
          {allRevealed && <p className="all-revealed">Y aun así, nueve razones se me quedan cortas. ❤️</p>}
        </section>

        <section className="section-block letter-section">
          <div className="paper-letter">
            <p className="eyebrow">Para ti</p>
            <h2>Mi amor,</h2>
            {letterParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="signature">
              <span>Feliz 9 meses, mi amor.</span>
              <strong>Te elijo hoy y quiero seguir eligiéndote. ❤️</strong>
            </div>
          </div>
        </section>

        <section className="section-block final-section">
          <p className="eyebrow">Si pudiera regresar al comienzo…</p>
          <h2>Te volvería a elegir.</h2>
          <p>Con cada recuerdo, cada aprendizaje y cada abrazo incluido.</p>
          <button className="primary-button" type="button" onClick={() => setCelebrating(true)}>
            Feliz 9 meses, mi amor ❤️
          </button>
        </section>
      </div>

      {celebrating && (
        <div className="heart-rain" aria-hidden="true">
          {hearts.map((heart) => (
            <span
              key={heart.id}
              style={{
                left: `${heart.left}%`,
                animationDelay: `${heart.delay}s`,
                fontSize: `${heart.size}px`,
              }}
            >♥</span>
          ))}
        </div>
      )}
    </main>
  )
}

export default App
