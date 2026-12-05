import { useState, useRef, useEffect } from 'react'
import { SNIPPETS, GLYPHS, REDUCED, highlight } from '../data.js'


  var NAME_CHARS = ['R','H','i','n','e','.'];

  function NameRunner(){
    var _letters = useState(NAME_CHARS.map(function(ch){ return { ch: ch, scr: false }; }));
    var letters = _letters[0], setLetters = _letters[1];
    // The terminal stays hidden until the name is clicked, on every
    // screen size — desktop included. It is not pre-filled with the
    // first snippet; the first click types RHine.kt from the start.
    var _open = useState(false); var open = _open[0], setOpen = _open[1];
    var _file = useState('RHine.kt'); var file = _file[0], setFile = _file[1];
    var _status = useState('ready'); var status = _status[0], setStatus = _status[1];
    var _statusRun = useState(false); var statusRun = _statusRun[0], setStatusRun = _statusRun[1];
    var _typed = useState(''); var typed = _typed[0], setTyped = _typed[1];
    var _finalHtml = useState(null); var finalHtml = _finalHtml[0], setFinalHtml = _finalHtml[1];
    var _output = useState(''); var output = _output[0], setOutput = _output[1];
    var _caret = useState(true); var caret = _caret[0], setCaret = _caret[1];
    var runningRef = useRef(false);
    var stepRef = useRef(0);

    // On desktop the hero is a three-column split only while the
    // terminal exists. When it is closed, collapse it to two columns
    // so the text is not squeezed into the middle with an empty
    // column on the right. Below 1024px the stylesheet rules apply
    // untouched.
    useEffect(function(){
      var grid = document.querySelector('.hero-grid');
      if (!grid) return;
      function apply(){
        if (!window.matchMedia('(min-width:1024px)').matches){ grid.style.gridTemplateColumns = ''; return; }
        grid.style.gridTemplateColumns = open ? '160px minmax(0,1.2fr) minmax(0,1fr)' : '160px minmax(0,1fr)';
      }
      apply();
      var mq = window.matchMedia('(min-width:1024px)');
      if (mq.addEventListener) mq.addEventListener('change', apply);
      else mq.addListener(apply);
      return function(){
        grid.style.gridTemplateColumns = '';
        if (mq.removeEventListener) mq.removeEventListener('change', apply);
        else mq.removeListener(apply);
      };
    }, [open]);

    function scrambleLetters(done){
      if (REDUCED){ done(); return; }
      var frames = 0, total = 14;
      var timer = setInterval(function(){
        frames++;
        setLetters(NAME_CHARS.map(function(ch, idx){
          var settleAt = 4 + idx * 2;
          if (frames >= settleAt) return { ch: ch, scr: false };
          return { ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], scr: true };
        }));
        if (frames >= total){
          clearInterval(timer);
          setLetters(NAME_CHARS.map(function(ch){ return { ch: ch, scr: false }; }));
          done();
        }
      }, 45);
    }

    function finish(snippet){
      setTimeout(function(){
        setStatus('✓ done');
        setStatusRun(false);
        setOutput(snippet.out);
        setCaret(false);
        runningRef.current = false;
      }, REDUCED ? 0 : 220);
    }

    function typeCode(snippet){
      setFinalHtml(null);
      setTyped('');
      if (REDUCED){
        setFinalHtml(highlight(snippet.code));
        finish(snippet);
        return;
      }
      var plain = snippet.code, i = 0;
      var timer = setInterval(function(){
        i += 2 + Math.floor(Math.random() * 3);
        if (i >= plain.length){
          clearInterval(timer);
          setFinalHtml(highlight(plain));
          finish(snippet);
          return;
        }
        setTyped(plain.slice(0, i));
      }, 24);
    }

    function run(){
      if (runningRef.current) return;
      runningRef.current = true;
      var snippet = SNIPPETS[stepRef.current % SNIPPETS.length];
      stepRef.current++;
      setOpen(true);
      setFile(snippet.file);
      setStatus('compiling…');
      setStatusRun(true);
      setOutput('');
      setCaret(true);
      setFinalHtml(null);
      setTyped('');
      scrambleLetters(function(){ typeCode(snippet); });
    }

    return <>
        <div className="name-wrap" data-txt="">
          <h1>
            <button type="button" className="name-btn" id="nameBtn" onClick={run}
                    aria-label="RHine. — click to run the code" title="Click to run">
              <span className="name-prompt" aria-hidden="true">{'>_'}</span>
              <span className="name-text" aria-hidden="true">{letters.map(function(l, i){
                return <span key={i} className={'ltr' + (l.scr ? ' scrambling' : '') + (l.ch === '.' ? ' period' : '')}>{l.ch}</span>;
              })}</span>
              <span className="name-cursor" aria-hidden="true"></span>
            </button>
          </h1>
          <span className="name-hint" aria-hidden="true"><i className="ti ti-pointer"></i> click to run</span>
        </div>
        {open &&
        <div className="code-window" aria-live="polite">
          <div className="code-head">
            <span className="win-dot win-r"></span><span className="win-dot win-y"></span><span className="win-dot win-g"></span>
            <span className="code-file">{file}</span>
            <span className={'code-status' + (statusRun ? ' running' : '')}>{status}</span>
          </div>
          <pre className="code-body">{finalHtml !== null
            ? <code dangerouslySetInnerHTML={{ __html: finalHtml }}></code>
            : <code>{typed}</code>}{caret && <span className="code-caret"></span>}</pre>
          {output && <div className="code-output show"><i className="ti ti-circle-check" aria-hidden="true"></i><span>{output}</span></div>}
        </div>}
      </>;
  }


export default NameRunner
