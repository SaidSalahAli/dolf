import Link from 'next/link'
import { Lines } from '../ui/Text'
import { Button } from '../ui/Button'
import { home } from '@/lib/data/site'

/** Homepage opening: loading screen, strata reveal, then the hero. Motion: data-m="home-hero". */
export function HomeHero() {
  return (
    <header className="hero home tone-deep" data-m="home-hero">
      <canvas className="bg" data-flow="hero" aria-hidden="true" />
      <div className="shade" />
      <div className="veil" aria-hidden="true">{Array.from({ length: 21 }, (_, i) => <i key={i} />)}</div>
      <div className="gate" aria-hidden="true">
        <img className="gm" src="/logo-white.png" alt="" width={250} height={90} />
        <span className="gl"><b /></span>
      </div>
      <div className="w in">
        <Lines text={home.hero.lines} />
        <div className="hero-row">
          <p className="lead">{home.hero.lead}</p>
          <div className="hero-cta">
            <Button href="/contact">Talk to our team</Button>
            <Link className="link" href="/solutions">See our work</Link>
          </div>
        </div>
      </div>
    </header>
  )
}

/** Twenty years as a dotted year and three eras. Motion: data-m="home-story". */
export function HomeStory() {
  return (
    <section id="story" data-m="home-story" aria-label="Our story" data-chapter="Our story">
      <div className="w pin">
        <div>
          <canvas id="yrDots" aria-hidden="true" />
          <div className="sr" id="yr">2006</div>
          <p className="yr-cap">Founded in Khobar. Twenty years of delivery inside the Kingdom.</p>
        </div>
        <div className="eras">
          <span className="fl" aria-hidden="true" />
          <ol>
            {home.eras.map((e) => (
              <li key={e.title} data-to={e.to}>
                <small>{e.from} to {e.to}</small>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/** AI Expert in five verbs. Motion: data-m="home-expert". */
export function HomeExpert() {
  return (
    <section id="expert" className="tone-navy" data-m="home-expert" aria-label="AI Expert" data-chapter="AI Expert">
      <div className="w pin">
        <div className="ex-intro">
          <h2>AI Expert keeps what your best people know, and puts it within reach of everyone who needs it.</h2>
          <Button href="/products/ai-expert">Explore AI Expert</Button>
        </div>
        <div className="big">
          <div className="big-reel">
            {home.expert.map((s) => <span key={s.word} data-d={s.text}>{s.word}</span>)}
          </div>
        </div>
        <div className="ex-foot">
          <span id="exN">1/5</span>
          <p id="exD" aria-live="polite">{home.expert[0].text}</p>
          <i><b id="exLine" /></i>
        </div>
      </div>
    </section>
  )
}
