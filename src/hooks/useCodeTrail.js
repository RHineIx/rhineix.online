import { useEffect } from 'react'

// Code trail behind the pointer: short code fragments spawn along the
// pointer path, spaced by distance travelled (not by time, so fast and
// slow moves are evenly dotted), drift a little and fade out in under
// a second. Plain text only — no chip or background. The trail layer
// sits below the content, so tokens show only on the site background.
// Light and fast: at most 20 live tokens. Decorative only, and
// disabled entirely when the user prefers reduced motion.
var TOKENS = [
  'fun main()', 'val dev = RHine()', 'dev.build(idea)', 'return dev.ship(it)',
  'const app = await build()', 'git commit -m "odd"', './gradlew assembleRelease',
  'SELECT * FROM ideas', 'print("curious")', '=>', '{ }', '</>', 'fun', 'val',
  'class RHine', 'npm run build', 'cargo build', 'go run', 'echo "shipped"',
  'if (odd) ship()', 'val idea = "app"', 'dev.run()', 'Text("Made with care")',
  '@Composable', 'suspend fun main()', 'public static void main',
  'new RHine().build(idea)', '#include <curiosity>', 'printf("app")',
  'def build(self, idea):', 'return App(idea, odd=True)', 'package main',
  'dev := RHine{}', 'const dev = new RHine()', 'console.log("curious")',
  'tsc: no errors', 'fn main()', 'let dev = RHine::new()', 'WHERE odd = 1',
  'ORDER BY curiosity', 'void main()', 'runApp(dev.build())',
  'struct ContentView', '<?php', '$dev->build()', 'exit 0',
  'backdrop-filter: blur(18px)', '<h1>RHine.</h1>', 'def build(idea)',
  'local dev = RHine.new()', 'print("shipped")', '01', '&&', '::', '->', '...',
  "' OR 1=1 --", '<script>alert(1)</script>', '0xDEADBEEF', '> ROOT ACCESS',
  'rm -rf /', '// buffer overflow', '> bypassing firewall...', '0x41414141',
  'CVE-2021-44228', '> ACCESS GRANTED', '// rootkit loaded', '// [REDACTED]'
];

function useCodeTrail(){
  useEffect(function(){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var container = document.getElementById('codeTrail');
    if (!container) return;
    var idx = 0, lastX = null, lastY = null, acc = 0;

    function spawn(x, y, ux, uy, burst){
      var n = burst ? 3 : 1, i;
      for (i = 0; i < n; i++){
        if (container.childElementCount > 20) container.removeChild(container.firstChild);
        var el = document.createElement('div');
        el.className = 'code-token' + (Math.random() < 0.3 ? ' alt' : '');
        el.textContent = TOKENS[idx % TOKENS.length]; idx++;
        var ox = burst ? (Math.random() * 36 - 18) : 0;
        var oy = burst ? (Math.random() * 20 - 10) : 0;
        el.style.left = (x + ox) + 'px';
        el.style.top = (y + oy) + 'px';
        el.style.setProperty('--rot', (Math.random() * 16 - 8).toFixed(1) + 'deg');
        el.style.setProperty('--dx', ((ux || 0) * 18).toFixed(0) + 'px');
        el.style.setProperty('--dy', (((uy || 0) * 18) - 30).toFixed(0) + 'px');
        container.appendChild(el);
        setTimeout(function(){ el.remove(); }, 900);
      }
    }

    function move(x, y){
      // No tokens while pinching — they would repaint under the zoom.
      if (document.documentElement.classList.contains('is-zooming')){ lastX = x; lastY = y; acc = 0; return; }
      if (lastX === null){ lastX = x; lastY = y; return; }
      var dx = x - lastX, dy = y - lastY;
      var d = Math.sqrt(dx * dx + dy * dy);
      acc += d;
      lastX = x; lastY = y;
      if (acc >= 42){
        spawn(x, y, dx / (d || 1), dy / (d || 1), false);
        acc = 0;
      }
    }

    function onMove(e){ if (e.isPrimary === false) return; move(e.clientX, e.clientY); }
    function onTouch(e){ if (e.touches && e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY); }
    function onDown(e){
      if (e.isPrimary === false || document.documentElement.classList.contains('is-zooming')) return;
      lastX = e.clientX; lastY = e.clientY; acc = 0; spawn(e.clientX, e.clientY, 0, 0, true);
    }
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return function(){
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('pointerdown', onDown);
      container.innerHTML = '';
    };
  }, []);
}

export default useCodeTrail
