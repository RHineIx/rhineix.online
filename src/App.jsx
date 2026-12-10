import { useState, useEffect, useRef } from 'react'
import Avatar from './components/Avatar.jsx'
import NameRunner from './components/NameRunner.jsx'
import LangMarquee from './components/LangMarquee.jsx'
import usePageEffects from './hooks/usePageEffects.js'
import useCodeTrail from './hooks/useCodeTrail.js'
import useSmoothRefresh from './hooks/useSmoothRefresh.js'

  var RAIN_COLS = [
    ['fun main() {', 'val dev = RHine()', 'dev.build(idea)', 'return dev.ship(it)', '// hello, world', 'val app = dev.run()', 'print("curious")', '@Composable', 'fun RHineApp() {', 'Text("Made with care")', '}', 'suspend fun main()', '> ROOT ACCESS GRANTED', '// payload: 0x90 0x90 0x90', '0xDEADBEEF 0xCAFEBABE', '// ghost in the shell', 'fun dev() = RHine()', '// no beginning, no end', '> ACCESS GRANTED', 'val x = 0x0'],
    ['public class Main {', 'public static void main(String[] args) {', 'new RHine().build(idea);', '}', '// the classic', '#include <curiosity>', 'int main() {', 'RHine dev;', 'return dev.ship(it);', '}', '// compiled in 0.42s', 'printf("a curious little app")', '// buffer overflow: 0x41414141', '// CVE-2014-0160: heartbeat', '> sniffing packets...', '// backdoor: port 31337', '// endless loop', 'while (true) {', 'dev.ship(it);', '}'],
    ['# a strange idea', 'class RHine:', 'def build(self, idea):', 'return App(idea, odd=True)', 'print("shipped")', 'package main', 'func main() {', 'dev := RHine{}', 'dev.Build("a curious little app")', '}', '// small, fast, no fuss', 'go run: shipped in 0.08s', "' OR '1'='1' --", 'DROP TABLE users; --', '> brute forcing... 123456', '// keylogger: listening...', '# infinite scroll', 'for line in rain:', 'yield line', '// never stops'],
    ['const dev = new RHine();', "dev.build('a curious little app', { odd: true });", '// runs everywhere, literally', 'document.addEventListener("click", () => {', 'console.log("a curious little app");', '});', '// types on, bugs off', 'const app = await build(idea);', 'return dev.ship(itWorks);', 'tsc: no errors', '// 0 problems found', 'npm run build', '<script>alert(1)</script>', '// XSS: <img src=x onerror=alert(1)>', '> phishing: fake login page', '// [REDACTED] exploit v9.9', 'while (true) {', 'rain.push(line);', '}', '// loop forever'],
    ['fn main() {', 'let dev = RHine::new();', 'dev.build("a curious little app");', '}', '// fearless concurrency', 'SELECT idea FROM brain', 'WHERE odd = 1 AND wonderful = 1', 'ORDER BY curiosity DESC;', '-- 19 rows returned', 'int main(void) {', 'return 0;', '}', '// zero-day: CVE-2021-44228', '> escalating privileges...', '// rootkit loaded', '0x7f3a9c1e: unknown opcode', '// 0x00000000', 'loop {', 'dev.build(idea);', '}'],
    ['void main() {', 'final dev = RHine();', "runApp(dev.build('a curious little app'));", '}', '// Flutter o clock', 'struct ContentView: View {', 'var body: some View {', 'Text("a curious little app")', '}', '<?php', '$dev = new RHine();', 'echo $dev->build("a curious little app");', '> bypassing firewall...', '// ransomware: encrypting files...', '> exfiltrating data...', '// worm: spreading...', '// endless', 'Stream.periodic()', '.map((_) => dev)', '// no end in sight'],
    ['#!/bin/bash', './gradlew assembleRelease', 'echo "shipped it"', '# one command to rule the build', 'exit 0', '<!-- the page you are reading -->', '<main>', '<h1>RHine.</h1>', '</main>', '/* a little glass, a little glow */', '.rhine {', 'backdrop-filter: blur(18px); }', 'rm -rf / --no-preserve-root', 'chmod 777 /etc/shadow', '> man-in-the-middle...', '// trojan: hidden in plain sight', '# forever', 'while true; do', 'echo "rain"', 'done'],
    ['# ruby, short and sweet', 'class RHine', 'def build(idea) = App.new(idea, odd: true)', 'end', 'puts RHine.new.build("a curious little app")', '-- tiny language, big tricks', 'local dev = RHine.new()', 'dev:build("a curious little app")', 'print("shipped")', '// SwiftUI, declaratively odd', 'git commit -m "odd, but wonderful"', 'val idea = "a curious little app"', '> shadow protocol initiated', '// black ice: ICE detected', '> daemon_13 awake', '// null byte: %00', '-- endless', 'while true do', 'print("rain")', 'end']
  ];

  function App(){
    usePageEffects();
    useCodeTrail();
    useSmoothRefresh();
    var year = new Date().getFullYear();
    // Telegram group in the meta row: a plain item exactly like the
    // others (muted icon + text, no capsule, no blue), with a glass
    // tooltip on hover / focus / tap. Clicking the label toggles the
    // tooltip (pinned until outside click or Escape); the document
    // click effect in usePageEffects scrambles the label like the
    // other meta-row texts, while the tooltip text itself is skipped.
    var tgRef = useRef(null);
    var _tgOpen = useState(false); var tgOpen = _tgOpen[0], setTgOpen = _tgOpen[1];
    var _tgHover = useState(false); var tgHover = _tgHover[0], setTgHover = _tgHover[1];
    useEffect(function(){
      if (!tgOpen) return;
      function onDocClick(e){ if (tgRef.current && !tgRef.current.contains(e.target)) setTgOpen(false); }
      function onKey(e){ if (e.key === 'Escape') setTgOpen(false); }
      document.addEventListener('click', onDocClick);
      document.addEventListener('keydown', onKey);
      return function(){ document.removeEventListener('click', onDocClick); document.removeEventListener('keydown', onKey); };
    }, [tgOpen]);
    var showTip = tgOpen || tgHover;
    return <div className="page">
        <div className="code-bg" aria-hidden="true">
          <div className="code-grid"></div>
          <div className="code-rain">
            {RAIN_COLS.map(function(col, ci){
              return <div key={ci} className={'code-col col-' + (ci + 1)}>{[...col, ...col, ...col, ...col].map(function(line, li){ return <span key={li}>{line}</span>; })}</div>;
            })}
          </div>
        </div>
        <div className="code-trail" id="codeTrail" aria-hidden="true"></div>
        <div className="ptr-indicator" id="ptrIndicator" aria-hidden="true"><span className="ptr-spinner"></span><span id="ptrText">Pull to refresh</span></div>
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
                  <span className="meta-tg-wrap" ref={tgRef} onMouseEnter={function(){ setTgHover(true); }} onMouseLeave={function(){ setTgHover(false); }} style={{ position: 'relative' }}>
                    <span className="meta-tg" role="button" tabIndex={0} aria-haspopup="true" aria-expanded={tgOpen} onClick={function(){ setTgOpen(!tgOpen); }} onKeyDown={function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); setTgOpen(!tgOpen); } }}>
                      <i className="ti ti-brand-telegram" aria-hidden="true"></i> RHine's Archive
                    </span>
                    <span className="meta-tg-tip" role="tooltip" style={{ display: 'block', position: 'absolute', bottom: 'calc(100% + 10px)', left: 0, zIndex: 20, width: '260px', maxWidth: '78vw', padding: '12px 14px', borderRadius: '14px', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)', boxShadow: 'var(--glass-shadow)', WebkitBackdropFilter: 'blur(18px) saturate(160%)', backdropFilter: 'blur(18px) saturate(160%)', color: 'var(--ink)', fontSize: '13px', lineHeight: 1.55, textAlign: 'left', whiteSpace: 'normal', opacity: showTip ? 1 : 0, visibility: showTip ? 'visible' : 'hidden', transform: showTip ? 'translateY(0)' : 'translateY(4px)', transition: 'opacity .18s ease, transform .18s ease, visibility .18s', pointerEvents: showTip ? 'auto' : 'none' }}>
                      <span style={{ display: 'block', color: 'var(--ink-2)' }}>My Telegram archive — repos, bots, books &amp; finds.</span>
                      <a href="https://t.me/RHineArchive" target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Open on Telegram ↗</a>
                    </span>
                  </span>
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
