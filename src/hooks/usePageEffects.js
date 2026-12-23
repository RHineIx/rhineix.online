import { useEffect } from 'react'
import { GLYPHS, REDUCED } from '../data.js'


  function usePageEffects(){
    useEffect(function(){
      // Pinch zoom: flag the page while two fingers are down, while
      // the visual viewport scale is changing (which also covers
      // double-tap zoom), and for as long as the page stays zoomed
      // in, so polish.css can hold every animation still. The design
      // itself is untouched — glass blur included — but with nothing
      // moving underneath it, the browser scales and pans the
      // already-drawn page instead of repainting blurred, animated
      // layers at every intermediate scale, which showed up on
      // device as ghosted, doubled frames. The flag clears half a
      // second after the scale is back to 1, once re-rastering at
      // the resting scale has settled.
      var root = document.documentElement;
      var pinchActive = false;
      var zoomEndTimer = 0;
      var lastViewportScale = window.visualViewport ? window.visualViewport.scale : 1;
      function isZoomedIn(){
        return window.visualViewport && Math.abs(window.visualViewport.scale - 1) > 0.01;
      }
      function scheduleZoomEnd(){
        window.clearTimeout(zoomEndTimer);
        if (pinchActive || isZoomedIn()) return;
        zoomEndTimer = window.setTimeout(function(){
          if (!pinchActive && !isZoomedIn()) root.classList.remove('is-zooming');
        }, 500);
      }
      function onZoomTouchStart(e){
        if (e.touches && e.touches.length > 1){
          pinchActive = true;
          window.clearTimeout(zoomEndTimer);
          root.classList.add('is-zooming');
        }
      }
      function onZoomTouchEnd(e){
        if (!e.touches || e.touches.length < 2){
          pinchActive = false;
          scheduleZoomEnd();
        }
      }
      function onVisualViewportResize(){
        var scale = window.visualViewport.scale;
        if (Math.abs(scale - lastViewportScale) < 0.001) return;
        lastViewportScale = scale;
        root.classList.add('is-zooming');
        scheduleZoomEnd();
      }
      if (isZoomedIn()) root.classList.add('is-zooming');
      window.addEventListener('touchstart', onZoomTouchStart, { passive: true });
      window.addEventListener('touchend', onZoomTouchEnd, { passive: true });
      window.addEventListener('touchcancel', onZoomTouchEnd, { passive: true });
      if (window.visualViewport) window.visualViewport.addEventListener('resize', onVisualViewportResize);

      // Gentle reveal for marked sections as they scroll into view
      var revealEls = document.querySelectorAll('[data-reveal]');
      if (!REDUCED && 'IntersectionObserver' in window && revealEls.length){
        revealEls.forEach(function(el){ el.classList.add('reveal'); });
        var io = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if (entry.isIntersecting){
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: .1 });
        revealEls.forEach(function(el){ io.observe(el); });
      }

      // Every text gently sharpens into view as it appears
      var textEls = document.querySelectorAll('[data-txt], .sec-head h2, .mq-hint, .foot > span');
      if (!REDUCED && 'IntersectionObserver' in window && textEls.length){
        textEls.forEach(function(el, i){
          el.classList.add('txt');
          el.style.transitionDelay = Math.min(i * 35, 350) + 'ms';
        });
        var tio = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if (entry.isIntersecting){
              var el = entry.target;
              el.classList.add('in');
              tio.unobserve(el);
              setTimeout(function(){
                el.classList.remove('txt', 'in');
                el.style.transitionDelay = '';
              }, 1100);
            }
          });
        }, { threshold: .12 });
        textEls.forEach(function(el){ tio.observe(el); });
      }

      // Soft teal glow — trails the pointer on desktop and the finger on
      // touch screens, and drifts slowly on its own when idle
      var glow = document.getElementById('pointerGlow');
      var glowRaf = 0;
      if (glow && !REDUCED){
        var tx = window.innerWidth / 2, ty = 150, x = tx, y = ty;
        var lastMove = 0, t0 = Date.now(), shown = false;
        var loop = function(){
          var now = Date.now();
          if (now - lastMove > 2600){
            var t = (now - t0) / 1000;
            tx = window.innerWidth * (0.5 + 0.34 * Math.sin(t * 0.32));
            ty = window.innerHeight * (0.34 + 0.24 * Math.sin(t * 0.23 + 1.4));
          }
          x += (tx - x) * .06;
          y += (ty - y) * .06;
          glow.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
          if (!shown){ glow.style.opacity = '1'; shown = true; }
          glowRaf = requestAnimationFrame(loop);
        };
        glowRaf = requestAnimationFrame(loop);
        var moveTo = function(cx, cy){ tx = cx; ty = cy; lastMove = Date.now(); };
        var onPointer = function(e){ moveTo(e.clientX, e.clientY); };
        var onTouch = function(e){ if (e.touches && e.touches[0]) moveTo(e.touches[0].clientX, e.touches[0].clientY); };
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('pointerdown', onPointer, { passive: true });
        window.addEventListener('touchstart', onTouch, { passive: true });
        window.addEventListener('touchmove', onTouch, { passive: true });
      }

      /* Click effect on the page's texts — letters scramble with code symbols
         while a small code line appears above the text, then it settles back.
         No glyphs fly out. The name button keeps its own separate effect. */
      var cleanupFx = function(){};
      if (!REDUCED){
        var LINES = [
          'val idea = "a curious little app"',
          'dev.build(idea) // shipped',
          'console.log("made with care")',
          'fun main() { RHine().run() }',
          'git commit -m "odd, but wonderful"',
          './gradlew assembleRelease',
          'SELECT * FROM ideas WHERE odd = 1;',
          'print("a bit odd, a bit wonderful")',
          'const app = await build(idea);',
          'return dev.ship(itWorks);'
        ];
        var lineIdx = 0;
        function showCodeLine(el){
          var rect = el.getBoundingClientRect();
          var line = document.createElement('div');
          line.className = 'fx-line';
          line.textContent = LINES[lineIdx % LINES.length];
          lineIdx++;
          document.body.appendChild(line);
          var lw = line.offsetWidth;
          var left = Math.min(Math.max(rect.left, 8), Math.max(window.innerWidth - lw - 8, 8));
          var top = rect.top - 34;
          if (top < 8) top = rect.bottom + 8;
          line.style.left = left + 'px';
          line.style.top = top + 'px';
          requestAnimationFrame(function(){ line.classList.add('show'); });
          setTimeout(function(){
            line.classList.remove('show');
            setTimeout(function(){ line.remove(); }, 220);
          }, 1150);
        }
        function collectTextNodes(el){
          var nodes = [];
          var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
          var n;
          while ((n = walker.nextNode())){
            if (n.nodeValue && n.nodeValue.trim()){
              // The Telegram tooltip lives inside the meta-row item, but
              // its text must never scramble with the label.
              if (n.parentElement && n.parentElement.closest && n.parentElement.closest('.meta-tg-tip')) continue;
              nodes.push(n);
            }
          }
          return nodes;
        }
        function scrambleEl(el){
          if (el.dataset.fxBusy) return;
          var nodes = collectTextNodes(el);
          if (!nodes.length) return;
          el.dataset.fxBusy = '1';
          var originals = nodes.map(function(n){ return n.nodeValue; });
          showCodeLine(el);
          var frames = 0, total = 12;
          var timer = setInterval(function(){
            frames++;
            nodes.forEach(function(node, idx){
              var orig = originals[idx];
              var len = Math.max(orig.length, 1);
              node.nodeValue = orig.split('').map(function(ch, ci){
                if (ch === ' ' || ch === '\n' || ch === '\t') return ch;
                var settleAt = (ci / len) * total * 0.7 + 2;
                return frames >= settleAt ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              }).join('');
            });
            if (frames >= total){
              clearInterval(timer);
              nodes.forEach(function(node, idx){ node.nodeValue = originals[idx]; });
              delete el.dataset.fxBusy;
            }
          }, 45);
        }
        // A real drag (e.g. pulling a language row) must not trigger the
        // effect; only a genuine tap/click counts
        var downX = 0, downY = 0, dragged = false;
        var onDown = function(e){ downX = e.clientX; downY = e.clientY; dragged = false; };
        var onMove = function(e){
          if (Math.abs(e.clientX - downX) > 7 || Math.abs(e.clientY - downY) > 7) dragged = true;
        };
        var onClick = function(e){
          if (dragged) return;
          if (!e.target.closest) return;
          if (e.target.closest('#nameBtn')) return;
          if (e.target.closest('a, button')) return;
          var el = e.target.closest('.lead, .meta-row > span, .sec-head h2, .lang-cap, .mq-hint, .foot > span');
          if (el) scrambleEl(el);
        };
        document.addEventListener('pointerdown', onDown, true);
        document.addEventListener('pointermove', onMove, true);
        document.addEventListener('click', onClick);
        cleanupFx = function(){
          document.removeEventListener('pointerdown', onDown, true);
          document.removeEventListener('pointermove', onMove, true);
          document.removeEventListener('click', onClick);
        };
      }

      return function(){
        window.clearTimeout(zoomEndTimer);
        root.classList.remove('is-zooming');
        window.removeEventListener('touchstart', onZoomTouchStart);
        window.removeEventListener('touchend', onZoomTouchEnd);
        window.removeEventListener('touchcancel', onZoomTouchEnd);
        if (window.visualViewport) window.visualViewport.removeEventListener('resize', onVisualViewportResize);
        if (glowRaf) cancelAnimationFrame(glowRaf);
        cleanupFx();
      };
    }, []);
  }

  
export default usePageEffects
