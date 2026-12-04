import { useRef } from 'react'
import { REDUCED } from '../data.js'


  function Avatar(){
    var frameRef = useRef(null);
    function boing(){
      if (REDUCED) return;
      var el = frameRef.current;
      if (!el) return;
      el.classList.remove('boing');
      void el.offsetWidth;
      el.classList.add('boing');
    }
    return <div className="avatar-frame" ref={frameRef} role="button" tabIndex="0" title="Boing!"
           aria-label="RHine's profile picture — tap it for a springy surprise"
           onClick={boing}
           onKeyDown={function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); boing(); } }}
           onAnimationEnd={function(){ if (frameRef.current) frameRef.current.classList.remove('boing'); }}>
        <img className="avatar" src="/avatar.jpg" alt="RHine's profile picture — a chibi elf character in a fisheye hallway" width="128" height="128" draggable={false} />
      </div>;
  }

  
export default Avatar
