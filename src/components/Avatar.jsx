import { useRef } from 'react'
import { REDUCED } from '../data.js'


  function Avatar(){
    var frameRef = useRef(null);
    function pop(){
      if (REDUCED) return;
      var el = frameRef.current;
      if (!el) return;
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    }
    return <div className="avatar-frame" ref={frameRef} role="button" tabIndex="0" title="Pop!"
           aria-label="RHine's profile picture, Frieren from the anime Frieren — tap it and it pops forward"
           onClick={pop}
           onContextMenu={function(e){ e.preventDefault(); }}
           onKeyDown={function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pop(); } }}
           onAnimationEnd={function(){ if (frameRef.current) frameRef.current.classList.remove('pop'); }}>
        <img className="avatar" src="/avatar.jpg" alt="RHine's profile picture — Frieren, from the anime Frieren" width="128" height="128" draggable={false} />
      </div>;
  }


export default Avatar
