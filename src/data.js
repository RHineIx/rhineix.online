// Shared data, constants and helpers for the site.
export const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const GLYPHS = '!<>-_\\/[]{}()=+*^?#01$%&;:@~|';


  export const SNIPPETS = [
    { file: 'RHine.kt', code: '// hello, world — the Kotlin way\nfun main() {\n    val dev = RHine()\n    dev.build("a curious little app")\n}', out: 'BUILD SUCCESSFUL — app installed on Android' },
    { file: 'rhine.py', code: '# a strange idea, neatly automated\nclass RHine:\n    def build(self, idea):\n        return App(idea, odd=True, wonderful=True)', out: '>>> a curious little app — a bit odd, a bit wonderful' },
    { file: 'main.cpp', code: '// low level, high curiosity\n#include <curiosity>\nint main() {\n    RHine dev;\n    return dev.ship(it_works);\n}', out: 'compiled in 0.42s — exit code 0' },
    { file: 'RHine.kt', code: '// Compose mode: on\n@Composable\nfun RHineApp() {\n    MaterialTheme {\n        Text("Made with care")\n    }\n}', out: 'preview rendered — looks good, ship it' },
    { file: 'Main.java', code: '// the classic, verbose and proud\npublic class Main {\n    public static void main(String[] args) {\n        new RHine().build("a curious little app");\n    }\n}', out: 'running on the JVM — BUILD SUCCESSFUL' },
    { file: 'rhine.dart', code: '// Flutter o\'clock\nvoid main() {\n  final dev = RHine();\n  runApp(dev.build(\'a curious little app\'));\n}', out: 'hot reload ready — app running on device' },
    { file: 'main.go', code: '// small, fast, no fuss\npackage main\n\nfunc main() {\n    dev := RHine{}\n    dev.Build("a curious little app")\n}', out: 'go run: shipped in 0.08s — nice and fast' },
    { file: 'main.rs', code: '// fearless concurrency, zero segfaults\nfn main() {\n    let dev = RHine::new();\n    dev.build("a curious little app");\n}', out: 'cargo build finished — borrow checker approves' },
    { file: 'rhine.ts', code: '// types on, bugs off\nconst dev = new RHine();\ndev.build(\'a curious little app\', { odd: true });', out: 'tsc: no errors — 0 problems found' },
    { file: 'run.sh', code: '#!/bin/bash\n# one command to rule the build\n./gradlew assembleRelease && echo "shipped it"', out: 'exit 0 — release build ready to ship' },
    { file: 'RHine.swift', code: '// SwiftUI, declaratively odd\nstruct ContentView: View {\n    var body: some View {\n        Text("a curious little app")\n    }\n}', out: 'preview updated — running on iPhone simulator' },
    { file: 'rhine.php', code: '<?php\n// the web\'s old faithful\n$dev = new RHine();\necho $dev->build("a curious little app");', out: '200 OK — page rendered in 12ms' },
    { file: 'rhine.js', code: '// runs everywhere, literally\ndocument.addEventListener("click", () => {\n  console.log("a curious little app");\n});', out: 'Console: a curious little app — no errors' },
    { file: 'index.html', code: '<!-- the page you are reading -->\n<main>\n  <h1>RHine.</h1>\n  <p>Android apps &amp; odd ideas</p>\n</main>', out: 'DOM ready — 0 console errors, all vibes' },
    { file: 'style.css', code: '/* a little glass, a little glow */\n.rhine {\n  backdrop-filter: blur(18px);\n  accent: #2ec4a6;\n}', out: 'stylesheet applied — looking sharp' },
    { file: 'query.sql', code: '-- find the good ideas\nSELECT idea FROM brain\nWHERE odd = 1 AND wonderful = 1\nORDER BY curiosity DESC;', out: '19 rows returned — all of them curious' },
    { file: 'main.c', code: '// close to the metal\n#include <stdio.h>\nint main(void) {\n    printf("a curious little app\\n");\n    return 0;\n}', out: 'compiled clean — no warnings, no leaks' },
    { file: 'rhine.rb', code: '# ruby, short and sweet\nclass RHine\n  def build(idea) = App.new(idea, odd: true)\nend\nputs RHine.new.build("a curious little app")', out: 'a curious little app — everything is an object' },
    { file: 'rhine.lua', code: '-- tiny language, big tricks\nlocal dev = RHine.new()\ndev:build("a curious little app")\nprint("shipped")', out: 'lua: shipped — embedded and happy' },
    { file: 'RHine.kt', code: '// coroutines: odd ideas, in parallel\nsuspend fun main() = coroutineScope {\n    val app = async { RHine().build("a curious little app") }\n    println(app.await())\n}', out: 'all coroutines finished — nothing leaked' }
  ];

  export const ROWS = [
    { dir: 1, speed: 30, items: [
      { icon: 'devicon-kotlin-plain colored', name: 'Kotlin', note: 'Android · Compose', tag: 'Primary' },
      { icon: 'devicon-java-plain colored', name: 'Java', note: 'Android · JVM' },
      { icon: 'devicon-python-plain colored', name: 'Python', note: 'Tools · automation' },
      { icon: 'devicon-cplusplus-plain colored', name: 'C++', note: 'Native · performance' },
      { icon: 'devicon-javascript-plain colored', name: 'JavaScript', note: 'The web' },
      { icon: 'devicon-typescript-plain colored', name: 'TypeScript', note: 'The web, typed' },
      { icon: 'devicon-dart-plain colored', name: 'Dart', note: 'Flutter apps' },
      { icon: 'devicon-swift-plain colored', name: 'Swift', note: 'iOS apps' },
      { icon: 'devicon-html5-plain colored', name: 'HTML', note: 'Structure' },
      { icon: 'devicon-css3-plain colored', name: 'CSS', note: 'Styling' }
    ]},
    { dir: -1, speed: 22, items: [
      { icon: 'devicon-go-plain colored', name: 'Go', note: 'Fast backends' },
      { icon: 'devicon-rust-original', name: 'Rust', note: 'Systems, safely' },
      { icon: 'devicon-c-plain colored', name: 'C', note: 'Low-level native' },
      { icon: 'devicon-php-plain colored', name: 'PHP', note: 'Web backends' },
      { icon: 'devicon-bash-plain colored', name: 'Bash / Shell', note: 'Terminal & scripts' },
      { icon: 'devicon-azuresqldatabase-plain colored', name: 'SQL', note: 'Databases' },
      { icon: 'devicon-ruby-plain colored', name: 'Ruby', note: 'Scripting' },
      { icon: 'devicon-lua-plain colored', name: 'Lua', note: 'Embedded scripts' },
      { icon: 'devicon-xml-plain colored', name: 'XML', note: 'Android layouts' }
    ]}
  ];

  

  export function esc(s){
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
  export function highlight(src){
    var s = esc(src);
    return s.replace(/(\/\/[^\n]*|#[^\n]*)|("[^"\n]*"|'[^'\n]*')|\b(fun|val|var|class|def|return|int|void|public|static|new|fn|let|mut|func|package|import|const|final)\b|\b(main|build|ship|RHineApp|MaterialTheme|Text|App|RHine|runApp|Build)(?=\s*\()/g,
      function(m, cm, str, kw, fn){
        if (cm) return '<span class="cm">' + cm + '</span>';
        if (str) return '<span class="str">' + str + '</span>';
        if (kw) return '<span class="kw">' + kw + '</span>';
        if (fn) return '<span class="fn">' + fn + '</span>';
        return m;
      });
  }
  