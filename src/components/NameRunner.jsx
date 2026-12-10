import { useState, useRef } from 'react'
import { SNIPPETS, GLYPHS, REDUCED, highlight } from '../data.js'


  var NAME_CHARS = ['R','H','i','n','e','.'];

  function NameRunner(){
    var _letters = useState(NAME_CHARS.map(function(ch){ return { ch: ch, scr: false }; }));
    var letters = _letters[0], setLetters = _letters[1];
    // The terminal stays hidden until the name is clicked, on every
    // screen size — desktop included. It is not pre-filled with the
    // first snippet; the first click types RHine.kt from the start.
    // The hero expansion is handled in polish.css: the desktop grid
    // keeps three tracks, the third at 0fr until .code-window exists,
    // so the change animates instead of snapping.
    var _open = useState(false); var open = _open[0], setOpen = _open[1];
    // The terminal hint: the blinking >_ before the name is shown
    // only until the first click, then it disappears for good. The
    // "click to run" note stays, but its text changes after the first
    // click to "click to run again", so it keeps showing that clicking
    // the name runs the next snippet. The blink reuses the cursorBlink
    // keyframes from index.css, so prefers-reduced-motion still turns
    // it off.
    var _ran = useState(false); var hasRun = _ran[0], setHasRun = _ran[1];
    var _file = useState('RHine.kt'); var file = _file[0], setFile = _file[1];
    var _status = useState('ready'); var status = _status[0], setStatus = _status[1];
    var _statusRun = useState(false); var statusRun = _statusRun[0], setStatusRun = _statusRun[1];
    var _typed = useState(''); var typed = _typed[0], setTyped = _typed[1];
    var _finalHtml = useState(null); var finalHtml = _finalHtml[0], setFinalHtml = _finalHtml[1];
    var _output = useState(''); var output = _output[0], setOutput = _output[1];
    var _caret = useState(true); var caret = _caret[0], setCaret = _caret[1];
    var runningRef = useRef(false);
    var stepRef = useRef(0);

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
      setHasRun(true);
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
              {!hasRun && <span className="name-prompt" aria-hidden="true" style={{ animation: 'cursorBlink 1.1s steps(1) infinite' }}>{'>_'}</span>}
              <span className="name-text" aria-hidden="true">{letters.map(function(l, i){
                return <span key={i} className={'ltr' + (l.scr ? ' scrambling' : '') + (l.ch === '.' ? ' period' : '')}>{l.ch}</span>;
              })}</span>
              <span className="name-cursor" aria-hidden="true"></span>
            </button>
          </h1>
          <span className="name-hint" aria-hidden="true"><i className="ti ti-pointer"></i> {hasRun ? 'click to run again' : 'click to run'}</span>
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
