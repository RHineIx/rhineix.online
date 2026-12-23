import { useEffect } from 'react'
import { REDUCED } from '../data.js'

// Smooth refresh: a custom pull-to-refresh with a pill indicator, a
// fade-in on load (no white flash) and a fade-out before unload, so
// refreshing by pull, by the browser button or by a shortcut all
// feel the same — smooth, no flicker. Disabled entirely when the
// user prefers reduced motion.
function useSmoothRefresh(){
  useEffect(function(){
    var page = document.querySelector('.page');
    if (!page) return;
    if (REDUCED) return;
    var indicator = document.getElementById('ptrIndicator');
    var text = document.getElementById('ptrText');
    var startY = 0, pulling = false, pull = 0;

    function onBeforeUnload(){
      page.classList.add('leaving');
    }
    window.addEventListener('beforeunload', onBeforeUnload);

    function setIndicator(){
      if (!indicator) return;
      indicator.style.transform = 'translate(-50%, ' + (pull - 80) + 'px)';
      indicator.style.opacity = pull > 8 ? '1' : '0';
      indicator.classList.toggle('ready', pull >= 70);
      if (text) text.textContent = pull >= 70 ? 'Release to refresh' : 'Pull to refresh';
    }
    function onTouchStart(e){
      // While zoomed in, a one-finger drag pans the visual viewport;
      // it must never turn into a pull-to-refresh.
      if (window.visualViewport && window.visualViewport.scale > 1.01) return;
      if (window.scrollY > 0) return;
      if (e.target && e.target.closest && e.target.closest('.lang-marquee')) return;
      // One finger only — a second finger is a pinch, and the
      // preventDefault below must never fight the browser's zoom.
      if (!e.touches || e.touches.length !== 1) return;
      startY = e.touches[0].clientY; pulling = true; pull = 0;
    }
    function onTouchMove(e){
      if (!pulling) return;
      if (!e.touches || e.touches.length !== 1){ pulling = false; pull = 0; setIndicator(); return; }
      var dy = e.touches[0].clientY - startY;
      if (dy <= 0){ pull = 0; setIndicator(); return; }
      if (window.scrollY > 0){ pulling = false; pull = 0; setIndicator(); return; }
      e.preventDefault();
      pull = Math.min(dy * 0.5, 90);
      setIndicator();
    }
    function onTouchEnd(e){
      if (!pulling) return;
      // A finger is still down (pinch ending) — cancel, don't refresh.
      if (e && e.touches && e.touches.length > 0){ pulling = false; pull = 0; setIndicator(); return; }
      pulling = false;
      if (pull >= 70){
        if (indicator) indicator.classList.add('loading');
        if (text) text.textContent = 'Refreshing…';
        page.classList.add('leaving');
        setTimeout(function(){ window.location.reload(); }, 320);
      } else {
        pull = 0;
        if (indicator){
          indicator.style.transition = 'transform .35s cubic-bezier(.22,1,.36,1), opacity .25s ease';
          setIndicator();
          setTimeout(function(){ if (indicator) indicator.style.transition = ''; }, 400);
        }
      }
    }
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return function(){
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);
}

export default useSmoothRefresh
