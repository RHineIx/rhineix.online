import Avatar from './components/Avatar.jsx'
import NameRunner from './components/NameRunner.jsx'
import LangMarquee from './components/LangMarquee.jsx'
import usePageEffects from './hooks/usePageEffects.js'
import useCodeTrail from './hooks/useCodeTrail.js'

  var RAIN_COLS = [
    ['fun main() {', 'val dev = RHine()', 'dev.build(idea)', 'return dev.ship(it)', '// hello, world', 'val app = dev.run()', 'print("curious")'],
    ['class RHine {', 'fun build(idea) {', 'return App(idea)', '}', '// odd, wonderful', 'val odd = true', 'dev.ship(it)'],
    ['const app = await build()', 'console.log("made with care")', 'git commit -m "odd"', './gradlew assembleRelease', 'npm run build', 'cargo build', 'go run main.go'],
    ['SELECT * FROM ideas', 'WHERE odd = 1', 'ORDER BY curiosity', '-- 19 rows returned', 'fun main() = runApp()', 'Text("Made with care")', '}'],
    ['# a strange idea', 'def build(self, idea):', 'return App(idea)', 'print("shipped")', 'echo "shipped it"', 'exit 0', 'val idea = "app"'],
    ['// low level, high curiosity', 'int main() {', 'RHine dev;', 'return dev.ship(it)', '}', '// compiled clean', 'fn main() {']
  ];

  function App(){
    usePageEffects();
    useCodeTrail();
    var year = new Date().getFullYear();
    return <div className="page">
        <div className="code-bg" aria-hidden="true">
          <div className="code-grid"></div>
          <div className="code-rain">
            {RAIN_COLS.map(function(col, ci){
              return <div key={ci} className={'code-col col-' + (ci + 1)}>{col.map(function(line, li){ return <span key={li}>{line}</span>; })}</div>;
            })}
          </div>
        </div>
        <div className="code-trail" id="codeTrail" aria-hidden="true"></div>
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
