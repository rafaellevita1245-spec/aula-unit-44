/* Conta da aluna (nome + senha), sincronização com o servidor e relatório do responsável. */
(function(){
const API = 'api.php', LK = 'trilha-duda-sessao', QK = 'trilha-duda-eventos';
let sess = null, online = null, tmr = null, evq = [];
try { sess = JSON.parse(localStorage.getItem(LK) || 'null'); } catch(e) {}
try { evq = JSON.parse(localStorage.getItem(QK) || '[]'); } catch(e) {}
const keep = () => { try { localStorage.setItem(LK, JSON.stringify(sess)); localStorage.setItem(QK, JSON.stringify(evq.slice(-2000))); } catch(e) {} };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip = s => String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();

async function call(a, body){
  const r = await fetch(API + '?a=' + a, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body||{})});
  let j; try { j = await r.json(); } catch(e) { throw Object.assign(new Error('Servidor indisponível.'), {code:0}); }
  if (!j.ok) throw Object.assign(new Error(j.erro || 'Erro'), {code:r.status});
  return j;
}
async function probe(){
  if (online !== null) return online;
  try { const r = await fetch(API, {cache:'no-store'}); const j = await r.json(); online = !!(j && j.servico); } catch(e) { online = false; }
  return online;
}
const T = () => window.TRILHA;
const alert2 = (m, ok) => { const el = document.getElementById('aok'); if (el){ el.className = 'fb show '+(ok?'good':'bad'); el.textContent = m; } };
const confirmDel = b => { if (b.dataset.sure) return true; b.dataset.sure = 1; b.textContent = 'Confirmar apagar'; return false; };
function answered(S){ let n = 0; Object.values((S && S.a) || {}).forEach(a => n += Object.keys(a.r || {}).length); return n + ((S && S.ilha && S.ilha.b) ? S.ilha.b.length : 0); }
function replaceState(ns){ const S = T().S; Object.keys(S).forEach(k => delete S[k]); Object.assign(S, ns); if (!S.a) S.a = {}; try { localStorage.setItem('trilha-duda-v1', JSON.stringify(S)); } catch(e) {} }

const CONTA = window.CONTA = {
  get nome(){ return sess && sess.nome; },
  get online(){ return online; },
  ev(e){ e.ts = Date.now(); evq.push(e); keep(); this.sync(); },
  sync(){ clearTimeout(tmr); tmr = setTimeout(() => this.flush(), 2500); },
  async flush(){
    if (!sess || !(await probe())) return;
    const events = evq.slice();
    try { await call('save', {token: sess.token, state: T().S, events}); evq = evq.slice(events.length); keep(); this.status('Progresso salvo no servidor'); }
    catch(e){ if (e.code === 401){ sess = null; keep(); location.hash = 'entrar'; } else this.status('Sem conexão: salvo só neste aparelho'); }
  },
  status(msg){ const el = document.getElementById('syncst'); if (el) el.textContent = msg; },
  async needLogin(){ return !sess && await probe(); },
  async boot(){
    if (!sess || !(await probe())) return;
    try { const j = await call('load', {token: sess.token}); if (j.state && answered(j.state) > answered(T().S)) replaceState(j.state); }
    catch(e){ if (e.code === 401){ sess = null; keep(); } }
  },
  sair(){ this.flush(); sess = null; keep(); location.hash = 'entrar'; },

  loginView(app, done){
    let modo = 'entrar';
    const draw = (erro) => {
      app.innerHTML = '<section class="hero" style="padding-bottom:28px"><div class="wrap"><h1>Trilha da Duda</h1><p>Entre com seu nome e sua senha para começar.</p></div></section>'+
      '<div class="wrap"><div class="sec login"><div class="gmode" style="margin-bottom:14px"><button data-m="entrar" class="'+(modo==='entrar'?'on':'')+'">Entrar</button><button data-m="criar" class="'+(modo==='criar'?'on':'')+'">Criar meu acesso</button></div>'+
      '<form id="lf" class="fields"><label for="ln">Seu nome</label><input id="ln" autocomplete="username" required maxlength="40" placeholder="Ex.: Duda">'+
      '<label for="lp">'+(modo==='criar'?'Crie uma senha (mínimo 4 números ou letras)':'Sua senha')+'</label><input id="lp" type="password" autocomplete="'+(modo==='criar'?'new-password':'current-password')+'" required>'+
      (modo==='criar'?'<label for="lp2">Repita a senha</label><input id="lp2" type="password" autocomplete="new-password" required>':'')+
      '<div class="fb '+(erro?'show bad':'')+'">'+esc(erro||'')+'</div><div class="row" style="justify-content:flex-start"><button class="btn" type="submit">'+(modo==='criar'?'Criar e começar':'Entrar')+'</button></div></form>'+
      '<p class="note">Seu progresso fica salvo no site, e o papai consegue ver o relatório. Combine a senha com o papai e não conte para mais ninguém.</p></div>'+
      '<p class="note"><a href="#relatorio">Relatório do responsável</a></p></div>';
      app.querySelectorAll('.gmode button').forEach(b => b.onclick = () => { modo = b.dataset.m; draw(); });
      document.getElementById('lf').onsubmit = async ev => {
        ev.preventDefault();
        const nome = document.getElementById('ln').value.trim(), senha = document.getElementById('lp').value;
        if (modo==='criar' && senha !== document.getElementById('lp2').value) return draw('As duas senhas não são iguais.');
        try {
          const j = await call(modo==='criar'?'register':'login', {nome, senha});
          if (j.pendente){ app.querySelector('.login').innerHTML = '<h2>Pedido enviado!</h2><p>O responsável recebeu um aviso para liberar o seu acesso. Assim que ele liberar, volte aqui e toque em <b>Entrar</b> com o mesmo nome e senha.</p><div class="row" style="justify-content:flex-start"><button class="btn2" id="bk">Voltar para Entrar</button></div>'; document.getElementById('bk').onclick = () => { modo='entrar'; draw(); }; return; }
          sess = {token: j.token, nome: j.nome}; keep();
          if (j.state && answered(j.state) >= answered(T().S)) replaceState(j.state);
          this.ev({ty:'login', dev: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'celular/tablet' : 'computador'}); this.flush(); done();
        } catch(e){ draw(e.message); }
      };
    };
    draw();
  },

  async report(app){
    const shell = inner => { app.innerHTML = '<div class="top"><div class="wrap"><a href="#inicio" class="ghost" style="text-decoration:none;padding:8px 12px;border-radius:12px;border:2px solid var(--line)">← Trilha</a><div class="ttl">Relatório do responsável</div></div></div><div class="wrap">'+inner+'</div>'; };
    if (!(await probe())) { shell('<div class="sec"><p>O relatório só funciona no site <b>duda.rafaell1245.online</b>, onde o progresso é salvo no servidor.</p></div>'); return; }
    let conf = false; try { conf = (await call('parent_status')).configurado; } catch(e) {}
    const form = (erro) => {
      shell('<div class="sec"><h2>'+(conf?'Senha do responsável':'Crie a senha do responsável')+'</h2><p class="mut">'+(conf?'Digite a senha para ver o relatório.':'Primeiro acesso: crie uma senha só sua (mínimo 6 caracteres). Ela protege o relatório.')+'</p>'+
        '<form id="pf" class="fields"><label for="ps">Senha</label><input id="ps" type="password" autocomplete="'+(conf?'current-password':'new-password')+'" required>'+(conf?'':'<label for="ps2">Repita a senha</label><input id="ps2" type="password" required><label for="pe">Seu e-mail (para receber os pedidos de acesso)</label><input id="pe" type="email" placeholder="voce@exemplo.com">')+
        '<div class="fb '+(erro?'show bad':'')+'">'+esc(erro||'')+'</div><div class="row" style="justify-content:flex-start"><button class="btn" type="submit">'+(conf?'Ver relatório':'Criar senha')+'</button></div></form></div>');
      document.getElementById('pf').onsubmit = async ev => {
        ev.preventDefault(); const s = document.getElementById('ps').value;
        try {
          if (!conf){ if (s !== document.getElementById('ps2').value) return form('As senhas não são iguais.'); await call('parent_setup', {senha:s, email: document.getElementById('pe').value.trim()}); conf = true; }
          senhaP = s; const j = await call('report', {senha:s}); render(j);
        } catch(e){ form(e.message); }
      };
    };
    let senhaP = '';
    const reload = async () => { try { render(await call('report', {senha: senhaP})); } catch(e){ form(e.message); } };
    const render = j => {
      const todos = j.alunos || [], alunos = todos.filter(a => a.status === 'ok'), pend = todos.filter(a => a.status === 'pendente'), rec = todos.filter(a => a.status === 'recusado');
      const texts = [];
      const acessos = '<section class="sec"><header><div class="ic">!</div><div><h2>Acessos</h2><small>Quem pode usar a Trilha</small></div></header>'+
        (pend.length ? '<h3>Pedidos aguardando liberação</h3>'+pend.map(p=>'<div class="prow"><span><b>'+esc(p.nome)+'</b> · pediu em '+esc(new Date(p.criado).toLocaleString('pt-BR'))+'</span><button class="btn2" data-id="'+esc(p.id)+'" data-ac="aprovar">Liberar</button><button class="ghost" data-id="'+esc(p.id)+'" data-ac="recusar">Recusar</button></div>').join('') : '<p class="mut">Nenhum pedido aguardando.</p>')+
        '<h3>Contas liberadas</h3>'+(alunos.length ? alunos.map(p=>'<div class="prow"><span><b>'+esc(p.nome)+'</b></span><button class="ghost" data-id="'+esc(p.id)+'" data-ac="recusar">Bloquear</button></div>').join('') : '<p class="mut">Nenhuma ainda.</p>')+
        (rec.length ? '<h3>Recusadas / bloqueadas</h3>'+rec.map(p=>'<div class="prow"><span>'+esc(p.nome)+'</span><button class="ghost" data-id="'+esc(p.id)+'" data-ac="aprovar">Liberar</button><button class="ghost" data-id="'+esc(p.id)+'" data-ac="apagar">Apagar</button></div>').join('') : '')+
        '<h3>Criar acesso já liberado (ex.: Duda)</h3><form id="cf" class="fields prow"><input id="cn" placeholder="Nome (ex.: Duda)" required><input id="cs" type="text" placeholder="Senha dela (mín. 4)" required><button class="btn" type="submit">Criar</button></form><p class="note">Se a conta já existir, isso troca a senha e libera o acesso.</p>'+
        '<h3>E-mail para receber os pedidos</h3><form id="ef" class="fields prow"><input id="em" type="email" value="'+esc(j.email||'')+'" placeholder="voce@exemplo.com"><button class="btn2" type="submit">Salvar</button></form><p class="note">Quando alguém pedir acesso, chega um e-mail com os botões Liberar e Recusar. Confira também a caixa de spam.</p><div id="aok" class="fb"></div></section>';
      shell(acessos + alunos.map((al, i) => { const r = analisa(al); texts.push(r.txt); return r.html; }).join('') + '<div class="row"><button class="btn2" id="cp">Copiar relatório (para colar no Claude)</button><span id="cpok" class="note"></span></div>');
      app.querySelectorAll('[data-ac]').forEach(b => b.onclick = async () => { if (b.dataset.ac==='apagar' && !confirmDel(b)) return; try { await call('decidir', {senha:senhaP, id:b.dataset.id, acao:b.dataset.ac}); reload(); } catch(e){ alert2(e.message); } });
      document.getElementById('cf').onsubmit = async ev => { ev.preventDefault(); try { await call('criar_aluno', {senha:senhaP, nome:document.getElementById('cn').value.trim(), senha_aluno:document.getElementById('cs').value}); reload(); } catch(e){ alert2(e.message); } };
      document.getElementById('ef').onsubmit = async ev => { ev.preventDefault(); try { await call('config', {senha:senhaP, email:document.getElementById('em').value.trim()}); alert2('E-mail salvo!', true); } catch(e){ alert2(e.message); } };
      document.getElementById('cp').onclick = () => { const t = texts.join('\n\n'); try { navigator.clipboard.writeText(t).then(()=>document.getElementById('cpok').textContent='Copiado!', ()=>{ document.getElementById('cpok').innerHTML='<textarea style="width:100%;min-height:160px">'+esc(t)+'</textarea>'; }); } catch(e){ document.getElementById('cpok').innerHTML='<textarea style="width:100%;min-height:160px">'+esc(t)+'</textarea>'; } };
    };
    form();
  }
};

/* ---------- análise do relatório ---------- */
const fmtMin = ms => { const m = Math.round(ms/60000); return m < 60 ? m+' min' : Math.floor(m/60)+'h'+String(m%60).padStart(2,'0'); };
const dia = ts => new Date(ts).toLocaleDateString('pt-BR', {weekday:'short', day:'2-digit', month:'2-digit'});
function ativo(evs){ let t = 0; for (let i=1;i<evs.length;i++){ const g = evs[i].ts - evs[i-1].ts; if (g > 0) t += Math.min(g, 5*60000); } return t; }
function analisa(al){
  const A = window.AULAS || [], S = al.state || {a:{}}, ev = (al.events||[]).filter(e=>e.ts).sort((a,b)=>a.ts-b.ts);
  let totPts = 0, totStars = 0, totFirst = 0, totQ = 0, done = 0;
  const linhas = A.map(a => {
    const s = (S.a||{})[a.n] || {r:{}, d:{}}, r = s.r || {}, d = s.d || {};
    const p = a.port || a.red, total = a.mat.qs.length + 1 + p.qs.length + (a.miss ? a.miss.qs.length : 0) + (a.n > 1 ? 3 : 0);
    const keys = Object.keys(r).filter(k => !/^w\d/.test(k));
    const first = keys.filter(k => r[k].ok && r[k].t === 1).length;
    const pts = Object.values(r).reduce((x,y)=>x+(y.p||0),0);
    const stars = d.fim ? (first/total >= .9 ? 3 : first/total >= .7 ? 2 : 1) : 0;
    const evA = ev.filter(e => e.aula === a.n), fimEv = evA.find(e => e.ty === 'fim');
    totPts += pts; totStars += stars; if (d.fim){ done++; totFirst += first; totQ += total; }
    return {a, pts, stars, first, total, feitas: keys.length, fim: !!d.fim, obra: !!d.obra, tempo: ativo(evA), quando: fimEv ? dia(fimEv.ts) : (evA.length ? 'em andamento' : '—')};
  });
  const dias = {}; ev.forEach(e => { const k = new Date(e.ts).toISOString().slice(0,10); (dias[k] = dias[k] || []).push(e); });
  const histDias = Object.keys(dias).sort().reverse().map(k => { const es = dias[k], qs = es.filter(e=>e.ty==='q'); const ok1 = qs.filter(e=>e.ok && e.t===1).length; const aul = [...new Set(es.filter(e=>e.aula).map(e=>e.aula))].sort((a,b)=>a-b);
    return {dia: dia(es[0].ts), tempo: ativo(es), q: qs.length, pct: qs.length ? Math.round(ok1*100/qs.length) : 0, aulas: aul}; });
  const erros = ev.filter(e => e.ty==='q' && !(e.ok && e.t===1) && !/^w\d/.test(e.k||''));
  const porAula = {}; erros.forEach(e => (porAula[e.aula] = porAula[e.aula] || []).push(e));
  const tempoTotal = Object.values(dias).reduce((s,es)=>s+ativo(es),0);
  const pctGeral = totQ ? Math.round(totFirst*100/totQ) : 0;
  const ultimo = ev.length ? new Date(ev[ev.length-1].ts).toLocaleString('pt-BR') : 'nunca';
  const blocos = (S.ilha && S.ilha.b) ? S.ilha.b.length : 0;
  const logins = ev.filter(e=>e.ty==='login').slice(-8).reverse();

  const html = '<section class="sec"><header><div class="ic">'+esc(al.nome[0]||'?')+'</div><div><h2>'+esc(al.nome)+'</h2><small>Último acesso: '+esc(ultimo)+'</small></div></header>'+
   '<div class="stats"><div class="stat"><b>'+done+'/'+A.length+'</b>aulas concluídas</div><div class="stat"><b>'+pctGeral+'%</b>acertos de primeira</div><div class="stat"><b>'+fmtMin(tempoTotal)+'</b>tempo de estudo</div><div class="stat"><b>'+totStars+'</b>estrelas · '+totPts+' pts</div></div>'+
   '<h3>Por aula</h3><div class="scroll"><table class="tb rel"><tr><th>Aula</th><th>Situação</th><th>Acertos de 1ª</th><th>Estrelas</th><th>Construção</th><th>Tempo</th></tr>'+
   linhas.map(l => '<tr><td><b>'+l.a.n+'.</b> '+esc(l.a.titulo)+'</td><td>'+(l.fim?'Concluída · '+esc(l.quando):(l.feitas?'Em andamento ('+l.feitas+' respondidas)':'Não iniciada'))+'</td><td>'+(l.feitas?l.first+' de '+l.total:'—')+'</td><td>'+(l.stars?'★'.repeat(l.stars):'—')+'</td><td>'+(l.obra?'✔':'—')+'</td><td>'+(l.tempo?fmtMin(l.tempo):'—')+'</td></tr>').join('')+'</table></div>'+
   '<h3>Histórico por dia</h3>'+(histDias.length?'<div class="scroll"><table class="tb rel"><tr><th>Dia</th><th>Tempo</th><th>Questões</th><th>Acerto de 1ª</th><th>Aulas</th></tr>'+histDias.map(h=>'<tr><td>'+esc(h.dia)+'</td><td>'+fmtMin(h.tempo)+'</td><td>'+h.q+'</td><td>'+h.pct+'%</td><td>'+(h.aulas.join(', ')||'—')+'</td></tr>').join('')+'</table></div>':'<p class="mut">Ainda sem atividade registrada.</p>')+
   '<h3>Caderno de Erros (errou ou precisou de dica)</h3>'+(erros.length ? Object.keys(porAula).sort((a,b)=>a-b).map(n => '<details><summary><b>Aula '+n+'</b> · '+porAula[n].length+' questão(ões)</summary><ul>'+porAula[n].map(e=>'<li>'+(e.ok?'<span class="pill">acertou na 2ª</span> ':'<span class="pill" style="background:var(--no2);color:var(--no)">errou</span> ')+esc(e.q)+'</li>').join('')+'</ul></details>').join('') : '<p class="mut">Nenhum erro registrado até agora.</p>')+
   '<h3>Últimos acessos</h3>'+(logins.length?'<ul>'+logins.map(e=>'<li>'+esc(new Date(e.ts).toLocaleString('pt-BR'))+' · '+esc(e.dev||'aparelho?')+(e.ip?' · IP '+esc(String(e.ip).replace(/\.\d+$/,'.x')):'')+'</li>').join('')+'</ul>':'<p class="mut">Nenhum login registrado.</p>')+
   '<p class="note">Ilha dos Blocos: '+blocos+' blocos construídos. Tempo de estudo = tempo ativo nas aulas (pausas acima de 5 minutos não contam).</p></section>';

  const txt = ['Relatório de '+al.nome+' — '+new Date().toLocaleDateString('pt-BR'),
    'Aulas concluídas: '+done+'/'+A.length+' · acertos de primeira: '+pctGeral+'% · tempo: '+fmtMin(tempoTotal)+' · estrelas: '+totStars,
    ...linhas.filter(l=>l.feitas).map(l=>'Aula '+l.a.n+' ('+l.a.titulo+'): '+(l.fim?'concluída':'em andamento')+', '+l.first+'/'+l.total+' de primeira, '+l.stars+'★, construção '+(l.obra?'ok':'pendente')+', '+fmtMin(l.tempo)),
    'Erros:', ...erros.map(e=>'- Aula '+e.aula+': '+e.q+(e.ok?' (acertou na 2ª)':' (errou)'))].join('\n');
  return {html, txt};
}
window.CONTA_strip = strip;
})();
