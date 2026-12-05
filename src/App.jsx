import Avatar from './components/Avatar.jsx'
import NameRunner from './components/NameRunner.jsx'
import LangMarquee from './components/LangMarquee.jsx'
import usePageEffects from './hooks/usePageEffects.js'


  function App(){
    usePageEffects();
    var year = new Date().getFullYear();
    return <div className="page">
        <div className="aurora" aria-hidden="true">
          <span className="aurora-orb orb-a"></span>
          <span className="aurora-orb orb-b"></span>
          <span className="aurora-orb orb-c"></span>
          <span className="aurora-dust"></span>
        </div>
        <div className="cursor-aura" id="pointerGlow" aria-hidden="true"></div>
        <main id="top" className="wrap">
          <div className="hero glass" data-reveal="">
            <div className="hero-grid">
              <Avatar />
              <div className="hero-text">
                <NameRunner />
                <p className="lead" data-txt="">
                  <strong>Android developer</strong> turning strange little ideas into <strong>curious apps</strong> — a bit odd, a bit wonderful, and always made with care.
                </p>
                <div className="meta-row" data-txt="">
                  <span><i className="ti ti-map-pin" aria-hidden="true"></i> Moscow</span>
                  <span><i className="ti ti-code" aria-hidden="true"></i> Kotlin · Java · C++ · Python · Dart</span>
                  <span><i className="ti ti-device-mobile" aria-hidden="true"></i> {'Android apps & odd ideas'}</span>
                </div>
              </div>
            </div>
          </div>

          <section id="skills" className="glass" data-reveal="">
            <div className="sec-head"><h2>What I work with</h2></div>
            <LangMarquee />
            <p className="mq-hint"><i className="ti ti-arrows-horizontal" aria-hidden="true"></i> Drag to explore — it keeps drifting on its own</p>
          </section>
        </main>

        <footer>
          <div className="wrap foot">
            <span>© {year} RHine. · <span className="mono">@RHineIx</span></span>
          </div>
        </footer>
      </div>;
  }


export default App
