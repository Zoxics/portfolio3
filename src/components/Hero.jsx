import Terminal from './terminal/Terminal'

export default function Hero({ visible }) {
  return (
    <section
      className="hero"
      style={{ opacity: visible ? 1 : 0 }}
      aria-label="Introduction"
    >
      <div className="hero__intro">
        <p className="hero__pre">// DEV_SYSTEM_v1.0 — INITIALIZED</p>

        <h1 className="hero__name">
          JACK&nbsp;<span className="hero__name-accent">NARGI</span>
          <span className="hero__cursor" aria-hidden="true" />
        </h1>

        <p className="hero__role">SOFTWARE DEVELOPER // CS STUDENT</p>

        <p className="hero__desc">
          I build AI-integrated applications and the tooling around them.
          Computer Science at the University of Virginia with an AI
          concentration, and part of a research team studying quantum computing
          control systems. Interested in application engineering, tooling, and
          anything with moving parts.
        </p>
      </div>

      <div className="hero__meta">
        <div className="hero__meta-item">
          <span className="hero__meta-key">LOCATION</span>
          <span className="hero__meta-val">Virginia, US</span>
        </div>
        <div className="hero__meta-item">
          <span className="hero__meta-key">STATUS</span>
          <span className="hero__meta-val hero__meta-val--active">
            OPEN_TO_WORK
          </span>
        </div>
        <div className="hero__meta-item">
          <span className="hero__meta-key">STACK</span>
          <span className="hero__meta-val">React · Python · Java · TypeScript</span>
        </div>
        <div className="hero__meta-item">
          <span className="hero__meta-key">AVAIL</span>
          <span className="hero__meta-val">SUMMER_2027</span>
        </div>
        <div className="hero__meta-item">
          <span className="hero__meta-key">SCHOOL</span>
          <span className="hero__meta-val">UNIVERSITY OF VIRGINIA</span>
        </div>
      </div>

      <div className="hero__terminal">
        <Terminal />
      </div>
    </section>
  )
}
