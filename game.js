/* Ilha dos Blocos — minigame de construção em blocos (estilo Minecraft).
   Blocos são ganhos estudando: pontos das aulas concluídas + baús do tesouro (perguntas). */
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
const R = 7; // ilha de 15x15
let three = null;
function loadThree(){
  if (window.THREE) return Promise.resolve();
  if (three) return three;
  three = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'three.min.js'; s.onload = ok; s.onerror = () => { const c = document.createElement('script'); c.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; c.onload = ok; c.onerror = no; document.head.appendChild(c); }; document.head.appendChild(s); });
  return three;
}
function state(){ const S = T().S; S.ilha = S.ilha || {b:[], bonus:0, baus:0}; return S.ilha; }
function earned(){
  const t = T(), il = state();
  let e = 0; t.A.forEach(a => { if (t.st(a.n).d.fim) e += Math.round(t.points(a.n)/5); });
  return e + il.bonus;
}
function starsTotal(){ const t = T(); return t.A.reduce((s,a)=>s+t.starsOf(a.n),0); }
function bausLeft(){ const t = T(); return t.A.filter(a=>t.st(a.n).d.fim).length*3 - state().baus; }

window.Ilha = { open(app){
  const t = T(), il = state();
  const stars = starsTotal();
  app.innerHTML =
   '<div class="game"><div class="gbar"><a href="#inicio" class="gbtn">← Trilha</a><b class="gtitle">Ilha dos Blocos</b><span class="gpill" id="gcount"></span><button class="gbtn gold" id="gbau"></button></div>'+
   '<div class="gview" id="gview"><div class="gload">Carregando o mundo…</div></div>'+
   '<div class="gtools"><div class="gmode"><button class="on" data-m="put">Colocar</button><button data-m="del">Tirar</button></div><div class="gpal">'+
   TYPES.map((k,i)=>'<button data-i="'+i+'" '+(stars<k.min?'disabled title="Ganhe '+k.min+' estrelas para liberar"':'')+' style="--c:#'+k.cor.toString(16).padStart(6,'0')+'"><i></i>'+k.nome+(stars<k.min?' · '+k.min+'★':'')+'</button>').join('')+
   '</div><p class="gtip">Arraste para girar · role ou pince para aproximar · toque num bloco para construir em cima ou ao lado. Ganhe blocos concluindo aulas e abrindo baús do tesouro!</p></div>'+
   '<div class="gmodal" id="gmodal" hidden><div class="gcard" id="gcard"></div></div></div>';
  let tipo = 0, mode = 'put';
  const cnt = () => { const left = earned() - il.b.length; document.getElementById('gcount').textContent = 'Blocos: '+left; const b = document.getElementById('gbau'); const k = bausLeft(); b.textContent = 'Baú do tesouro ('+k+')'; b.disabled = k<=0; return left; };
  cnt();
  app.querySelectorAll('.gpal button').forEach(b => { if (+b.dataset.i===0) b.classList.add('on'); b.onclick = () => { app.querySelectorAll('.gpal button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); tipo = +b.dataset.i; mode='put'; app.querySelectorAll('.gmode button').forEach(x=>x.classList.toggle('on', x.dataset.m==='put')); }; });
  app.querySelectorAll('.gmode button').forEach(b => b.onclick = () => { mode = b.dataset.m; app.querySelectorAll('.gmode button').forEach(x=>x.classList.toggle('on', x===b)); });
  document.getElementById('gbau').onclick = () => bau(cnt);

  loadThree().then(() => build(document.getElementById('gview'), il, () => tipo, () => mode, cnt)).catch(() => {
    document.getElementById('gview').innerHTML = '<div class="gload">Não foi possível carregar o mundo 3D (sem internet?). Tente de novo mais tarde.</div>';
  });
}};

function bau(cnt){
  const t = T(), pool = [];
  t.A.filter(a=>t.st(a.n).d.fim).forEach(a => { a.mat.qs.concat(a.miss ? a.miss.qs : []).forEach(q => { if (q.type!=='order') pool.push(q); }); });
  if (!pool.length || bausLeft()<=0) return;
  const q = pool[Math.floor(Math.random()*pool.length)];
  const m = document.getElementById('gmodal'), c = document.getElementById('gcard');
  let tries = 0;
  c.innerHTML = '<h3>Baú do tesouro!</h3><p class="mut">Acerte de primeira: <b>+8 blocos</b>. Na segunda: <b>+4</b>.</p><div class="qt">'+q.q+'</div>'+
    (q.type==='mc' ? '<div class="opts">'+q.o.map((o,i)=>'<button data-i="'+i+'">'+'ABCDE'[i]+') '+o+'</button>').join('')+'</div>'
                   : '<div class="numrow"><input inputmode="numeric" aria-label="Resposta"><button class="btn2 go">Verificar</button></div>')+
    '<div class="fb"></div><div class="row"><button class="ghost" id="gclose">Fechar</button></div>';
  m.hidden = false;
  const fb = c.querySelector('.fb');
  const end = ok => {
    const il = state(); il.baus++; const g = ok ? (tries===1?8:4) : 0; il.bonus += g; T().save();
    fb.className = 'fb show '+(ok?'good':'bad'); fb.innerHTML = (ok?'<b>+'+g+' blocos!</b> ':'<b>Não foi dessa vez.</b> Resposta: ')+q.e;
    c.querySelectorAll('.opts button,.numrow input,.numrow button').forEach(x=>x.disabled=true); cnt();
    if (ok && window.__confetti) window.__confetti();
  };
  const miss = () => { if (tries>=2) end(false); else { fb.className='fb show hint'; fb.innerHTML='<b>Dica:</b> '+q.h; } };
  if (q.type==='mc') c.querySelectorAll('.opts button').forEach(b => b.onclick = () => { tries++; if (+b.dataset.i===q.a){ b.classList.add('right'); end(true); } else { b.classList.add('wrong'); b.disabled=true; miss(); } });
  else { const inp = c.querySelector('input'), go = () => { if(!inp.value.trim()) return; tries++; const nv = v=>String(v).toLowerCase().replace(/r\$|\s|\./g,''); if (q.a.map(nv).includes(nv(inp.value))) end(true); else miss(); }; c.querySelector('.go').onclick = go; inp.onkeydown = e => { if (e.key==='Enter') go(); }; }
  document.getElementById('gclose').onclick = () => { m.hidden = true; };
}

function build(view, il, getTipo, getMode, cnt){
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
  const meshes = []; const key = (x,y,z) => x+','+y+','+z; const occ = new Map();
  const add = (x,y,z,t,base) => {
    const m = new THREE.Mesh(geo, base ? [sideMat,sideMat,baseMat,sideMat,sideMat,sideMat] : mats[t]);
    m.position.set(x,y,z); m.userData = {base, t}; m.add(new THREE.LineSegments(edges, lineMat));
    scene.add(m); meshes.push(m); occ.set(key(x,y,z), m); return m;
  };
  for (let x=-R;x<=R;x++) for (let z=-R;z<=R;z++) if (x*x+z*z <= R*R+2) add(x,0,z,0,true);
  // uma árvore de presente
  if (!il.b.length) { [[3,1,3,3],[3,2,3,3],[3,3,3,3],[3,4,3,4],[2,4,3,4],[4,4,3,4],[3,4,2,4],[3,4,4,4],[3,5,3,4]].forEach(b=>il.b.push(b)); il.bonus += 9; T().save(); }
  il.b.forEach(([x,y,z,t]) => add(x,y,z,t,false));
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
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  el.addEventListener('pointerup', e => {
    const was = pts.size; pts.delete(e.pointerId); if (pts.size<2) pinch0=0;
    if (moved > 8 || was > 1) return;
    const r = el.getBoundingClientRect(); v2.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(meshes, false)[0]; if (!hit) return;
    if (getMode()==='del'){
      const m = hit.object; if (m.userData.base) return;
      scene.remove(m); meshes.splice(meshes.indexOf(m),1); occ.delete(key(m.position.x,m.position.y,m.position.z));
      il.b = il.b.filter(b => !(b[0]===m.position.x && b[1]===m.position.y && b[2]===m.position.z)); T().save(); cnt(); return;
    }
    if (cnt() <= 0){ flash('Sem blocos! Conclua aulas ou abra um baú do tesouro.'); return; }
    const n = hit.face.normal, p0 = hit.object.position;
    const x = Math.round(p0.x+n.x), y = Math.round(p0.y+n.y), z = Math.round(p0.z+n.z);
    if (y < 1 || y > 14 || Math.abs(x) > R+3 || Math.abs(z) > R+3 || occ.has(key(x,y,z))) return;
    const t = getTipo(); add(x,y,z,t,false); il.b.push([x,y,z,t]); T().save(); cnt();
  });
  el.addEventListener('wheel', e => { e.preventDefault(); rad = Math.min(45, Math.max(8, rad*(e.deltaY>0?1.1:0.9))); place(); }, {passive:false});
  const flash = msg => { let f = view.querySelector('.gflash'); if (!f){ f=document.createElement('div'); f.className='gflash'; view.appendChild(f); } f.textContent = msg; f.style.opacity=1; clearTimeout(f._t); f._t=setTimeout(()=>f.style.opacity=0,2200); };
  const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W()/H(); cam.updateProjectionMatrix(); });
  ro.observe(view);
  let alive = true;
  const loop = () => { if (!alive || !document.body.contains(el)) { alive=false; ro.disconnect(); renderer.dispose(); return; } renderer.render(scene, cam); requestAnimationFrame(loop); };
  loop();
}
})();
