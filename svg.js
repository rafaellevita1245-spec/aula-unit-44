/* Desenhos em SVG usados nas Missões Surpresa (relógios, dinheiro, formas, gráficos, régua, dado, cubinhos) */
window.G = {
 clock(h, m, s){ s = s || 130; const c = s/2, r = c-6;
  const hand = (ang, len, w, col) => { const a = (ang-90)*Math.PI/180; return '<line x1="'+c+'" y1="'+c+'" x2="'+(c+len*Math.cos(a)).toFixed(1)+'" y2="'+(c+len*Math.sin(a)).toFixed(1)+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>'; };
  let t = ''; for (let i=0;i<12;i++){ const a=(i*30-90)*Math.PI/180; t+='<line x1="'+(c+(r-2)*Math.cos(a)).toFixed(1)+'" y1="'+(c+(r-2)*Math.sin(a)).toFixed(1)+'" x2="'+(c+(r-10)*Math.cos(a)).toFixed(1)+'" y2="'+(c+(r-10)*Math.sin(a)).toFixed(1)+'" stroke="#2b2340" stroke-width="3"/>'; }
  const num = [12,3,6,9].map((n,i)=>{ const a=(i*90-90)*Math.PI/180; return '<text x="'+(c+(r-22)*Math.cos(a)).toFixed(1)+'" y="'+(c+(r-22)*Math.sin(a)+6).toFixed(1)+'" text-anchor="middle" font-size="16" font-weight="800" fill="#2b2340">'+n+'</text>'; }).join('');
  return '<svg class="gfx" width="'+s+'" height="'+s+'" viewBox="0 0 '+s+' '+s+'"><circle cx="'+c+'" cy="'+c+'" r="'+r+'" fill="#fff" stroke="#ff6b4a" stroke-width="6"/>'+t+num+hand((h%12+m/60)*30, r*.5, 6, '#2b2340')+hand(m*6, r*.75, 4, '#0f9a95')+'<circle cx="'+c+'" cy="'+c+'" r="5" fill="#2b2340"/></svg>';
 },
 poly(n, s, col){ s = s || 90; col = col || '#0f9a95'; const c = s/2, r = c-6;
  if (!n) return '<svg class="gfx" width="'+s+'" height="'+s+'" viewBox="0 0 '+s+' '+s+'"><circle cx="'+c+'" cy="'+c+'" r="'+r+'" fill="'+col+'" opacity=".85"/></svg>';
  const off = n===4 ? 45 : -90; let p = [];
  for (let i=0;i<n;i++){ const a=(off+i*360/n)*Math.PI/180; p.push((c+r*Math.cos(a)).toFixed(1)+','+(c+r*Math.sin(a)).toFixed(1)); }
  return '<svg class="gfx" width="'+s+'" height="'+s+'" viewBox="0 0 '+s+' '+s+'"><polygon points="'+p.join(' ')+'" fill="'+col+'" opacity=".85" stroke="#2b2340" stroke-width="2"/></svg>';
 },
 openShape(){ return '<svg class="gfx" width="90" height="90" viewBox="0 0 90 90"><polyline points="10,70 30,20 50,70 75,20" fill="none" stroke="#0f9a95" stroke-width="6" stroke-linecap="round"/></svg>'; },
 note(v){ const cols = {2:'#7fa7c9',5:'#a782c9',10:'#e0675a',20:'#f2c14e',50:'#d99155',100:'#5b8fd9'};
  return '<svg class="gfx" width="118" height="60" viewBox="0 0 118 60"><rect x="2" y="2" width="114" height="56" rx="8" fill="'+(cols[v]||'#ccc')+'" stroke="#2b2340" stroke-width="2"/><circle cx="88" cy="30" r="16" fill="rgba(255,255,255,.45)"/><text x="12" y="38" font-size="20" font-weight="800" fill="#2b2340">R$ '+v+'</text></svg>'; },
 coin(label){ return '<svg class="gfx" width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25" fill="#f5c542" stroke="#b8860b" stroke-width="3"/><text x="28" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="#6b4a00">'+label+'</text></svg>'; },
 bars(labels, vals){ const W = 340, H = 190, max = Math.max.apply(null, vals), bw = 50, gap = (W-40-labels.length*bw)/(labels.length);
  let g = '<line x1="34" y1="10" x2="34" y2="150" stroke="#2b2340" stroke-width="2"/><line x1="34" y1="150" x2="'+(W-4)+'" y2="150" stroke="#2b2340" stroke-width="2"/>';
  for (let k=0;k<=max;k+=2){ const y = 150-k*130/max; g += '<text x="28" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="#6d6483">'+k+'</text><line x1="34" y1="'+y+'" x2="'+(W-4)+'" y2="'+y+'" stroke="#e8dcc6" stroke-dasharray="3 4"/>'; }
  labels.forEach((l,i)=>{ const x = 40+gap/2+i*(bw+gap), h = vals[i]*130/max; g += '<rect x="'+x+'" y="'+(150-h)+'" width="'+bw+'" height="'+h+'" rx="6" fill="'+['#ff6b4a','#0f9a95','#ffc23d','#8b5cf6'][i%4]+'"/><text x="'+(x+bw/2)+'" y="170" text-anchor="middle" font-size="13" font-weight="800" fill="#2b2340">'+l+'</text>'; });
  return '<svg class="gfx" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" style="max-width:100%;height:auto">'+g+'</svg>'; },
 ruler(cm){ let g = '<rect x="10" y="44" width="320" height="40" rx="4" fill="#ffe9a8" stroke="#2b2340" stroke-width="2"/>';
  for (let i=0;i<=10;i++){ const x = 20+i*30; g += '<line x1="'+x+'" y1="44" x2="'+x+'" y2="62" stroke="#2b2340" stroke-width="2"/><text x="'+x+'" y="78" text-anchor="middle" font-size="12" font-weight="800">'+i+'</text>'; if (i<10) g += '<line x1="'+(x+15)+'" y1="44" x2="'+(x+15)+'" y2="54" stroke="#2b2340"/>'; }
  g += '<rect x="20" y="16" width="'+(cm*30-10)+'" height="18" rx="4" fill="#0f9a95"/><polygon points="'+(20+cm*30-10)+',16 '+(20+cm*30)+',25 '+(20+cm*30-10)+',34" fill="#2b2340"/>';
  return '<svg class="gfx" width="340" height="92" viewBox="0 0 340 92" style="max-width:100%;height:auto">'+g+'</svg>'; },
 die(n){ const P = {1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[1,3],[3,1],[3,3]],5:[[1,1],[1,3],[2,2],[3,1],[3,3]],6:[[1,1],[1,2],[1,3],[3,1],[3,2],[3,3]]};
  return '<svg class="gfx" width="56" height="56" viewBox="0 0 56 56"><rect x="3" y="3" width="50" height="50" rx="10" fill="#fff" stroke="#2b2340" stroke-width="3"/>'+P[n].map(([r,c])=>'<circle cx="'+(c*14)+'" cy="'+(r*14)+'" r="5" fill="#2b2340"/>').join('')+'</svg>'; },
 cubes(hs){ const s = 26, dx = s*0.5, dy = s*0.3; const W = hs.length*s+dx+10, H = Math.max.apply(null,hs)*s+dy+10;
  let g = ''; hs.forEach((h,i)=>{ for (let k=0;k<h;k++){ const x = 4+i*s, y = H-6-(k+1)*s;
   g += '<polygon points="'+x+','+(y+dy)+' '+(x+dx)+','+y+' '+(x+s+dx)+','+y+' '+(x+s)+','+(y+dy)+'" fill="#ffd36b" stroke="#2b2340"/>'+
        '<polygon points="'+(x+s)+','+(y+dy)+' '+(x+s+dx)+','+y+' '+(x+s+dx)+','+(y+s)+' '+(x+s)+','+(y+s+dy)+'" fill="#e0a92e" stroke="#2b2340"/>'+
        '<rect x="'+x+'" y="'+(y+dy)+'" width="'+s+'" height="'+s+'" fill="#ffc23d" stroke="#2b2340"/>'; } });
  return '<svg class="gfx" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+g+'</svg>'; },
 squareDiag(){ return '<svg class="gfx" width="120" height="120" viewBox="0 0 120 120"><rect x="10" y="10" width="100" height="100" fill="#d6f3f1" stroke="#2b2340" stroke-width="3"/><line x1="10" y1="10" x2="110" y2="110" stroke="#2b2340" stroke-width="3"/><line x1="110" y1="10" x2="10" y2="110" stroke="#2b2340" stroke-width="3"/></svg>'; },
 mini(kind){ const m = {tri:'<polygon points="12,3 21,21 3,21" fill="#ff6b4a"/>', cir:'<circle cx="12" cy="12" r="9" fill="#0f9a95"/>', sq:'<rect x="4" y="4" width="16" height="16" fill="#ffc23d"/>'};
  return '<svg class="gfx" width="26" height="26" viewBox="0 0 24 24" style="vertical-align:middle">'+m[kind]+'</svg>'; }
};
