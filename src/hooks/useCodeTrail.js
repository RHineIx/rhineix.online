import { useEffect } from 'react'

// Code trail behind the pointer: short code fragments spawn along the
// pointer path, spaced by distance travelled (not by time, so fast and
// slow moves are evenly dotted), drift a little and fade out in under
// a second. Light and fast: at most 20 live tokens. Decorative only,
// and disabled entirely when the user prefers reduced motion.
var TOKENS = [
  'fun main()', 'val dev = RHine()', 'dev.build(idea)', 'return dev.ship(it)',
  'const app = await build()', 'git commit -m "odd"', './gradlew assembleRelease',
  'SELECT * FROM ideas', 'print("curious")', '=>', '{ }', '</>', 'fun', 'val',
  'class RHine', 'npm run build', 'cargo build', 'go run', 'echo "shipped"',
  'if (odd) ship()'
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

    function onMove(e){ move(e.clientX, e.clientY); }
    function onTouch(e){ if (e.touches && e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY); }
    function onDown(e){ lastX = e.clientX; lastY = e.clientY; acc = 0; spawn(e.clientX, e.clientY, 0, 0, true); }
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
