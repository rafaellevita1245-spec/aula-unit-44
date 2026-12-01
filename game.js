/* Ilha dos Blocos — minigame de construção (estilo Minecraft).
   - Cada acerto nas aulas vale blocos (de primeira: 2 · na segunda chance: 1).
   - No fim de cada aula há um DESAFIO DE CONSTRUÇÃO ligado ao conteúdo, conferido automaticamente.
   - Os blocos ganhos servem para a construção livre da ilha (que fica salva). */
(function(){
const T = () => window.TRILHA;
const TYPES = [
  {id:'grama', nome:'Grama', cor:0x5cb85c, min:0},
  {id:'terra', nome:'Terra', cor:0x8b5a2b, min:0},
  {id:'pedra', nome:'Pedra', cor:0x9aa0a6, min:0},
  {id:'madeira', nome:'Madeira', cor:0xb07a3c, min:0},
  {id:'folha', nome:'Folhas', cor:0x2f8f46, min:0},
  {id:'areia', nome:'Areia', cor:0xf2d28b, min:0},
  {id:'tijolo', nome:'Tijolo', cor:0xff6b4a, min:3},
  {id:'vidro', nome:'Vidro', cor:0x9fe3ff, min:6, vidro:true},
  {id:'ouro', nome:'Ouro', cor:0xffc23d, min:10},
  {id:'diamante', nome:'Diamante', cor:0x57e1e6, min:18}
];
const IDX = Object.fromEntries(TYPES.map((t,i)=>[t.id,i]));
const NOME = id => TYPES[IDX[id]].nome;

/* Desafios: need = quantidade EXATA por tipo; min = quantidade mínima; cols = torres iguais */
const CH = {
 1:{titulo:'O endereço do 342', txt:'Monte o número <b>342</b> com torres: <b>3</b> blocos de <b>Madeira</b> (centenas), <b>4</b> de <b>Pedra</b> (dezenas) e <b>2</b> de <b>Areia</b> (unidades).', need:{madeira:3,pedra:4,areia:2}, dica:'Cada tipo de bloco é uma ordem, como no quadro de ordens!'},
 2:{titulo:'O zero guarda o lugar', txt:'Escreva <b>1.205</b> em blocos: <b>1</b> de <b>Folhas</b> (milhar), <b>2</b> de <b>Madeira</b> (centenas), <b>0</b> de <b>Pedra</b> (dezenas) e <b>5</b> de <b>Areia</b> (unidades).', need:{folha:1,madeira:2,pedra:0,areia:5}, dica:'Zero dezenas = nenhum bloco de pedra. Mas ele continua guardando o lugar!'},
 3:{titulo:'Quem é maior?', txt:'Construa duas torres: a <b>maior</b> com <b>9</b> blocos de <b>Madeira</b> e a <b>menor</b> com <b>6</b> blocos de <b>Pedra</b>. Qual é a diferença entre elas?', need:{madeira:9,pedra:6}, dica:'9 > 6. A diferença é 3 blocos!'},
 4:{titulo:'XII em blocos', txt:'Monte o número romano <b>XII</b>: o <b>X</b> vale <b>10</b> blocos de <b>Pedra</b> e o <b>II</b> vale <b>2</b> blocos de <b>Areia</b>.', need:{pedra:10,areia:2}, dica:'X = 10 e I = 1. Menor depois do maior: soma!'},
 5:{titulo:'A casa da revisão', txt:'Construa uma casinha com <b>pelo menos 12</b> blocos de <b>Madeira</b> nas paredes e <b>pelo menos 4</b> de <b>Folhas</b> no telhado.', min:{madeira:12,folha:4}, dica:'Faça 4 paredes de 3 blocos e cubra com folhas.'},
 6:{titulo:'Junta e tira', txt:'Coloque <b>8</b> blocos de <b>Pedra</b> e <b>7</b> de <b>Areia</b> (8 + 7 = 15). Depois <b>tire 5</b> de areia. No final devem sobrar <b>8 de Pedra</b> e <b>2 de Areia</b>.', need:{pedra:8,areia:2}, dica:'15 − 5 = 10 blocos ao todo no final.'},
 7:{titulo:'Retângulo da multiplicação', txt:'Faça no chão um retângulo de <b>3 por 4</b> blocos de <b>Areia</b>. Quantos blocos são? (3 × 4)', need:{areia:12}, dica:'3 fileiras com 4 blocos cada.'},
 8:{titulo:'Divida sem brigar', txt:'Use <b>12</b> blocos de <b>Madeira</b> para fazer <b>3 torres iguais</b>. Quantos blocos em cada torre? (12 ÷ 3)', need:{madeira:12}, cols:{tipo:'madeira', n:3, h:4}, dica:'Cada torre tem que ter a mesma altura.'},
 9:{titulo:'A ordem muda tudo', txt:'Construa <b>(2 + 3) × 2</b> blocos de <b>Pedra</b> e <b>2 + 3 × 2</b> blocos de <b>Areia</b>. Os resultados são iguais?', need:{pedra:10,areia:8}, dica:'Parêntese primeiro: (2+3)×2 = 10. Sem parêntese, × primeiro: 2+6 = 8.'},
 10:{titulo:'O lanche da Ana', txt:'Ana comprou <b>2 pacotes com 4 biscoitos</b> e <b>6 sucos</b>. Coloque <b>2 × 4</b> blocos de <b>Areia</b> (biscoitos) e <b>6</b> de <b>Folhas</b> (sucos).', need:{areia:8,folha:6}, dica:'2 × 4 = 8.'}
};
window.ILHA_DESAFIOS = CH;

const R = 7;
let three = null;
function loadThree(){
  if (window.THREE) return Promise.resolve();
  if (three) return three;
  three = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'three.min.js'; s.onload = ok; s.onerror = () => { const c = document.createElement('script'); c.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; c.onload = ok; c.onerror = no; document.head.appendChild(c); }; document.head.appendChild(s); });
  return three;
}
function state(){ const S = T().S; S.ilha = S.ilha || {b:[], bonus:0, baus:0}; return S.ilha; }
function earned(){ const t = T(); return t.A.reduce((s,a)=>s+Math.round(t.points(a.n)/5),0) + state().bonus; }
const freeUsed = () => state().b.filter(b=>!b[4]).length;
function starsTotal(){ const t = T(); return t.A.reduce((s,a)=>s+t.starsOf(a.n),0); }
function bausLeft(){ const t = T(); return t.A.filter(a=>t.st(a.n).d.fim).length*3 - state().baus; }

function checkCh(n){
  const c = CH[n], bl = state().b.filter(b=>b[4]===n), cnt = {};
  bl.forEach(b => { const id = TYPES[b[3]].id; cnt[id] = (cnt[id]||0)+1; });
  const rows = [];
  Object.entries(c.need||{}).forEach(([id,v]) => rows.push({txt:NOME(id)+': '+(cnt[id]||0)+' de '+v, ok:(cnt[id]||0)===v}));
  Object.entries(c.min||{}).forEach(([id,v]) => rows.push({txt:NOME(id)+': '+(cnt[id]||0)+' (mínimo '+v+')', ok:(cnt[id]||0)>=v}));
  if (c.cols){ const col = {}; bl.filter(b=>TYPES[b[3]].id===c.cols.tipo).forEach(b=>{ const k=b[0]+','+b[2]; col[k]=(col[k]||0)+1; });
    const hs = Object.values(col); rows.push({txt:c.cols.n+' torres de '+c.cols.h+' (agora: '+(hs.length?hs.join(', '):'nenhuma')+')', ok:hs.length===c.cols.n && hs.every(h=>h===c.cols.h)}); }
  const extra = bl.filter(b => !(TYPES[b[3]].id in (c.need||{})) && !(TYPES[b[3]].id in (c.min||{}))).length;
  if (extra) rows.push({txt:'Tire os '+extra+' bloco(s) de outro tipo', ok:false});
  return {rows, ok: rows.every(r=>r.ok)};
}
const chLimit = n => { const c = CH[n]; return Object.values(c.need||{}).reduce((s,v)=>s+v,0) + Object.values(c.min||{}).reduce((s,v)=>s+v,0) + 12; };

window.Ilha = { open(app, n){
  const t = T(), il = state(), stars = starsTotal();
  const ch = n ? CH[n] : null;
  app.innerHTML =
   '<div class="game"><div class="gbar"><a href="'+(n?'#aula-'+n:'#inicio')+'" class="gbtn">← '+(n?'Aula '+n:'Trilha')+'</a><b class="gtitle">'+(ch?'Desafio de construção':'Ilha dos Blocos')+'</b><span class="gpill" id="gcount"></span>'+(ch?'':'<button class="gbtn gold" id="gbau"></button>')+'<button class="gbtn" id="ghelp">Como jogar?</button></div>'+
   (ch?'<div class="gch"><div><b>Aula '+n+' · '+ch.titulo+'</b><p>'+ch.txt+'</p><p class="gtip">Dica: '+ch.dica+'</p></div><ul id="gchk"></ul></div>':'')+
   '<div class="gview" id="gview"><div class="gload">Carregando o mundo…</div></div>'+
   '<div class="gtools"><div class="gmode"><button class="on" data-m="put">Colocar</button><button data-m="del">Tirar</button></div><div class="gpal">'+
   TYPES.map((k,i)=>'<button data-i="'+i+'" '+(stars<k.min?'disabled':'')+' style="--c:#'+k.cor.toString(16).padStart(6,'0')+'"><i></i>'+k.nome+(stars<k.min?' · '+k.min+'★':'')+'</button>').join('')+
   '</div><p class="gtip">Arraste para girar · role ou pince para aproximar · toque num bloco para colocar outro em cima ou ao lado.</p></div>'+
   '<div class="gmodal" id="gmodal" hidden><div class="gcard" id="gcard"></div></div></div>';
  let tipo = IDX.madeira, mode = 'put';
  const cnt = () => {
    const g = document.getElementById('gcount'); if (!g) return 0;
    if (ch){ const used = il.b.filter(b=>b[4]===n).length, lim = chLimit(n); g.textContent = 'Blocos do desafio: '+(lim-used); return lim-used; }
    const left = earned() - freeUsed(); g.textContent = 'Seus blocos: '+left;
    const b = document.getElementById('gbau'); if (b){ const k = bausLeft(); b.textContent = 'Baú do tesouro ('+Math.max(0,k)+')'; b.disabled = k<=0; }
    return left;
  };
  const modal = html => { const m = document.getElementById('gmodal'); document.getElementById('gcard').innerHTML = html+'<div class="row"><button class="ghost" id="gclose">Fechar</button></div>'; m.hidden = false; document.getElementById('gclose').onclick = () => m.hidden = true; };
  const refreshCh = () => {
    if (!ch) return;
    const r = checkCh(n), ul = document.getElementById('gchk'); if (!ul) return;
    ul.innerHTML = r.rows.map(x=>'<li class="'+(x.ok?'ok':'')+'">'+(x.ok?'✔ ':'○ ')+x.txt+'</li>').join('');
    if (r.ok && !t.st(n).d.obra){ t.st(n).d.obra = 1; il.bonus += 10; t.save(); cnt();
      if (window.__confetti) window.__confetti();
      modal('<h3>Desafio concluído!</h3><p>Você construiu certinho e ganhou <b>+10 blocos</b> para a sua ilha.</p><p>A sua obra fica salva na ilha para sempre.</p><div class="row"><a class="btn2" href="#ilha" style="text-decoration:none;padding:12px 18px;border-radius:14px">Ir para a construção livre</a>'+(n<t.A.length?'<a class="btn" href="#aula-'+(n+1)+'" style="text-decoration:none;padding:12px 18px;border-radius:14px">Próxima aula →</a>':'')+'</div>');
    }
  };
  cnt(); refreshCh();
  app.querySelectorAll('.gpal button').forEach(b => { if (+b.dataset.i===tipo) b.classList.add('on'); b.onclick = () => { app.querySelectorAll('.gpal button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); tipo = +b.dataset.i; mode='put'; app.querySelectorAll('.gmode button').forEach(x=>x.classList.toggle('on', x.dataset.m==='put')); }; });
  app.querySelectorAll('.gmode button').forEach(b => b.onclick = () => { mode = b.dataset.m; app.querySelectorAll('.gmode button').forEach(x=>x.classList.toggle('on', x===b)); });
  const gb = document.getElementById('gbau'); if (gb) gb.onclick = () => bau(cnt, modal);
  const help = () => modal('<h3>Como funciona a Ilha dos Blocos</h3><ol class="list"><li><b>Estude e ganhe blocos:</b> cada questão certa de primeira vale <b>2 blocos</b>; na segunda chance, <b>1 bloco</b>.</li><li><b>Desafio de construção:</b> no fim de cada aula você constrói algo com a matéria do dia (o número 342 em torres, um retângulo 3 × 4…). O jogo confere sozinho e dá <b>+10 blocos</b>.</li><li><b>Construção livre:</b> use seus blocos para construir o que quiser na sua ilha: casa, castelo, ponte…</li><li><b>Baús do tesouro:</b> cada aula concluída dá 3 baús. Acerte a pergunta e ganhe mais blocos.</li><li><b>Blocos especiais:</b> tijolo, vidro, ouro e diamante aparecem quando você junta estrelas.</li></ol>');
  document.getElementById('ghelp').onclick = help;
  if (!il.viuAjuda){ il.viuAjuda = 1; T().save(); help(); }
  loadThree().then(() => build(document.getElementById('gview'), il, () => tipo, () => mode, cnt, n, refreshCh)).catch(() => {
    document.getElementById('gview').innerHTML = '<div class="gload">Não foi possível carregar o mundo 3D. Verifique a internet e tente de novo.</div>';
  });
}};

function bau(cnt, modal){
  const t = T(), pool = [];
  t.A.filter(a=>t.st(a.n).d.fim).forEach(a => { a.mat.qs.concat(a.miss ? a.miss.qs : []).forEach(q => { if (q.type!=='order') pool.push(q); }); });
  if (!pool.length || bausLeft()<=0) return;
  const q = pool[Math.floor(Math.random()*pool.length)];
  modal('<h3>Baú do tesouro!</h3><p class="mut">Acerte de primeira: <b>+8 blocos</b>. Na segunda: <b>+4</b>.</p><div class="qt">'+q.q+'</div>'+
    (q.type==='mc' ? '<div class="opts">'+q.o.map((o,i)=>'<button data-i="'+i+'">'+'ABCDE'[i]+') '+o+'</button>').join('')+'</div>'
                   : '<div class="numrow"><input inputmode="numeric" aria-label="Resposta"><button class="btn2 go">Verificar</button></div>')+'<div class="fb"></div>');
  const c = document.getElementById('gcard'), fb = c.querySelector('.fb'); let tries = 0;
  const end = ok => { const il = state(); il.baus++; const g = ok ? (tries===1?8:4) : 0; il.bonus += g; T().save();
    fb.className = 'fb show '+(ok?'good':'bad'); fb.innerHTML = (ok?'<b>+'+g+' blocos!</b> ':'<b>Não foi dessa vez.</b> Resposta: ')+q.e;
    c.querySelectorAll('.opts button,.numrow input,.numrow button').forEach(x=>x.disabled=true); cnt(); if (ok && window.__confetti) window.__confetti(); };
  const miss = () => { if (tries>=2) end(false); else { fb.className='fb show hint'; fb.innerHTML='<b>Dica:</b> '+q.h; } };
  if (q.type==='mc') c.querySelectorAll('.opts button').forEach(b => b.onclick = () => { tries++; if (+b.dataset.i===q.a){ b.classList.add('right'); end(true); } else { b.classList.add('wrong'); b.disabled=true; miss(); } });
  else { const inp = c.querySelector('input'), go = () => { if(!inp.value.trim()) return; tries++; const nv = v=>String(v).toLowerCase().replace(/r\$|\s|\./g,''); if (q.a.map(nv).includes(nv(inp.value))) end(true); else miss(); }; c.querySelector('.go').onclick = go; inp.onkeydown = e => { if (e.key==='Enter') go(); }; }
}

function build(view, il, getTipo, getMode, cnt, chN, refreshCh){
  const THREE = window.THREE;
  view.innerHTML = '';
  const W = () => view.clientWidth, H = () => view.clientHeight;
  const renderer = new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio||1));
  renderer.setSize(W(), H()); view.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xcdeeff); scene.fog = new THREE.Fog(0xcdeeff, 35, 80);
  const cam = new THREE.PerspectiveCamera(50, W()/H(), 0.1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x88aa77, 0.85));
  const sun = new THREE.DirectionalLight(0xffffff, 0.7); sun.position.set(12, 20, 8); scene.add(sun);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(200,200), new THREE.MeshLambertMaterial({color:0x1b6fa8}));
  water.rotation.x = -Math.PI/2; water.position.y = -0.55; scene.add(water);
  const geo = new THREE.BoxGeometry(1,1,1);
  const mats = TYPES.map(k => new THREE.MeshLambertMaterial({color:k.cor, transparent:!!k.vidro, opacity:k.vidro?0.55:1}));
  const baseMat = new THREE.MeshLambertMaterial({color:0x6cc06a}), sideMat = new THREE.MeshLambertMaterial({color:0x8b5a2b});
  const edges = new THREE.EdgesGeometry(geo), lineMat = new THREE.LineBasicMaterial({color:0x000000, transparent:true, opacity:0.18});
  const glow = new THREE.LineBasicMaterial({color:0xffc23d});
  const meshes = []; const key = (x,y,z) => x+','+y+','+z; const occ = new Map();
  const add = (x,y,z,t,base,tag) => {
    const m = new THREE.Mesh(geo, base ? [sideMat,sideMat,baseMat,sideMat,sideMat,sideMat] : mats[t]);
    m.position.set(x,y,z); m.userData = {base, t, tag}; m.add(new THREE.LineSegments(edges, chN && tag===chN ? glow : lineMat));
    scene.add(m); meshes.push(m); occ.set(key(x,y,z), m); return m;
  };
  for (let x=-R;x<=R;x++) for (let z=-R;z<=R;z++) if (x*x+z*z <= R*R+2) add(x,0,z,0,true);
  if (!il.b.length && !il.arvore) { il.arvore = 1; [[3,1,3,3],[3,2,3,3],[3,3,3,3],[3,4,3,4],[2,4,3,4],[4,4,3,4],[3,4,2,4],[3,4,4,4],[3,5,3,4]].forEach(b=>il.b.push(b)); il.bonus += 9; T().save(); }
  il.b.forEach(([x,y,z,t,tag]) => add(x,y,z,t,false,tag));
  cnt();

  let th = 0.8, ph = 0.95, rad = 18; const tgt = new THREE.Vector3(0,1.5,0);
  const place = () => { cam.position.set(tgt.x+rad*Math.sin(ph)*Math.sin(th), tgt.y+rad*Math.cos(ph), tgt.z+rad*Math.sin(ph)*Math.cos(th)); cam.lookAt(tgt); };
  place();
  const el = renderer.domElement; el.style.touchAction = 'none';
  const pts = new Map(); let moved = 0, pinch0 = 0;
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x:e.clientX, y:e.clientY}); moved = 0; if (pts.size===2){ const [a,b]=[...pts.values()]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); } });
  el.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return;
    if (pts.size===2){ p.x=e.clientX; p.y=e.clientY; const [a,b]=[...pts.values()]; const d=Math.hypot(a.x-b.x,a.y-b.y); if (pinch0){ rad=Math.min(45,Math.max(8,rad*pinch0/d)); pinch0=d; place(); } moved=99; return; }
    const dx=e.clientX-p.x, dy=e.clientY-p.y; moved += Math.abs(dx)+Math.abs(dy);
    th -= dx*0.008; ph = Math.min(1.45, Math.max(0.25, ph - dy*0.006)); p.x=e.clientX; p.y=e.clientY; place();
  });
  const flash = msg => { let f = view.querySelector('.gflash'); if (!f){ f=document.createElement('div'); f.className='gflash'; view.appendChild(f); } f.textContent = msg; f.style.opacity=1; clearTimeout(f._t); f._t=setTimeout(()=>f.style.opacity=0,2400); };
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  el.addEventListener('pointerup', e => {
    const was = pts.size; pts.delete(e.pointerId); if (pts.size<2) pinch0=0;
    if (moved > 8 || was > 1) return;
    const r = el.getBoundingClientRect(); v2.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(meshes, false)[0]; if (!hit) return;
    if (getMode()==='del'){
      const m = hit.object; if (m.userData.base) return;
      if (chN && m.userData.tag !== chN){ flash('No desafio, só dá para tirar os blocos do próprio desafio (os de borda amarela).'); return; }
      if (!chN && m.userData.tag){ flash('Essa é uma obra de desafio. Ela fica guardada na ilha!'); return; }
      scene.remove(m); meshes.splice(meshes.indexOf(m),1); occ.delete(key(m.position.x,m.position.y,m.position.z));
      il.b = il.b.filter(b => !(b[0]===m.position.x && b[1]===m.position.y && b[2]===m.position.z)); T().save(); cnt(); refreshCh(); return;
    }
    if (cnt() <= 0){ flash(chN ? 'Acabaram os blocos do desafio. Tire alguns e reorganize!' : 'Sem blocos! Estude mais aulas ou abra um baú do tesouro.'); return; }
    const n = hit.face.normal, p0 = hit.object.position;
    const x = Math.round(p0.x+n.x), y = Math.round(p0.y+n.y), z = Math.round(p0.z+n.z);
    if (y < 1 || y > 14 || Math.abs(x) > R+3 || Math.abs(z) > R+3 || occ.has(key(x,y,z))) return;
    const t = getTipo(); add(x,y,z,t,false,chN||0); il.b.push(chN ? [x,y,z,t,chN] : [x,y,z,t]); T().save(); cnt(); refreshCh();
  });
  el.addEventListener('wheel', e => { e.preventDefault(); rad = Math.min(45, Math.max(8, rad*(e.deltaY>0?1.1:0.9))); place(); }, {passive:false});
  const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W()/H(); cam.updateProjectionMatrix(); });
  ro.observe(view);
  let alive = true;
  const loop = () => { if (!alive || !document.body.contains(el)) { alive=false; ro.disconnect(); renderer.dispose(); return; } renderer.render(scene, cam); requestAnimationFrame(loop); };
  loop();
}
})();
