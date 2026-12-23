import { useEffect, useRef } from 'react'
import { ROWS, REDUCED } from '../data.js'


  function capEl(lang, key){
    return <span className="lang-cap" key={key}>
        <span className="cap-badge"><i className={lang.icon} aria-hidden="true"></i></span>
        <span className="cap-text"><span className="cap-name">{lang.name}</span><span className="cap-note">{lang.note}</span></span>
        {lang.tag && <span className="lang-tag">{lang.tag}</span>}
      </span>;
  }

  function LangMarquee(){
    var wrapRef = useRef(null);
    var trackRefs = useRef([]);
    var rowsRef = useRef([]);
    var dragRef = useRef({ dragging: false, hovering: false, lastX: 0, lastInteract: 0, speedFactor: 0, pointerId: null });

    function wrapPos(r){
      if (!r.half) return;
      while (r.pos <= -r.half) r.pos += r.half;
      while (r.pos > 0) r.pos -= r.half;
    }
    function renderRows(){
      rowsRef.current.forEach(function(r){ r.track.style.transform = 'translateX(' + r.pos + 'px)'; });
    }

    useEffect(function(){
      if (REDUCED) return;
      var rows = [];
      trackRefs.current.forEach(function(track, i){
        if (track) rows.push({ track: track, dir: ROWS[i].dir, speed: ROWS[i].speed, pos: 0, half: 0 });
      });
      rowsRef.current = rows;
      function measure(){ rows.forEach(function(r){ r.half = r.track.scrollWidth / 2; }); }
      measure();
      renderRows();
      window.addEventListener('resize', measure);
      window.addEventListener('load', measure);
      var raf = 0, lastT = performance.now();
      function frame(now){
        var dt = Math.min((now - lastT) / 1000, 0.05);
        lastT = now;
        // Hold still during a pinch so the browser scales a static
        // page instead of repainting the moving rows every frame.
        if (document.documentElement.classList.contains('is-zooming')){
          raf = requestAnimationFrame(frame);
          return;
        }
        var d = dragRef.current;
        // Resume almost immediately after the pointer leaves: 250ms,
        // down from 2000ms. speedFactor ramps the drift back up (and
        // eases it down while hovering / dragging) so the resume is
        // smooth instead of jumping straight to full speed.
        var active = !d.dragging && !d.hovering && now - d.lastInteract > 250;
        var target = active ? 1 : 0;
        d.speedFactor += (target - d.speedFactor) * Math.min(1, dt * 7);
        if (d.speedFactor > 0.01){
          rows.forEach(function(r){ r.pos -= r.dir * r.speed * d.speedFactor * dt; wrapPos(r); });
          renderRows();
        }
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      return function(){
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', measure);
        window.removeEventListener('load', measure);
      };
    }, []);

    function onPointerDown(e){
      if (REDUCED) return;
      // While zoomed in, dragging pans the visual viewport instead
      // of dragging the rows.
      if (window.visualViewport && window.visualViewport.scale > 1.01) return;
      var d = dragRef.current;
      // A second finger means a pinch, not a drag — hand the gesture
      // to the browser instead of fighting it.
      if (d.dragging || e.isPrimary === false){ endDrag(); return; }
      d.dragging = true; d.pointerId = e.pointerId; d.lastX = e.clientX; d.lastInteract = performance.now();
      if (wrapRef.current) wrapRef.current.classList.add('dragging');
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch(_){}
    }
    function onPointerMove(e){
      var d = dragRef.current;
      if (!d.dragging || e.pointerId !== d.pointerId) return;
      var dx = e.clientX - d.lastX;
      d.lastX = e.clientX; d.lastInteract = performance.now();
      rowsRef.current.forEach(function(r){ r.pos += dx; wrapPos(r); });
      renderRows();
    }
    function endDrag(e){
      var d = dragRef.current;
      if (e && d.pointerId !== null && e.pointerId !== d.pointerId) return;
      d.dragging = false; d.pointerId = null; d.lastInteract = performance.now();
      if (wrapRef.current) wrapRef.current.classList.remove('dragging');
    }

    return <div className={'lang-marquee' + (REDUCED ? ' static' : '')} id="langMarquee" ref={wrapRef}
           aria-label="Programming languages — an auto-scrolling list you can also drag"
           onPointerDown={onPointerDown} onPointerMove={onPointerMove}
           onPointerUp={endDrag} onPointerCancel={endDrag}
           onMouseEnter={function(){ dragRef.current.hovering = true; }}
           onMouseLeave={function(){ dragRef.current.hovering = false; dragRef.current.lastInteract = performance.now(); }}>
        {ROWS.map(function(row, ri){
          return <div className="mq-row" key={ri}>
            <div className="mq-track" ref={function(el){ trackRefs.current[ri] = el; }}>
              <div className="mq-set">{row.items.map(function(l, i){ return capEl(l, ri + 'a' + i); })}</div>
              <div className="mq-set" aria-hidden="true">{row.items.map(function(l, i){ return capEl(l, ri + 'b' + i); })}</div>
            </div>
          </div>;
        })}
      </div>;
  }

  export default LangMarquee
