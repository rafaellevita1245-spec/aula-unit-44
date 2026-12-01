/* Missões Surpresa: um assunto diferente no meio de cada aula (intercalação) */
(function(){
const g = window.G, row = (...x) => '<div class="gfxrow">'+x.join('')+'</div>';
const M = {
1:{tema:'Formas por toda parte', intro:'Figuras planas são formas "achatadas", que cabem no papel. <b>Lados</b> são as linhas; <b>vértices</b> são os cantinhos onde os lados se encontram.', vis:row(g.poly(3),g.poly(4),g.poly(5),g.poly(0)),
 qs:[
  {type:'mc', q:'Quantos lados tem esta figura?'+row(g.poly(3,110)), o:['3','4','5','6'], a:0, h:'Passe o dedo por cada linha.', e:'É um triângulo: 3 lados.'},
  {type:'mc', q:'Como se chama a figura com 4 lados iguais e 4 cantos retos?', o:['triângulo','retângulo comprido','quadrado','círculo','pentágono'], a:2, h:'Pense num azulejo.', e:'Quadrado: 4 lados iguais e 4 ângulos retos.'},
  {type:'num', q:'Quantos vértices (cantinhos) tem esta figura?'+row(g.poly(6,110,'#ffc23d')), a:['6'], h:'Conte os cantinhos, um por um.', e:'É um hexágono: 6 vértices.'},
  {type:'mc', q:'Qual destas figuras NÃO tem vértices?', o:[g.poly(3,60),g.poly(4,60),g.poly(0,60),g.poly(5,60)], a:2, h:'Qual não tem cantinho nenhum?', e:'O círculo é todo redondo: não tem vértices.'},
  {type:'num', q:'A placa de PARE tem a forma de um octógono. Quantos lados ela tem?', a:['8'], h:'"Octo" quer dizer oito (como polvo = octopus, com 8 braços).', e:'Octógono: 8 lados.'}
 ]},
2:{tema:'Dinheiro na mão', intro:'Nosso dinheiro é o <b>Real (R$)</b>. Tem notas de 2, 5, 10, 20, 50 e 100 e moedas de centavos e de 1 real. <b>100 centavos = 1 real</b>.', vis:row(g.note(2),g.note(5),g.note(10),g.coin('R$ 1'),g.coin('50¢')),
 qs:[
  {type:'num', q:'Quantos reais há aqui?'+row(g.note(10),g.note(5),g.coin('R$ 1'),g.coin('R$ 1')), a:['17'], h:'10 + 5 + 1 + 1.', e:'R$ 17.'},
  {type:'mc', q:'Qual combinação dá exatamente R$ 25?', o:['R$ 20 + R$ 5','R$ 10 + R$ 10 + R$ 2','R$ 20 + R$ 2 + R$ 2','R$ 10 + R$ 5 + R$ 5','R$ 50 − R$ 20'], a:0, h:'Some cada opção.', e:'20 + 5 = 25.'},
  {type:'num', q:'Comprei um suco de R$ 4 e paguei com uma nota de R$ 10. Quantos reais de troco recebi?', a:['6'], h:'Troco = o que dei − o preço.', e:'10 − 4 = R$ 6.'},
  {type:'mc', q:'Quantas moedas de 50 centavos são necessárias para formar R$ 2?', o:['2','3','4','5','8'], a:2, h:'2 moedas de 50¢ fazem R$ 1.', e:'R$ 1 = 2 moedas; R$ 2 = 4 moedas.'},
  {type:'num', q:'Lia tem 3 notas de R$ 20 e 1 nota de R$ 5. Quantos reais ela tem?', a:['65'], h:'3 × 20 primeiro.', e:'60 + 5 = R$ 65.'}
 ]},
3:{tema:'Que horas são?', intro:'No relógio de ponteiros, o <b>ponteiro pequeno</b> mostra a hora e o <b>ponteiro grande</b> mostra os minutos. Cada número vale 5 minutos para o ponteiro grande.', vis:row(g.clock(3,0),g.clock(8,30)),
 qs:[
  {type:'mc', q:'Que horas o relógio marca?'+row(g.clock(3,0)), o:['3h','12h15','9h','3h30'], a:0, h:'Ponteiro grande no 12 = hora exata.', e:'Pequeno no 3, grande no 12: 3 horas.'},
  {type:'mc', q:'E agora?'+row(g.clock(7,30)), o:['6h30','7h30','7h','6h35'], a:1, h:'Grande no 6 = 30 minutos. O pequeno está entre o 7 e o 8.', e:'7h30 (sete e meia).'},
  {type:'mc', q:'Que horas são?'+row(g.clock(10,15)), o:['10h15','3h50','10h03','11h15'], a:0, h:'Grande no 3 = 15 minutos.', e:'10h15.'},
  {type:'num', q:'Um filme começa às 14h e dura 2 horas. A que horas termina? (só o número)', a:['16'], h:'Some 2 horas.', e:'14h + 2h = 16h (4 da tarde).'},
  {type:'num', q:'Quantos minutos há em 2 horas e meia?', a:['150'], h:'1 hora = 60 minutos; meia hora = 30.', e:'60 + 60 + 30 = 150 minutos.'}
 ]},
4:{tema:'Detetive de padrões', intro:'Uma <b>sequência</b> segue uma regra escondida. Descubra quanto ela muda de um termo para o próximo e você acha o que vem depois!', vis:'<p class="big">2, 4, 6, 8, <span style="color:#ff6b4a">?</span></p>',
 qs:[
  {type:'num', q:'Qual é o próximo número? 2, 5, 8, 11, ___', a:['14'], h:'Quanto aumenta de um para o outro?', e:'Soma 3 a cada vez: 14.'},
  {type:'num', q:'Qual é o próximo? 1, 2, 4, 8, 16, ___', a:['32'], h:'Não é somar: cada número é o dobro do anterior.', e:'16 × 2 = 32.'},
  {type:'mc', q:'Qual figura vem a seguir? '+g.mini('tri')+g.mini('cir')+g.mini('sq')+g.mini('tri')+g.mini('cir')+g.mini('sq')+g.mini('tri')+' ___', o:[g.mini('tri')+' triângulo',g.mini('cir')+' círculo',g.mini('sq')+' quadrado'], a:1, h:'O grupo de 3 figuras se repete.', e:'Depois do triângulo vem o círculo.'},
  {type:'num', q:'Qual é o próximo? 100, 90, 81, 73, 66, ___', a:['60'], h:'As diferenças são 10, 9, 8, 7…', e:'Agora tira 6: 66 − 6 = 60.'},
  {type:'num', q:'Qual é o próximo? 1, 4, 9, 16, ___', a:['25'], h:'1×1, 2×2, 3×3, 4×4…', e:'5 × 5 = 25.'}
 ]},
5:{tema:'Lendo gráficos', intro:'O <b>gráfico de barras</b> mostra quantidades com barras: quanto mais alta, maior o número. Leia sempre o título e os números do lado.', vis:'<p><b>Fruta preferida da turma do 5º ano</b></p>'+row(g.bars(['Açaí','Cupuaçu','Banana','Tucumã'],[9,6,4,7])),
 qs:[
  {type:'mc', q:'Qual fruta foi a mais votada?', o:['Açaí','Cupuaçu','Banana','Tucumã'], a:0, h:'A barra mais alta.', e:'Açaí: 9 votos.'},
  {type:'num', q:'Quantos alunos votaram em tucumã?', a:['7'], h:'Siga o topo da barra até os números do lado.', e:'7 votos.'},
  {type:'num', q:'Quantos alunos votaram ao todo?', a:['26'], h:'Some todas as barras.', e:'9 + 6 + 4 + 7 = 26.'},
  {type:'num', q:'Quantos votos o açaí teve A MAIS que a banana?', a:['5'], h:'"A mais" = diferença.', e:'9 − 4 = 5.'},
  {type:'mc', q:'Qual fruta teve exatamente 1 voto a mais que o cupuaçu?', o:['Açaí','Banana','Tucumã','Nenhuma'], a:2, h:'Cupuaçu tem 6.', e:'Tucumã tem 7 = 6 + 1.'}
 ]},
6:{tema:'Caçadores de polígonos', intro:'<b>Polígono</b> é uma figura fechada feita só de linhas retas. O nome depende do número de lados: 3 triângulo, 4 quadrilátero, 5 pentágono, 6 hexágono, 8 octógono.', vis:row(g.poly(3,70),g.poly(4,70),g.poly(5,70),g.poly(6,70),g.poly(8,70)),
 qs:[
  {type:'mc', q:'Qual é o nome desta figura?'+row(g.poly(5,110,'#8b5cf6')), o:['quadrado','pentágono','hexágono','octógono','triângulo'], a:1, h:'Conte os lados.', e:'5 lados: pentágono.'},
  {type:'mc', q:'E desta?'+row(g.poly(6,110,'#ff6b4a')), o:['pentágono','hexágono','octógono','heptágono','quadrado'], a:1, h:'Igual aos alvéolos de uma colmeia.', e:'6 lados: hexágono.'},
  {type:'num', q:'Quantos triângulos você encontra nesta figura? (conte todos, pequenos e grandes)'+row(g.squareDiag()), a:['8'], h:'Conte os 4 pequenos. Depois procure triângulos maiores formados por 2 pequenos juntos.', e:'4 pequenos + 4 grandes (metades do quadrado) = 8.'},
  {type:'mc', q:'Qual destas figuras é um polígono?', o:[g.poly(3,60),g.poly(0,60),g.openShape()], a:0, h:'Polígono: fechado e só com linhas retas.', e:'O círculo é curvo e a outra figura é aberta.'},
  {type:'num', q:'Quantos lados têm, juntos, um triângulo, um quadrado e um hexágono?', a:['13'], h:'3 + 4 + 6.', e:'13 lados.'}
 ]},
7:{tema:'Medindo o mundo', intro:'Para medir comprimentos usamos <b>milímetro (mm)</b>, <b>centímetro (cm)</b>, <b>metro (m)</b> e <b>quilômetro (km)</b>. <b>1 m = 100 cm</b> e <b>1 km = 1.000 m</b>.', vis:row(g.ruler(5)),
 qs:[
  {type:'num', q:'Quantos centímetros mede a fita verde?'+row(g.ruler(7)), a:['7'], h:'Ela começa no 0. Onde ela termina?', e:'7 cm.'},
  {type:'mc', q:'Qual unidade é melhor para medir a distância entre Manaus e Manacapuru?', o:['milímetro','centímetro','metro','quilômetro'], a:3, h:'É uma viagem de carro.', e:'Distâncias entre cidades: quilômetros.'},
  {type:'num', q:'1 metro tem quantos centímetros?', a:['100'], h:'"Centi" = cem.', e:'1 m = 100 cm.'},
  {type:'num', q:'Uma fita de 2 metros foi cortada em pedaços de 25 cm. Quantos pedaços?', a:['8'], h:'2 m = 200 cm. Quantos 25 cabem em 200?', e:'200 ÷ 25 = 8 pedaços.'},
  {type:'mc', q:'Qual é a altura mais provável de uma porta?', o:['2 cm','2 m','20 m','2 km'], a:1, h:'Um adulto passa por ela.', e:'Cerca de 2 metros.'}
 ]},
8:{tema:'Qual é a chance?', intro:'Alguns acontecimentos são <b>certos</b>, outros <b>impossíveis</b>, e outros <b>prováveis</b>. Quanto mais formas de acontecer, maior a chance.', vis:row(g.die(1),g.die(2),g.die(3),g.die(4),g.die(5),g.die(6)),
 qs:[
  {type:'mc', q:'Jogando um dado comum, é IMPOSSÍVEL sair:', o:['1','4','6','7'], a:3, h:'Quais números o dado tem?', e:'O dado vai de 1 a 6: o 7 é impossível.'},
  {type:'mc', q:'Num saco há 8 bolas vermelhas e 2 azuis. Tirando uma sem olhar, é mais provável sair:', o:['vermelha','azul','as duas têm a mesma chance','verde'], a:0, h:'Tem mais de qual cor?', e:'Há mais vermelhas (8 contra 2).'},
  {type:'num', q:'Quantos resultados diferentes um dado comum pode dar?', a:['6'], h:'Conte as faces.', e:'1, 2, 3, 4, 5 ou 6: 6 resultados.'},
  {type:'mc', q:'Jogando um dado, o que é MAIS provável?', o:['sair número par','sair o 6','as duas coisas têm a mesma chance'], a:0, h:'Quantos números pares existem no dado?', e:'Par: 2, 4 ou 6 (3 chances). Sair 6: só 1 chance.'},
  {type:'num', q:'Jogando uma moeda e um dado juntos, quantos resultados diferentes são possíveis? (exemplo: cara e 3)', a:['12'], h:'Lembra das combinações? Multiplique.', e:'2 lados × 6 faces = 12.'}
 ]},
9:{tema:'Torres de cubinhos', intro:'Para contar cubinhos empilhados, conte <b>coluna por coluna</b> e depois some. Um cubo tem <b>6 faces</b>, como um dado.', vis:row(g.cubes([1,2,3])),
 qs:[
  {type:'num', q:'Quantos cubinhos há aqui?'+row(g.cubes([3,2,1])), a:['6'], h:'3 + 2 + 1.', e:'6 cubinhos.'},
  {type:'num', q:'E aqui?'+row(g.cubes([2,2,2,2])), a:['8'], h:'4 colunas de 2.', e:'4 × 2 = 8.'},
  {type:'num', q:'Quantos cubinhos?'+row(g.cubes([4,1,3])), a:['8'], h:'Conte cada coluna.', e:'4 + 1 + 3 = 8.'},
  {type:'mc', q:'Quantas faces tem um cubo?', o:['4','6','8','12'], a:1, h:'Pense num dado.', e:'6 faces.'},
  {type:'num', q:'Uma torre tem 5 andares, com 3 cubinhos em cada andar. Quantos cubinhos ao todo?', a:['15'], h:'Andares × cubinhos por andar.', e:'5 × 3 = 15.'}
 ]},
10:{tema:'Calendário', intro:'<b>1 semana = 7 dias</b>, <b>1 ano = 12 meses</b>. Abril, junho, setembro e novembro têm 30 dias; fevereiro tem 28 (ou 29); os outros meses têm 31.', vis:'<p class="big">7 dias · 12 meses · 365 dias</p>',
 qs:[
  {type:'num', q:'Quantos dias há em 3 semanas?', a:['21'], h:'3 × 7.', e:'21 dias.'},
  {type:'mc', q:'Qual mês tem 28 dias (ou 29 no ano bissexto)?', o:['janeiro','fevereiro','abril','dezembro'], a:1, h:'É o mês mais curto.', e:'Fevereiro.'},
  {type:'num', q:'Hoje é 29 de dezembro. Quantos dias faltam para 1º de janeiro?', a:['3'], h:'Conte: 30, 31, 1.', e:'3 dias (dezembro tem 31 dias).'},
  {type:'mc', q:'Qual destes meses tem 31 dias?', o:['abril','junho','setembro','dezembro','novembro'], a:3, h:'Veja a lista dos meses de 30 dias.', e:'Dezembro tem 31 dias.'},
  {type:'num', q:'Quantos meses há em 2 anos e meio?', a:['30'], h:'1 ano = 12 meses; meio ano = 6.', e:'12 + 12 + 6 = 30 meses.'}
 ]}
};
(window.AULAS||[]).forEach(a => { a.miss = M[a.n]; });
})();
