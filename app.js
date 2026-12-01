{
const A = window.AULAS || [];
const app = document.getElementById('app');
const KEY = 'trilha-duda-v1';
let S = {a:{}, best:{}};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} if (window.CONTA) window.CONTA.sync(); };
const st = n => (S.a[n] = S.a[n] || {r:{}, d:{}, f:{}, c:{}});
const L = 'ABCDE';

/* ---------- util ---------- */
function rng(seed){ let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function shuffle(arr, r){ const a = arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const norm = v => String(v).toLowerCase().replace(/r\$|\s|\./g,'');
function confetti(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.getElementById('conf'); const cols=['#ff6b4a','#0f9a95','#ffc23d','#8b5cf6'];
  for(let i=0;i<40;i++){ const e=document.createElement('i'); e.style.left=Math.random()*100+'vw'; e.style.background=cols[i%4]; e.style.animationDelay=Math.random()*.4+'s'; c.appendChild(e); setTimeout(()=>e.remove(),2200); }
}
let voices = [];
function loadVoices(){ try { voices = speechSynthesis.getVoices(); } catch(e) {} }
try { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; } catch(e) {}
function speak(text, onend){
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR'; u.rate = 0.97;
    const v = voices.find(v => /pt[-_]BR/i.test(v.lang)) || voices.find(v => /^pt/i.test(v.lang));
    if (v) u.voice = v;
    if (onend) u.onend = onend;
    speechSynthesis.speak(u); return true;
  } catch(e) { return false; }
}
function hush(){ try { speechSynthesis.cancel(); } catch(e) {} }

/* ---------- scoring ---------- */
function allQ(a){
  const out = [];
  a.mat.qs.forEach((q,i)=>out.push(['m'+i,q,'Matemática · '+a.mat.tema]));
  out.push(['dz0',a.desafio,'Desafio do dia']);
  if (a.miss) a.miss.qs.forEach((q,i)=>out.push(['x'+i,q,'Missão Surpresa · '+a.miss.tema]));
  const p = a.port || a.red;
  p.qs.forEach((q,i)=>out.push(['p'+i,q,(a.port?'Português · ':'Redação · ')+p.tema]));
  revPool(a.n).forEach((x,i)=>out.push(['rv'+i,x.q,'Revisão · '+x.tema]));
  return out;
}
function points(n){ const r = st(n).r; return Object.values(r).reduce((s,x)=>s+(x.p||0),0); }
function stats(n){
  const a = A[n-1], r = st(n).r, qs = allQ(a);
  const ans = qs.filter(([k])=>r[k]); const first = ans.filter(([k])=>r[k].t===1 && r[k].ok);
  return {tot:qs.length, ans:ans.length, first:first.length, wrong:ans.filter(([k])=>!(r[k].t===1&&r[k].ok))};
}
function starsOf(n){
  const s = stats(n), sd = st(n).d; if (!sd.fim) return 0;
  const p = s.first / s.tot; return p >= .9 ? 3 : p >= .7 ? 2 : 1;
}
const starHTML = k => '<span class="stars">'+[1,2,3].map(i=>i<=k?'★':'<span class="off">★</span>').join('')+'</span>';

/* ---------- review pool ---------- */
function revPool(n){
  if (n < 2) return [];
  const pool = [];
  A.slice(0, n-1).forEach(a => a.mat.qs.forEach(q => pool.push({q, tema:'Aula '+a.n+' · '+a.mat.tema})));
  return shuffle(pool, rng(n*7)).slice(0,3);
}

/* ---------- warm-up generator ---------- */
function warm(n){
  const r = rng(n*13+5), out = [];
  for(let i=0;i<6;i++){
    const t = i % 3;
    if (t===0){ const x=2+Math.floor(r()*8), y=3+Math.floor(r()*7); out.push({type:'num', q:x+' × '+y+' = ?', a:[String(x*y)], h:'Tabuada do '+x+'.', e:x+' × '+y+' = '+(x*y)}); }
    else if (t===1){ const x=20+Math.floor(r()*70), y=10+Math.floor(r()*40); out.push({type:'num', q:x+' + '+y+' = ?', a:[String(x+y)], h:'Some as dezenas, depois as unidades.', e:x+' + '+y+' = '+(x+y)}); }
    else { const y=2+Math.floor(r()*8), z=2+Math.floor(r()*8); out.push({type:'num', q:(y*z)+' ÷ '+y+' = ?', a:[String(z)], h:'Que número vezes '+y+' dá '+(y*z)+'?', e:(y*z)+' ÷ '+y+' = '+z}); }
  }
  return out;
}

/* ---------- question widget ---------- */
function qHTML(q, key, num){
  let body = '';
  if (q.type === 'mc') body = '<div class="opts">'+q.o.map((o,i)=>'<button data-i="'+i+'"><span class="l">'+L[i]+')</span>'+o+'</button>').join('')+'</div>';
  else if (q.type === 'num') body = '<div class="numrow"><input inputmode="numeric" autocomplete="off" aria-label="Resposta"><button class="btn2 go">Verificar</button></div>';
  else body = '<div class="ord ans" aria-label="Sua ordem"></div><div class="ord src"></div><div class="numrow"><button class="ghost clr">Limpar</button></div>';
  return '<div class="q" data-k="'+key+'"><div class="qt"><span class="qn">'+num+'</span>'+q.q+'</div>'+body+'<div class="fb"></div></div>';
}
function bindQ(el, q, n, key, onDone){
  const rec = st(n).r[key];
  const fb = el.querySelector('.fb');
  let tries = 0;
  const show = (cls, html) => { fb.className = 'fb show '+cls; fb.innerHTML = html; };
  const finish = (ok, restored) => {
    const p = ok ? (tries===1?10:5) : 0;
    st(n).r[key] = {ok, t:tries, p}; save();
    if (!restored && window.CONTA) window.CONTA.ev({ty:'q', aula:n, k:key, ok, t:tries, q:String(q.q).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,160)});
    show(ok?'good':'bad', (ok?(tries===1?'<b>Acertou de primeira! +10 pts · +2 blocos</b> ':'<b>Boa, acertou! +5 pts · +1 bloco</b> '):'<b>Resposta certa:</b> ')+q.e);
    lock(); onDone && onDone(); window.__after && window.__after();
  };
  const lock = () => el.querySelectorAll('button,input').forEach(b=>b.disabled=true);
  const miss = () => {
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
    if (tries >= 2) finish(false); else show('hint','<b>Quase! Dica:</b> '+q.h+' Tente de novo.');
  };
  if (q.type === 'mc'){
    const bs = el.querySelectorAll('.opts button');
    bs.forEach(b => b.onclick = () => {
      tries++; const i = +b.dataset.i;
      if (i === q.a){ b.classList.add('right'); finish(true); }
      else { b.classList.add('wrong'); b.disabled = true; if (tries>=2) bs[q.a].classList.add('right'); miss(); }
    });
    if (rec){ tries = rec.t; bs[q.a].classList.add('right'); finish(rec.ok, true); }
  } else if (q.type === 'num'){
    const inp = el.querySelector('input'), go = el.querySelector('.go');
    const check = () => {
      if (!inp.value.trim()) { inp.focus(); return; }
      tries++;
      if (q.a.map(norm).includes(norm(inp.value))) finish(true);
      else { if (tries>=2) inp.value += '  ✗'; miss(); if (tries<2){ inp.select(); } }
    };
    go.onclick = check; inp.onkeydown = e => { if (e.key==='Enter') check(); };
    if (rec){ tries = rec.t; inp.value = q.a[0]; finish(rec.ok, true); }
  } else {
    const src = el.querySelector('.src'), ans = el.querySelector('.ans');
    const items = shuffle(q.items, rng(key.length*31 + n*3 + q.items.length));
    const draw = (picked) => {
      ans.innerHTML = picked.map(t=>'<button>'+t+'</button>').join('');
      src.innerHTML = items.filter(t=>!picked.includes(t)).map(t=>'<button>'+t+'</button>').join('');
      src.querySelectorAll('button').forEach(b => b.onclick = () => {
        const p = picked.concat(b.textContent); draw(p);
        if (p.length === q.items.length){
          tries++;
          if (p.every((t,i)=>t===q.items[i])) finish(true);
          else { miss(); if (tries<2) setTimeout(()=>draw([]),900); else draw(q.items.slice()), lock(); }
        }
      });
    };
    el.querySelector('.clr').onclick = () => draw([]);
    if (rec){ tries = rec.t; draw(q.items.slice()); finish(rec.ok, true); } else draw([]);
  }
}
function qBlock(container, list, n, prefix, onAll, off){
  off = off || 0;
  container.innerHTML = list.map((q,i)=>qHTML(q, prefix+(i+off), i+1+off)).join('');
  const els = container.querySelectorAll('.q');
  const check = () => { if (list.every((q,i)=>st(n).r[prefix+(i+off)])) onAll && onAll(); };
  els.forEach((el,i)=>bindQ(el, list[i], n, prefix+(i+off), check));
}

/* ---------- video player ---------- */
function player(box, slides, n, doneKey, yt){
  let i = 0, playing = false, timer = null;
  box.innerHTML = '<div class="player"><div class="stage" aria-live="polite"></div><div class="cap"></div><div class="ctrl"><button class="btn play">▶ Assistir com voz</button><button class="ghost prev" aria-label="Anterior">◀</button><div class="dots">'+slides.map(()=>'<i></i>').join('')+'</div><button class="ghost next" aria-label="Próximo">▶</button></div></div>'+
    '<p class="note">Sem som? Leia a legenda e avance com ▶. <a href="https://www.youtube.com/results?search_query='+encodeURIComponent(yt)+'" target="_blank" rel="noopener">Ver vídeos extras no YouTube</a> (abre fora daqui, com o papai).</p>';
  const stage = box.querySelector('.stage'), cap = box.querySelector('.cap'), dots = box.querySelectorAll('.dots i'), pb = box.querySelector('.play');
  const seen = new Set();
  const render = () => {
    const s = slides[i];
    stage.innerHTML = '<div class="fade"><h3>'+s.t+'</h3><div class="vis">'+s.v+'</div></div>';
    cap.textContent = s.s; seen.add(i);
    dots.forEach((d,k)=>d.className = k===i?'on':(seen.has(k)?'seen':''));
    if (seen.size === slides.length && !st(n).d[doneKey]){ st(n).d[doneKey]=1; save(); refreshSteps(n); }
  };
  const stop = () => { playing=false; clearTimeout(timer); hush(); pb.textContent='▶ Assistir com voz'; };
  const advance = () => { if (!playing) return; if (i < slides.length-1){ i++; render(); say(); } else { stop(); pb.textContent='↺ Assistir de novo'; } };
  const say = () => {
    clearTimeout(timer);
    const ok = speak(slides[i].s, () => { timer = setTimeout(advance, 700); });
    if (!ok) timer = setTimeout(advance, Math.max(4000, slides[i].s.length*65));
  };
  pb.onclick = () => { if (playing) { stop(); return; } if (i===slides.length-1 && seen.size===slides.length) { i=0; render(); } playing=true; pb.textContent='⏸ Pausar'; say(); };
  box.querySelector('.prev').onclick = () => { stop(); if (i>0){ i--; render(); } };
  box.querySelector('.next').onclick = () => { stop(); if (i<slides.length-1){ i++; render(); } };
  render();
  return stop;
}

/* ---------- views ---------- */
let stopVideo = [];
function cleanup(){ stopVideo.forEach(f=>f()); stopVideo=[]; hush(); clearInterval(window.__pz); window.__after = null; }

function home(){
  cleanup(); app.onclick = null;
  const done = A.filter(a=>st(a.n).d.fim).length;
  const tot = A.reduce((s,a)=>s+points(a.n),0);
  const stars = A.reduce((s,a)=>s+starsOf(a.n),0);
  const next = (A.find(a=>!st(a.n).d.fim) || A[A.length-1]).n;
  app.innerHTML =
   (window.CONTA && window.CONTA.nome ? '<div class="ubar"><div class="wrap"><span>Olá, <b>'+String(window.CONTA.nome).replace(/[<>&]/g,'')+'</b>!</span><span id="syncst" class="note"></span><a href="#relatorio">Relatório do responsável</a><a href="#sair">Sair</a></div></div>' : '')+
   '<section class="hero"><div class="wrap"><h1>Trilha da Duda</h1><p>Rumo ao Colégio Militar de Manaus · Intensivo de férias, parte 1</p>'+
   '<div class="map" id="map"></div></div></section>'+
   '<div class="wrap"><div class="stats"><div class="stat"><b>'+done+'/'+A.length+'</b>aulas concluídas</div><div class="stat"><b>'+stars+'</b>estrelas</div><div class="stat"><b>'+tot+'</b>pontos</div></div>'+
   '<div class="row" style="justify-content:flex-start;margin:0 0 18px"><a class="btn" style="text-decoration:none;display:inline-block;padding:12px 22px;border-radius:14px" href="#aula-'+next+'">Continuar: Aula '+next+' →</a><a class="btn2" style="text-decoration:none;display:inline-block;padding:12px 22px;border-radius:14px" href="#ilha">Minha Ilha dos Blocos</a></div>'+
   '<div class="cards">'+A.map(a=>{
     const p = a.port ? 'Português: '+a.port.tema : 'Redação: '+a.red.tema;
     return '<a class="acard" href="#aula-'+a.n+'"><div class="n">AULA '+a.n+' · '+a.dia+'</div><h3>'+a.titulo+'</h3><div class="tg">Matemática: '+a.mat.tema+'<br>'+p+'</div><div style="margin-top:8px">'+(st(a.n).d.fim?starHTML(starsOf(a.n))+' <span class="pill">'+points(a.n)+' pts</span>':'<span class="pill">≈ 1h30</span>')+'</div></a>';
   }).join('')+'</div>'+
   '<section class="band"><h2>Para o papai</h2><p class="mut">O progresso fica salvo neste navegador. Copie o relatório e cole na conversa com o Claude para atualizar o arquivo de progresso.</p><button class="btn2" id="rep">Copiar relatório</button> <span id="repok" class="note"></span></section></div>';
  drawMap(next);
  document.getElementById('rep').onclick = () => {
    const t = report();
    try { navigator.clipboard.writeText(t).then(()=>document.getElementById('repok').textContent='Copiado!', ()=>fallbackCopy(t)); } catch(e){ fallbackCopy(t); }
  };
}
function fallbackCopy(t){
  const o = document.getElementById('repok');
  o.innerHTML = '<textarea style="width:100%;min-height:140px;margin-top:8px">'+t.replace(/</g,'&lt;')+'</textarea><br>Selecione e copie o texto acima.';
}
function report(){
  const lines = ['Relatório da Trilha da Duda — '+new Date().toLocaleDateString('pt-BR')];
  A.forEach(a => {
    if (!Object.keys(st(a.n).r).length) return;
    const s = stats(a.n);
    lines.push('', 'Aula '+a.n+' ('+a.titulo+'): '+(st(a.n).d.fim?'concluída':'em andamento')+' · '+points(a.n)+' pts · acertos de primeira '+s.first+'/'+s.tot);
    s.wrong.forEach(([k,q,t]) => lines.push('  - Errou/precisou de dica: ['+t+'] '+q.q.replace(/<[^>]+>/g,'')));
  });
  return lines.join('\n');
}
function drawMap(next){
  const box = document.getElementById('map');
  const draw = () => {
    const W = box.clientWidth || 800, vert = W < 560;
    const w = vert ? 340 : 1000, h = vert ? 860 : 330;
    const pts = A.map((a,i) => {
      if (vert){ const row=i; return [i%2? 230:110, 60+row*72]; }
      const row = i<5?0:1, col = i<5?i:9-i; return [190+col*170, row? 250:80];
    });
    const end = vert ? [170, 820] : [70, 250];
    let d = 'M'+pts[0][0]+' '+pts[0][1];
    for (let i=1;i<pts.length;i++){ const [x0,y0]=pts[i-1],[x1,y1]=pts[i]; const mx=(x0+x1)/2; d+=' C'+mx+' '+y0+' '+mx+' '+y1+' '+x1+' '+y1; }
    d += vert ? ' Q170 '+(end[1]-60)+' '+end[0]+' '+end[1] : ' L'+end[0]+' '+end[1];
    const castle = '<g transform="translate('+(end[0]-38)+','+(end[1]-60)+')"><rect x="6" y="22" width="64" height="44" rx="4" fill="#ffc23d"/><rect x="0" y="10" width="20" height="56" rx="3" fill="#ffd36b"/><rect x="56" y="10" width="20" height="56" rx="3" fill="#ffd36b"/><path d="M0 10h6v-6h8v6h6M56 10h6v-6h8v6h6" stroke="#ffd36b" stroke-width="0" fill="#ffd36b"/><rect x="30" y="44" width="16" height="22" rx="8" fill="#c94a2f"/><line x1="38" y1="22" x2="38" y2="-6" stroke="#fff" stroke-width="3"/><path d="M38 -6h20l-6 6 6 6h-20z" fill="#0f9a95"/><text x="38" y="38" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="13" fill="#7a4a00">CMM</text></g>';
    const stops = A.map((a,i)=>{
      const [x,y]=pts[i], done=st(a.n).d.fim, cur=a.n===next;
      return '<g class="stop" tabindex="0" role="link" aria-label="Aula '+a.n+': '+a.titulo+'" data-n="'+a.n+'"><circle class="c" cx="'+x+'" cy="'+y+'" r="'+(cur?30:26)+'" fill="'+(done?'#0f9a95':cur?'#fff':'#ffe1d8')+'" stroke="'+(cur?'#ffc23d':'#fff')+'" stroke-width="'+(cur?6:3)+'"/>'+
        '<text x="'+x+'" y="'+(y+8)+'" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="24" fill="'+(done?'#fff':'#c94a2f')+'">'+a.n+'</text>'+
        (done?'<text x="'+x+'" y="'+(y+50)+'" text-anchor="middle" font-size="16" fill="#ffc23d">'+'★'.repeat(starsOf(a.n))+'</text>':'')+'</g>';
    }).join('');
    box.innerHTML = '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Mapa da trilha com 10 aulas até o Colégio Militar"><path d="'+d+'" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 22"/>'+castle+stops+'</svg>';
    box.querySelectorAll('.stop').forEach(g => { const go=()=>location.hash='aula-'+g.dataset.n; g.onclick=go; g.onkeydown=e=>{ if(e.key==='Enter') go(); }; });
  };
  draw();
  if (window.__mapRO) window.__mapRO.disconnect();
  window.__mapRO = new ResizeObserver(() => { if (document.getElementById('map')) draw(); });
  window.__mapRO.observe(box);
}

const STEPS = [['s1','Aquecer'],['s2','Vídeo'],['s3','Treino 1'],['s8','Surpresa'],['s4','Pausa'],['s5','Leitura'],['s9','Treino 2'],['s6','Revisão'],['s7','Fim']];
function refreshSteps(n){
  const d = st(n).d;
  document.querySelectorAll('.steps a').forEach(a => a.classList.toggle('done', !!d[a.dataset.s]));
  document.querySelectorAll('.sec').forEach(s => s.classList.toggle('done', !!d[s.id]));
  const p = document.getElementById('pts'); if (p) p.textContent = points(n)+' pts';
}
function markDone(n, id, party){ if (!st(n).d[id]){ st(n).d[id]=1; save(); if (window.CONTA) window.CONTA.ev({ty:'etapa', aula:n, id}); if (party) confetti(); } refreshSteps(n); }

function aula(n){
  cleanup();
  const a = A[n-1]; if (!a) return home();
  const isRed = !a.port, p = a.port || a.red;
  const sec = (id, ic, title, sub, inner) => '<section class="sec" id="'+id+'"><header><div class="ic">'+ic+'</div><div><h2>'+title+'</h2><small>'+sub+'</small></div></header>'+inner+'</section>';
  const steps = STEPS.map(([id,t])=>'<a href="#aula-'+n+'" data-s="'+id+'">'+(id==='s5'&&isRed?'Redação':t)+'</a>').join('');
  app.innerHTML =
   '<div class="top"><div class="wrap"><a href="#inicio" class="ghost" style="text-decoration:none;padding:8px 12px;border-radius:12px;border:2px solid var(--line)">← Trilha</a><div class="ttl">Aula '+n+' · '+a.titulo+'</div><span class="pts" id="pts"></span></div><nav class="steps">'+steps+'</nav></div>'+
   '<section class="ahead"><div class="wrap"><div class="pill" style="background:rgba(255,255,255,.2);color:#fff">AULA '+n+' DE '+A.length+' · '+a.dia+' · ≈ 1h30</div><h1 style="margin-top:10px">'+a.titulo+'</h1><div class="chips" style="justify-content:flex-start"><span>Matemática: '+a.mat.tema+'</span><span>'+(isRed?'Redação: ':'Português: ')+p.tema+'</span></div></div></section>'+
   '<div class="wrap">'+
   sec('s1','1','Aquecimento','10 min · tabuada rápida + desafio do dia','<p class="mut">Responda rapidinho, de cabeça!</p><div id="w"></div><h3 style="margin-top:18px">Desafio do dia</h3><div id="dz"></div>')+
   sec('s2','2','Videoaula: '+a.mat.tema,'aperte ▶ e escute a explicação','<div id="v1"></div>')+
   sec('s3','3','Treino 1: '+a.mat.tema,'15 min · 2 chances por questão, com dica','<div id="mq"></div>')+
   sec('s8','4','Missão Surpresa: '+a.miss.tema,'15 min · um assunto diferente para dar uma variada!','<div class="dica">'+a.miss.intro+'</div><div class="chips">'+a.miss.vis+'</div><div id="xq"></div>')+
   sec('s4','5','Pausa','10 min · água, alongamento, sem tela','<div class="pausa"><div class="clock" id="clk">10:00</div><div class="row"><button class="btn2" id="pz">Começar a pausa</button><button class="ghost" id="pzok">Voltei!</button></div><p class="note">Ideias: beba água, faça 10 polichinelos, olhe pela janela e descanse os olhos.</p></div>')+
   (isRed
     ? sec('s5','6','Oficina de Redação: '+p.tema,'45 min · vídeo, quiz e missão no caderno','<div id="v2"></div><h3 style="margin-top:18px">Quiz rápido</h3><div id="pq"></div><h3 style="margin-top:18px">'+p.missao.titulo+'</h3>'+p.missao.html+'<div class="fields">'+p.missao.campos.map((c,i)=>'<label for="f'+i+'">'+c+'</label><textarea id="f'+i+'" data-i="'+i+'"></textarea>').join('')+'</div><h3 style="margin-top:18px">Antes de terminar, confira:</h3><div class="check">'+p.missao.checklist.map((c,i)=>'<label><input type="checkbox" data-i="'+i+'">'+c+'</label>').join('')+'</div>')
     : sec('s5','6','Leitura: '+p.tema,'25 min · leia, escute e responda','<div class="dica">'+p.dica+'</div><div class="texto">'+(p.texto.img?'<img class="ilu" src="'+p.texto.img+'" alt="Ilustração do texto" onerror="this.remove()">':'')+'<div class="tp">'+p.texto.tipo.toUpperCase()+'</div><h3>'+p.texto.titulo+'</h3>'+(p.texto.paras?p.texto.paras.map((t,i)=>'<p><span class="pn">§'+(i+1)+'</span>'+t+'</p>').join(''):p.texto.html)+'<div class="row" style="justify-content:flex-start"><button class="ghost" id="ouvir">🔊 Ouvir o texto</button></div></div><div id="pq"></div>'))+
   sec('s9','8','Treino 2: de volta a '+a.mat.tema.toLowerCase(),'15 min · agora as questões mais difíceis','<div id="mq2"></div>')+
   sec('s6','9','Revisão relâmpago','10 min · questões de aulas anteriores','<div id="rv"></div>')+
   sec('s7','10','Fim da aula','veja como você foi','<div id="fim" class="end"></div>')+
   '</div>';

  // 1 aquecimento
  const W = warm(n);
  qBlock(document.getElementById('w'), W, n, 'w', ()=>{});
  qBlock(document.getElementById('dz'), [a.desafio], n, 'dz', ()=>{});
  const s1 = () => { if (W.every((q,i)=>st(n).r['w'+i]) && st(n).r['dz0']) markDone(n,'s1',true); };
  s1();
  // 2 video
  stopVideo.push(player(document.getElementById('v1'), a.mat.slides, n, 's2', a.mat.yt));
  const addVideo = (boxId, src, doneKey) => { if (!src) return; const box = document.getElementById(boxId); const w = document.createElement('div'); w.className='vwrap';
    w.innerHTML = '<video controls playsinline preload="metadata" src="'+src+'#t=1.5"></video><details class="alt"><summary>Prefere a explicação em telas, passo a passo? Toque aqui</summary></details>';
    const v = w.querySelector('video'), det = w.querySelector('details');
    v.onerror = () => { w.replaceWith(box); }; v.onplay = () => { stopVideo.forEach(f=>f()); };
    v.onended = () => { if (!st(n).d[doneKey]){ markDone(n, doneKey, true); } };
    box.parentNode.insertBefore(w, box); det.appendChild(box); };
  addVideo('v1', a.mat.video, 's2');
  // 3 treino
  const half = Math.ceil(a.mat.qs.length/2);
  qBlock(document.getElementById('mq'), a.mat.qs.slice(0,half), n, 'm', ()=>markDone(n,'s3',true), 0);
  qBlock(document.getElementById('mq2'), a.mat.qs.slice(half), n, 'm', ()=>markDone(n,'s9',true), half);
  qBlock(document.getElementById('xq'), a.miss.qs, n, 'x', ()=>markDone(n,'s8',true), 0);
  // 4 pausa
  let left = 600;
  document.getElementById('pz').onclick = () => {
    clearInterval(window.__pz); left = 600;
    window.__pz = setInterval(()=>{ left--; const c=document.getElementById('clk'); if(!c){clearInterval(window.__pz);return;} c.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'); if(left<=0){ clearInterval(window.__pz); c.textContent='Hora de voltar!'; } },1000);
  };
  document.getElementById('pzok').onclick = () => { clearInterval(window.__pz); markDone(n,'s4',false); document.getElementById('s5').scrollIntoView({behavior:'smooth'}); };
  // 5 port / red
  if (isRed){
    stopVideo.push(player(document.getElementById('v2'), p.slides, n, 's5v', p.yt));
    addVideo('v2', p.video, 's5v');
    const red5 = () => { const c=[...document.querySelectorAll('.check input')]; if (c.every(x=>x.checked) && p.qs.every((q,i)=>st(n).r['p'+i])) markDone(n,'s5',true); };
    qBlock(document.getElementById('pq'), p.qs, n, 'p', red5);
    document.querySelectorAll('.fields textarea').forEach(t => { t.value = st(n).f[t.dataset.i] || ''; t.oninput = () => { st(n).f[t.dataset.i] = t.value; save(); }; });
    document.querySelectorAll('.check input').forEach(c => { c.checked = !!st(n).c[c.dataset.i]; c.onchange = () => { st(n).c[c.dataset.i] = c.checked; save(); red5(); }; });
  } else {
    qBlock(document.getElementById('pq'), p.qs, n, 'p', ()=>markDone(n,'s5',true));
    let reading = false;
    const ob = document.getElementById('ouvir');
    ob.onclick = () => {
      if (reading){ hush(); reading=false; ob.textContent='🔊 Ouvir o texto'; return; }
      const txt = p.texto.titulo+'. '+(p.texto.paras ? p.texto.paras.join(' ') : p.texto.html.replace(/<[^>]+>/g,' '));
      if (speak(txt, ()=>{ reading=false; ob.textContent='🔊 Ouvir o texto'; })){ reading=true; ob.textContent='⏹ Parar'; }
    };
  }
  // 6 revisão
  const RV = revPool(n).map(x=>x.q);
  if (!RV.length){ document.getElementById('rv').innerHTML='<p class="mut">A revisão começa na Aula 2, com questões que você já fez. Hoje esta etapa está liberada!</p><button class="btn2" id="rvok">Ok, entendi</button>'; document.getElementById('rvok').onclick=()=>markDone(n,'s6',false); }
  else qBlock(document.getElementById('rv'), RV, n, 'rv', ()=>markDone(n,'s6',true));
  // 7 fim
  const fim = () => {
    const s = stats(n), box = document.getElementById('fim'), d = st(n).d;
    const miss = STEPS.filter(([id])=>id!=='s7').filter(([id])=>!d[id]).map(([,t])=>t);
    if (miss.length){ box.innerHTML = '<p>Falta completar: <b>'+miss.join(', ')+'</b>.</p><p class="note">Quando todas as etapas ficarem verdes, sua medalha aparece aqui.</p>'; return; }
    if (!d.fim){ d.fim=1; save(); confetti(); if (window.CONTA) window.CONTA.ev({ty:'fim', aula:n, pts:points(n), stars:starsOf(n)}); }
    const k = starsOf(n);
    box.innerHTML = starHTML(k)+'<h2>'+(k===3?'Incrível, Duda!':k===2?'Mandou bem!':'Aula concluída!')+'</h2><p><b>'+points(n)+' pontos</b> · acertos de primeira: <b>'+s.first+' de '+s.tot+'</b></p>'+
      (s.wrong.length?'<div class="erros"><b>Para o Caderno de Erros:</b><ul>'+s.wrong.map(([k,q,t])=>'<li><b>'+t+':</b> '+q.q+'</li>').join('')+'</ul></div>':'<p>Nenhum erro hoje. Perfeito!</p>')+
      '<p style="margin-top:14px"><b>Último desafio:</b> explique para o papai, com suas palavras, o que você aprendeu de '+a.mat.tema.toLowerCase()+'.</p>'+
      (function(){ const c = (window.ILHA_DESAFIOS||{})[n]; if (!c) return ''; const ok = st(n).d.obra; return '<div class="gamecall"><b>'+(ok?'Desafio de construção concluído!':'Desafio de construção: '+c.titulo)+'</b><p>'+c.txt+'</p><p class="note">Você ganhou <b>'+Math.round(points(n)/5)+' blocos</b> estudando hoje e <b>3 baús do tesouro</b>. O desafio de construção vale <b>+10 blocos</b>.</p><a class="btn2" href="#obra-'+n+'" style="display:inline-block;margin-top:6px;text-decoration:none;padding:12px 22px;border-radius:14px">'+(ok?'Ver minha obra':'Construir agora')+'</a> <a class="ghost" href="#ilha" style="display:inline-block;margin-top:6px;text-decoration:none;padding:12px 22px;border-radius:14px;border:2px solid var(--line)">Construção livre</a></div>'; })()+
      '<div class="row">'+(n<A.length?'<a class="btn" style="text-decoration:none;padding:12px 22px;border-radius:14px" href="#aula-'+(n+1)+'">Próxima aula →</a>':'')+'<a class="ghost" style="text-decoration:none;padding:12px 22px;border-radius:14px;border:2px solid var(--line)" href="#inicio">Voltar à trilha</a></div>';
    refreshSteps(n);
  };
  window.__after = () => { s1(); refreshSteps(n); fim(); };
  app.onclick = e => { if (e.target.closest('.check, #pzok, #rvok')) setTimeout(fim,60); };
  // step nav
  document.querySelectorAll('.steps a').forEach(x => x.onclick = e => { e.preventDefault(); document.getElementById(x.dataset.s).scrollIntoView({behavior:'smooth'}); });
  refreshSteps(n); fim();
  window.scrollTo(0,0);
}

window.TRILHA = {S, st, save, A, points, starsOf};
window.__confetti = confetti;
async function route(){
  const C = window.CONTA;
  if (C && location.hash === '#relatorio'){ cleanup(); app.onclick = null; window.scrollTo(0,0); C.report(app); return; }
  if (C && location.hash === '#sair'){ C.sair(); return; }
  if (C && (location.hash === '#entrar' || await C.needLogin())){ cleanup(); app.onclick = null; window.scrollTo(0,0); C.loginView(app, () => { if (location.hash === '#inicio') route(); else location.hash = 'inicio'; }); return; }
  const m = /^#aula-(\d+)$/.exec(location.hash);
  const ob = /^#obra-(\d+)$/.exec(location.hash);
  if (window.Ilha && (location.hash === '#ilha' || ob)){ cleanup(); app.onclick = null; window.scrollTo(0,0); window.Ilha.open(app, ob ? +ob[1] : 0); return; }
  if (m) aula(+m[1]); else home();
}
window.addEventListener('hashchange', route);
(window.CONTA ? window.CONTA.boot() : Promise.resolve()).then(route, route);
}
