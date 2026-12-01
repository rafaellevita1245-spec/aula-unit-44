/* Conteúdo das 10 primeiras aulas — Intensivo de férias (Duda · CMM 6º ano)
   Textos de leitura são originais, escritos para estudo. */
window.AULAS = [
/* ================= AULA 1 ================= */
{
 n:1, dia:'Seg · 14/12', titulo:'Os números têm endereço',
 mat:{ tema:'Ordens e classes',
  video:'videos/aula01.mp4', videoNota:'Vídeo do papai (primeira parte). Depois assista à explicação completa logo abaixo.',
  yt:'ordens e classes sistema de numeração decimal 5º ano',
  slides:[
   {t:'O 10 é o número mágico', v:'<div class="blocks"><span class="b u"></span>×10<span class="arrow">→</span><span class="b d">1 dezena</span>×10<span class="arrow">→</span><span class="b c">1 centena</span></div>', s:'Nosso sistema de números funciona em grupos de dez. Dez unidades formam uma dezena. Dez dezenas formam uma centena. Dez centenas formam um milhar. É por isso que ele se chama sistema decimal.'},
   {t:'Cada lugar é uma ordem', v:'<div class="pv"><div><b>3ª</b>centena</div><div><b>2ª</b>dezena</div><div><b>1ª</b>unidade</div></div><p class="big">7 4 2</p>', s:'Cada algarismo mora numa casa chamada ordem. Contamos as ordens da direita para a esquerda. No número setecentos e quarenta e dois, o dois está na primeira ordem, as unidades. O quatro está na segunda ordem, as dezenas. E o sete na terceira ordem, as centenas.'},
   {t:'Três ordens formam uma classe', v:'<table class="qo"><tr><th colspan="3">Milhões</th><th colspan="3">Milhares</th><th colspan="3">Unidades simples</th></tr><tr><td>C</td><td>D</td><td>U</td><td>C</td><td>D</td><td>U</td><td>C</td><td>D</td><td>U</td></tr><tr class="dg"><td></td><td></td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr></table>', s:'As ordens se juntam de três em três e formam as classes. A primeira classe é a das unidades simples. A segunda é a dos milhares. A terceira é a dos milhões. Por isso usamos o ponto para separar o número de três em três: dois milhões, trezentos e quarenta e cinco mil, seiscentos e setenta e oito.'},
   {t:'O mesmo algarismo vale coisas diferentes', v:'<p class="big">5 . 5 5 5</p><div class="chips"><span>5 000</span><span>500</span><span>50</span><span>5</span></div>', s:'Olha que curioso: no número cinco mil quinhentos e cinquenta e cinco, todos os algarismos são cinco, mas cada um vale uma coisa. O primeiro vale cinco mil, o segundo quinhentos, o terceiro cinquenta e o último só cinco. Isso se chama valor posicional: o valor depende do lugar.'},
   {t:'Dica de prova', v:'<p class="big">3.040.105</p><div class="chips"><span>7 ordens</span><span>3 classes</span></div>', s:'Na prova, contar ordens é contar algarismos. Três milhões, quarenta mil, cento e cinco tem sete algarismos, então tem sete ordens. E como o ponto separa em três grupos, tem três classes. Os zeros também contam! Eles guardam o lugar.'}
  ],
  qs:[
   {type:'mc', q:'No número 4.825, qual algarismo ocupa a ordem das centenas?', o:['4','8','2','5'], a:1, h:'Conte da direita para a esquerda: unidade, dezena, centena.', e:'5 é unidade, 2 é dezena e 8 é centena.'},
   {type:'num', q:'Quantas ordens tem o número 1.050.300?', a:['7'], h:'Conte todos os algarismos, inclusive os zeros.', e:'1 0 5 0 3 0 0 → 7 algarismos = 7 ordens.'},
   {type:'num', q:'E quantas classes tem o número 1.050.300?', a:['3'], h:'Os pontos separam as classes.', e:'1 | 050 | 300 → 3 classes: milhões, milhares e unidades simples.'},
   {type:'mc', q:'Em 63.912, o algarismo 3 está na ordem das:', o:['dezenas','centenas','unidades de milhar','dezenas de milhar'], a:2, h:'Depois da centena vem a unidade de milhar.', e:'2 unidade, 1 dezena, 9 centena, 3 unidade de milhar, 6 dezena de milhar.'},
   {type:'num', q:'Qual é o valor posicional do algarismo 7 em 2.704.150?', a:['700000'], h:'O 7 está na ordem das centenas de milhar.', e:'O 7 vale 700.000 (setecentos mil).'},
   {type:'num', q:'Qual número tem 3 unidades de milhar, 4 centenas e 9 unidades?', a:['3409'], h:'Faltam as dezenas: coloque zero no lugar delas.', e:'3 mil + 400 + 0 dezenas + 9 = 3.409.'},
   {type:'mc', q:'Quantas dezenas há, ao todo, no número 340?', o:['3','4','34','340'], a:2, h:'Cada 10 unidades formam 1 dezena. Quantos grupos de 10 cabem em 340?', e:'340 ÷ 10 = 34 dezenas. (O algarismo das dezenas é 4, mas o TOTAL de dezenas é 34.)'},
   {type:'mc', q:'Um estádio tem 44.300 lugares. Esse número tem:', o:['4 ordens e 2 classes','5 ordens e 2 classes','5 ordens e 3 classes','6 ordens e 2 classes','3 ordens e 5 classes'], a:1, h:'Conte os algarismos e depois os grupos separados pelo ponto.', e:'44.300 tem 5 algarismos (5 ordens) e 2 grupos (2 classes).'}
  ]},
 desafio:{type:'num', q:'Usando os algarismos 3, 0, 7 e 5, cada um uma única vez, qual é o MENOR número de 4 algarismos que dá para formar?', a:['3057'], h:'O zero não pode ficar na frente, senão o número teria só 3 algarismos.', e:'O menor começa pelo menor algarismo que não é zero (3), depois 0, 5 e 7: 3.057.'},
 port:{ tema:'Localizar informação no texto',
  dica:'<b>Regra de ouro:</b> a resposta está escrita no texto. Ache a <b>palavra-chave</b> da pergunta, volte ao texto e encontre o trecho que prova a resposta.',
  texto:{img:'img/aula1.jpg', titulo:'Passeio no Encontro das Águas', tipo:'Narrativa', paras:[
   'Na sexta-feira, às sete e meia da manhã, a turma do 5º ano saiu do porto, em Manaus, num barco azul chamado Boto Feliz. Lia levou um caderno de capa verde, porque queria anotar tudo.',
   'O guia, seu Raimundo, apontou para a água e explicou: — Aqui o Rio Negro, de água escura, encontra o Rio Solimões, de água barrenta. Os dois correm lado a lado por vários quilômetros sem se misturar.',
   '— Por que eles não se misturam? — perguntou Caio.',
   '— Porque são diferentes: o Negro é mais quente e mais lento; o Solimões é mais frio e mais rápido — respondeu o guia.',
   'Lia colocou a mão na água dos dois lados do barco e sentiu a diferença. Anotou no caderno: "Negro: quentinho. Solimões: fresquinho."',
   'Na volta, a professora Marta prometeu que, na semana seguinte, cada aluno faria um desenho do passeio.']},
  qs:[
   {type:'mc', q:'A que horas o barco saiu?', o:['7h','7h30','8h30','9h','meio-dia'], a:1, h:'Procure no 1º parágrafo.', e:'"às sete e meia da manhã" = 7h30.'},
   {type:'mc', q:'Qual era o nome do barco?', o:['Boto Rosa','Encontro das Águas','Boto Feliz','Rio Negro','Barco Azul'], a:2, h:'O barco era azul, mas qual era o NOME dele?', e:'"num barco azul chamado Boto Feliz".'},
   {type:'mc', q:'Segundo o guia, qual rio tem água barrenta?', o:['Rio Negro','Rio Solimões','Rio Amazonas','os dois','nenhum'], a:1, h:'Veja o 2º parágrafo.', e:'"o Rio Solimões, de água barrenta".'},
   {type:'mc', q:'Quem perguntou por que os rios não se misturam?', o:['Lia','Seu Raimundo','Professora Marta','Caio','O piloto'], a:3, h:'Procure a pergunta com travessão.', e:'"— Por que eles não se misturam? — perguntou Caio."'},
   {type:'mc', q:'O que a professora prometeu?', o:['Uma prova sobre os rios','Um novo passeio','Que cada aluno faria um desenho do passeio','Ler um livro sobre o Boto','Um banho de rio'], a:2, h:'Último parágrafo.', e:'"cada aluno faria um desenho do passeio".'},
   {type:'mc', q:'Por que Lia levou um caderno?', o:['Para desenhar o boto','Porque queria anotar tudo','Porque a professora pediu','Para fazer a lição de casa','Para mostrar ao guia'], a:1, h:'A palavra "porque" no 1º parágrafo dá a resposta.', e:'"porque queria anotar tudo".'}
  ]}
},
/* ================= AULA 2 ================= */
{
 n:2, dia:'Ter · 15/12', titulo:'Ler e escrever números grandes',
 mat:{ tema:'Leitura, escrita e decomposição',
  yt:'leitura e escrita de números naturais por extenso decomposição',
  slides:[
   {t:'Primeiro, separe em classes', v:'<p class="big">1234567 → 1.234.567</p>', s:'Para ler um número grande, primeiro separe os algarismos de três em três, começando pela direita. Um, dois, três, quatro, cinco, seis, sete vira um ponto dois três quatro ponto cinco seis sete.'},
   {t:'Leia classe por classe', v:'<div class="chips"><span>1 milhão</span><span>234 mil</span><span>567</span></div>', s:'Depois leia cada grupo e diga o nome da classe: um milhão, duzentos e trinta e quatro mil, quinhentos e sessenta e sete. A última classe não precisa de nome.'},
   {t:'O zero guarda o lugar', v:'<p class="big">2.005.040</p><p>dois milhões, cinco mil e quarenta</p>', s:'Quando aparece zero, ele não é lido, mas é muito importante: guarda o lugar. Dois ponto zero zero cinco ponto zero quatro zero se lê dois milhões, cinco mil e quarenta.'},
   {t:'Decompor é desmontar', v:'<p class="big">48.306</p><p>40.000 + 8.000 + 300 + 6</p>', s:'Decompor é desmontar o número pelo valor de cada algarismo. Quarenta e oito mil trezentos e seis é igual a quarenta mil, mais oito mil, mais trezentos, mais seis. O zero das dezenas não entra na soma.'},
   {t:'Do texto para os algarismos', v:'<p>"trinta mil e dezoito"</p><table class="qo"><tr><td>3</td><td>0</td><td>0</td><td>1</td><td>8</td></tr></table>', s:'Para escrever com algarismos, imagine o quadro de ordens. Trinta mil e dezoito: três na dezena de milhar, zero no milhar, zero na centena, um na dezena e oito na unidade. Fica trinta mil e dezoito: três, zero, zero, um, oito.'},
   {t:'Cuidado com a armadilha', v:'<p class="big ok">cento e dois mil = 102.000</p><p class="big no">100.2000 ✗</p>', s:'Cuidado! Cento e dois mil é cento e dois, seguido da classe dos milhares: cento e dois ponto zero zero zero. Cada classe tem sempre três algarismos.'}
  ],
  qs:[
   {type:'num', q:'Escreva com algarismos: duzentos e cinco mil e trinta.', a:['205030'], h:'Classe dos milhares: 205. Classe das unidades: 030.', e:'205.030'},
   {type:'mc', q:'Como se lê 3.070.400?', o:['três milhões, setenta mil e quatrocentos','três milhões, sete mil e quatrocentos','trezentos e sete mil e quatrocentos','três milhões, setecentos e quatro mil','trinta milhões, setenta mil e quatrocentos'], a:0, h:'Separe: 3 | 070 | 400.', e:'3 milhões, 070 mil (setenta mil), 400.'},
   {type:'num', q:'Quanto é 60.000 + 5.000 + 20 + 7?', a:['65027'], h:'Faltam as centenas: elas ficam zero.', e:'65.027'},
   {type:'mc', q:'Qual é a decomposição correta de 90.405?', o:['90.000 + 400 + 5','9.000 + 400 + 5','90.000 + 40 + 5','900 + 40 + 5','90.000 + 4.000 + 5'], a:0, h:'O 4 está na ordem das centenas.', e:'9 dezenas de milhar (90.000) + 4 centenas (400) + 5 unidades.'},
   {type:'num', q:'Escreva com algarismos: um milhão e oitenta mil.', a:['1080000'], h:'Classes: 1 | 080 | 000.', e:'1.080.000'},
   {type:'mc', q:'A população de uma cidade aparece como "dois milhões, sessenta mil e nove habitantes". Em algarismos, isso é:', o:['2.060.009','2.600.009','2.060.900','2.000.069','2.006.009'], a:0, h:'Sessenta mil → classe dos milhares = 060. Nove → classe das unidades = 009.', e:'2 | 060 | 009 = 2.060.009'},
   {type:'num', q:'"Quinhentos mil e um" tem quantos algarismos?', a:['6'], h:'Escreva primeiro: 500.001.', e:'500.001 → 6 algarismos.'},
   {type:'order', q:'Toque nos números do MENOR para o MAIOR:', items:['setecentos e sete','sete mil e sete','sete mil e setenta','setenta mil e sete'], h:'Escreva cada um com algarismos: 707, 7.007, 7.070, 70.007.', e:'707 < 7.007 < 7.070 < 70.007'}
  ]},
 desafio:{type:'num', q:'Pensei num número que tem exatamente 3 classes e todos os algarismos dele são 1. Ele é o MAIOR número possível com essas regras. Que número é?', a:['111111111'], h:'3 classes completas = 9 algarismos.', e:'111.111.111 (cento e onze milhões, cento e onze mil, cento e onze).'},
 port:{ tema:'Tema do texto',
  dica:'<b>Tema</b> é o assunto principal, aquilo de que o texto trata do começo ao fim. Não confunda com um <b>detalhe</b>, que aparece só em uma parte. Teste: "o texto inteiro fala disso?"',
  texto:{img:'img/aula2.jpg', titulo:'O dia em que faltou energia', tipo:'Narrativa', paras:[
   'Era terça-feira à noite quando, de repente, tudo apagou. A televisão silenciou, o ventilador parou e o celular do papai estava sem bateria.',
   '— E agora? — reclamou Tiago, de braços cruzados.',
   'A mamãe acendeu uma vela vermelha e colocou no meio da mesa. A vovó, que estava passando uns dias lá em casa, sorriu: — No meu tempo, a gente fazia isso quase toda noite.',
   'E começou a contar histórias da sua infância no interior, de quando ia de canoa até a escola. Depois, o papai inventou um jogo de adivinhar sombras na parede: um coelho, um jacaré, um pássaro.',
   'Tiago riu tanto que nem percebeu as horas passarem. Quando a energia voltou, já era quase meia-noite. Ninguém correu para ligar a televisão.',
   '— Mãe — disse Tiago, bocejando —, será que amanhã pode faltar energia de novo?']},
  qs:[
   {type:'mc', q:'Qual é o tema principal do texto?', o:['A falta de energia nas cidades','O valor de estar junto em família','Como consertar uma queda de energia','O medo do escuro','A infância da vovó no interior'], a:1, h:'Qual alternativa vale para o texto inteiro, e não só para um parágrafo?', e:'A queda de energia é só o começo; o texto mostra a família descobrindo como é bom ficar junta.'},
   {type:'mc', q:'Qual trecho mostra que a família gostou da noite?', o:['"tudo apagou"','"reclamou Tiago, de braços cruzados"','"Ninguém correu para ligar a televisão."','"o celular do papai estava sem bateria"','"A mamãe acendeu uma vela vermelha"'], a:2, h:'Procure o que aconteceu quando a energia VOLTOU.', e:'Ninguém quis voltar para a TV: estavam gostando de ficar juntos.'},
   {type:'mc', q:'Qual título combina MELHOR com o tema?', o:['A vela vermelha','Uma noite sem televisão, cheia de alegria','Como a energia elétrica funciona','O celular sem bateria','A canoa da vovó'], a:1, h:'O título deve resumir a ideia principal.', e:'As outras opções falam de detalhes.'},
   {type:'mc', q:'Qual destas informações é apenas um DETALHE?', o:['A família se divertiu junta','Tiago mudou de opinião sobre a noite','A vela era vermelha','A família descobriu outra forma de passar o tempo','Ficar junto pode ser divertido'], a:2, h:'Detalhe é algo que, se sumisse, não mudaria a ideia principal.', e:'A cor da vela não muda o sentido da história.'},
   {type:'mc', q:'Por que Tiago pergunta se pode faltar energia de novo?', o:['Porque tem medo da televisão','Porque gostou da noite com a família','Porque quer dormir cedo','Porque o celular quebrou','Porque a vovó vai embora'], a:1, h:'Compare como ele estava no início e no fim.', e:'No início reclamou; no fim queria repetir a experiência.'}
  ]}
},
/* ================= AULA 3 ================= */
{
 n:3, dia:'Qua · 16/12', titulo:'Quem é maior?',
 mat:{ tema:'Comparar, ordenar e arredondar',
  yt:'comparação de números naturais antecessor sucessor arredondamento',
  slides:[
   {t:'Mais algarismos, número maior', v:'<p class="big">10.000 &gt; 9.999</p>', s:'Para comparar números naturais, primeiro conte os algarismos. Quem tem mais algarismos é maior. Dez mil tem cinco algarismos e nove mil novecentos e noventa e nove tem só quatro. Então dez mil é maior.'},
   {t:'Mesmo tamanho? Compare da esquerda', v:'<p class="big">45.<u>8</u>12 &gt; 45.<u>2</u>18</p>', s:'Se os dois têm a mesma quantidade de algarismos, compare da esquerda para a direita, ordem por ordem. Quarenta e cinco mil oitocentos e doze contra quarenta e cinco mil duzentos e dezoito: o quatro é igual, o cinco é igual, mas oito é maior que dois. Pronto, o primeiro é maior.'},
   {t:'A boca do jacaré', v:'<p class="big">7 &gt; 3 &nbsp;&nbsp; 3 &lt; 7</p>', s:'Os sinais maior que e menor que parecem a boca de um jacaré. A boca sempre abre para o número maior, porque o jacaré é guloso.'},
   {t:'Vizinhos do número', v:'<div class="chips"><span>antecessor 999</span><span>1.000</span><span>sucessor 1.001</span></div>', s:'O antecessor é o número que vem logo antes: tira um. O sucessor vem logo depois: soma um. Cuidado com as viradas: o sucessor de dois mil e noventa e nove é dois mil e cem.'},
   {t:'Arredondar', v:'<p class="big">3.4<u>6</u>8 → 3.500</p><p>0 a 4: fica · 5 a 9: sobe</p>', s:'Para arredondar, olhe o algarismo logo à direita da ordem que você quer. Se for de zero a quatro, mantém. Se for de cinco a nove, sobe um. Três mil quatrocentos e sessenta e oito arredondado para a centena: o algarismo depois do quatro é seis, então sobe para três mil e quinhentos.'}
  ],
  qs:[
   {type:'mc', q:'Qual é o MAIOR número?', o:['98.999','100.001','99.999','100.000','89.999'], a:1, h:'Quem tem 6 algarismos? Entre eles, compare.', e:'100.001 tem 6 algarismos e é maior que 100.000.'},
   {type:'mc', q:'Qual sinal completa: 45.812 ___ 45.218', o:['>','<','='], a:0, h:'Compare ordem por ordem, da esquerda.', e:'Na centena: 8 > 2.'},
   {type:'num', q:'Qual é o sucessor de 39.999?', a:['40000'], h:'Some 1.', e:'39.999 + 1 = 40.000'},
   {type:'num', q:'Qual é o antecessor de 70.000?', a:['69999'], h:'Tire 1.', e:'70.000 − 1 = 69.999'},
   {type:'num', q:'Arredonde 6.749 para a centena mais próxima.', a:['6700'], h:'Olhe o algarismo das dezenas (4).', e:'4 está entre 0 e 4: mantém → 6.700.'},
   {type:'num', q:'Arredonde 25.500 para o milhar mais próximo.', a:['26000'], h:'Olhe o algarismo das centenas (5).', e:'5 sobe → 26.000.'},
   {type:'order', q:'Toque do MENOR para o MAIOR:', items:['3.009','3.090','3.099','3.900'], h:'Todos têm 4 algarismos e começam com 3. Compare a centena, depois a dezena.', e:'3.009 < 3.090 < 3.099 < 3.900'},
   {type:'mc', q:'Quatro amigos juntaram dinheiro: Ana R$ 1.250, Beto R$ 1.205, Caio R$ 1.520 e Davi R$ 1.502. Quem juntou MAIS?', o:['Ana','Beto','Caio','Davi','Ana e Davi empataram'], a:2, h:'Todos começam com 1. Compare a centena.', e:'1.520 é o maior (5 centenas e 2 dezenas).'}
  ]},
 desafio:{type:'num', q:'Quantos números naturais existem ENTRE 99 e 201? (Não conte o 99 nem o 201.)', a:['101'], h:'Vão de 100 até 200.', e:'De 100 a 200 há 200 − 100 + 1 = 101 números. Pegadinha clássica!'},
 port:{ tema:'Informação em tabelas e avisos',
  dica:'Em tabelas, leia primeiro o <b>título</b> e o nome das <b>colunas</b>. Depois cruze a linha com a coluna, como num jogo de batalha naval.',
  texto:{titulo:'Biblioteca da Escola Rio Mar — empréstimos de novembro', tipo:'Tabela e aviso', html:'<table class="tb"><tr><th>Turma</th><th>Livros emprestados</th><th>Livro mais pedido</th></tr><tr><td>4º A</td><td>38</td><td>Aventuras no Igarapé</td></tr><tr><td>4º B</td><td>41</td><td>A Lenda da Vitória-Régia</td></tr><tr><td>5º A</td><td>56</td><td>Detetives do Bairro</td></tr><tr><td>5º B</td><td>47</td><td>A Lenda da Vitória-Régia</td></tr></table><p class="aviso"><b>AVISO:</b> A biblioteca funciona de segunda a sexta, das 7h às 12h. Cada aluno pode levar até 2 livros por vez e deve devolvê-los em 7 dias.</p>'},
  qs:[
   {type:'mc', q:'Qual turma pegou MAIS livros emprestados?', o:['4º A','4º B','5º A','5º B','4º B e 5º B empataram'], a:2, h:'Procure o maior número na coluna do meio.', e:'5º A: 56 livros.'},
   {type:'num', q:'Quantos livros as turmas 4º A e 4º B pegaram juntas?', a:['79'], h:'Some 38 + 41.', e:'38 + 41 = 79.'},
   {type:'mc', q:'Qual livro foi o mais pedido em DUAS turmas?', o:['Aventuras no Igarapé','A Lenda da Vitória-Régia','Detetives do Bairro','O Boto Cor-de-Rosa','Nenhum se repetiu'], a:1, h:'Veja a última coluna.', e:'Aparece no 4º B e no 5º B.'},
   {type:'mc', q:'Por quantos dias um aluno pode ficar com o livro?', o:['2','5','7','12','30'], a:2, h:'A informação está no aviso, não na tabela.', e:'"devolvê-los em 7 dias".'},
   {type:'mc', q:'De acordo com o aviso, a biblioteca abre:', o:['todos os dias, o dia inteiro','de segunda a sexta, de manhã','só aos sábados','de segunda a sexta, à tarde','quando a professora pedir'], a:1, h:'"das 7h às 12h" é manhã ou tarde?', e:'Segunda a sexta, das 7h às 12h = manhã.'},
   {type:'num', q:'Quantos livros o 5º A pegou A MAIS que o 5º B?', a:['9'], h:'"A mais" = diferença: 56 − 47.', e:'56 − 47 = 9.'}
  ]}
},
/* ================= AULA 4 ================= */
{
 n:4, dia:'Qui · 17/12', titulo:'Falando a língua dos romanos',
 mat:{ tema:'Sistema de numeração romano',
  yt:'números romanos regras aula 5º ano',
  slides:[
   {t:'Só sete símbolos', v:'<div class="rom"><span>I<b>1</b></span><span>V<b>5</b></span><span>X<b>10</b></span><span>L<b>50</b></span><span>C<b>100</b></span><span>D<b>500</b></span><span>M<b>1000</b></span></div>', s:'Os romanos escreviam números com letras. São só sete: I vale um, V vale cinco, X vale dez, L vale cinquenta, C vale cem, D vale quinhentos e M vale mil. Uma dica para decorar: Me Dá Cem Lápis, Xuxa, Vou Imprimir. M, D, C, L, X, V, I.'},
   {t:'Menor DEPOIS do maior: soma', v:'<div class="chips"><span>VI = 6</span><span>XV = 15</span><span>CLX = 160</span></div>', s:'Quando um símbolo menor vem depois de um maior, a gente soma. V e I: cinco mais um, seis. X e V: dez mais cinco, quinze. C, L, X: cem mais cinquenta mais dez, cento e sessenta.'},
   {t:'Menor ANTES do maior: subtrai', v:'<div class="chips"><span>IV = 4</span><span>IX = 9</span><span>XL = 40</span><span>XC = 90</span><span>CD = 400</span><span>CM = 900</span></div>', s:'Quando um símbolo menor vem antes de um maior, a gente subtrai. I antes de V é quatro. I antes de X é nove. X antes de L é quarenta, X antes de C é noventa. C antes de D é quatrocentos e C antes de M é novecentos. Só esses seis casos existem.'},
   {t:'No máximo três vezes', v:'<p class="big ok">XXX = 30</p><p class="big no">XXXX ✗ → XL</p>', s:'I, X, C e M podem se repetir, mas no máximo três vezes seguidas. Trinta é X X X. Quarenta não é quatro X: é X L. E V, L e D nunca se repetem.'},
   {t:'Converter por partes', v:'<p class="big">2026 = MM + XX + VI</p><p class="big">MMXXVI</p>', s:'Para escrever um número grande, separe pelas ordens. Dois mil e vinte e seis é dois mil, mais vinte, mais seis. Dois mil é M M, vinte é X X e seis é V I. Junte tudo: M M X X V I.'},
   {t:'Onde aparecem', v:'<p>relógios · capítulos · séculos (século XXI) · nomes de reis (Dom Pedro II)</p>', s:'Ainda usamos números romanos em relógios, capítulos de livros, séculos e nomes de reis e papas. Nós vivemos no século vinte e um, que se escreve X X I.'}
  ],
  qs:[
   {type:'num', q:'Quanto vale XIV?', a:['14'], h:'X = 10 e IV = 4.', e:'10 + 4 = 14.'},
   {type:'num', q:'Quanto vale XLIX?', a:['49'], h:'XL = 40 e IX = 9.', e:'40 + 9 = 49.'},
   {type:'mc', q:'Como se escreve 90 em romano?', o:['XC','LXXXX','IC','XXC','CX'], a:0, h:'90 = 100 − 10.', e:'X antes de C: XC.'},
   {type:'num', q:'Que ano é MCMXCIX?', a:['1999'], h:'M = 1000, CM = 900, XC = 90, IX = 9.', e:'1000 + 900 + 90 + 9 = 1999.'},
   {type:'mc', q:'Como se escreve 2027 em romano?', o:['MMXXVII','MMXVII','MMXXIIV','MMXXVIII','MMXXXVII'], a:0, h:'2000 + 20 + 7.', e:'MM + XX + VII.'},
   {type:'mc', q:'Qual destas escritas está ERRADA?', o:['IIII','IX','XL','CD','MM'], a:0, h:'Lembre da regra das três vezes.', e:'O 4 é IV, não IIII.'},
   {type:'num', q:'Quanto vale CDXLIV?', a:['444'], h:'CD + XL + IV.', e:'400 + 40 + 4 = 444.'},
   {type:'mc', q:'Lucas parou de ler no capítulo XXXIX de um livro e, no dia seguinte, leu mais 3 capítulos. Em que capítulo ele parou?', o:['XLII','XXXXII','XLIII','XXXII','LII'], a:0, h:'XXXIX = 39. Some 3 e converta de volta.', e:'39 + 3 = 42 = XL + II = XLII.'}
  ]},
 desafio:{type:'num', q:'Qual é o MAIOR número que se escreve com exatamente 3 símbolos romanos DIFERENTES (sem repetir nenhum)?', a:['1600'], h:'Use os três de maior valor, do maior para o menor.', e:'MDC = 1000 + 500 + 100 = 1.600.'},
 port:{ tema:'Tema + localizar (treino estilo prova)',
  dica:'Na prova, as perguntas misturam <b>localizar</b> (está escrito) e <b>tema</b> (ideia geral). Leia primeiro todas as perguntas, depois o texto: você já lê procurando as respostas.',
  texto:{img:'img/aula4.jpg', titulo:'A horta do terraço', tipo:'Crônica', paras:[
   'No prédio onde mora Júlia, o terraço era um lugar esquecido: só tinha poeira, cadeiras quebradas e um varal enferrujado.',
   'Um dia, dona Célia, a vizinha do 302, subiu com três vasos de cebolinha e um regador. — Quem quiser ajudar, é só aparecer no sábado — avisou no grupo do prédio.',
   'No primeiro sábado, apareceram só Júlia e seu Antônio, do 101. No segundo, vieram mais cinco pessoas. No terceiro, até o síndico trouxe mudas de tomate.',
   'Hoje o terraço tem alface, pimenta-de-cheiro, chicória e um banco de madeira que os moradores pintaram de amarelo. Quem colhe alguma coisa deixa um bilhete no quadro: "Peguei duas pimentas. Obrigado, vizinhos!"',
   'Júlia acha que a horta deu mais do que verduras. — Antes, a gente só se cruzava no elevador. Agora todo mundo se conhece pelo nome.']},
  qs:[
   {type:'mc', q:'Qual é o tema do texto?', o:['Como plantar pimenta-de-cheiro','A união dos vizinhos em torno de um projeto','O problema da sujeira nos prédios','A vida de dona Célia','A eleição do síndico'], a:1, h:'O que o texto inteiro mostra acontecendo com os moradores?', e:'A horta faz os vizinhos se unirem e se conhecerem.'},
   {type:'mc', q:'Quem começou a horta?', o:['Júlia','Seu Antônio','O síndico','Dona Célia','A mãe de Júlia'], a:3, h:'2º parágrafo.', e:'Dona Célia subiu com os primeiros vasos.'},
   {type:'mc', q:'Quantas pessoas apareceram no PRIMEIRO sábado?', o:['1','2','5','7','Nenhuma'], a:1, h:'"apareceram só ..."', e:'Júlia e seu Antônio: 2 pessoas.'},
   {type:'mc', q:'O que o síndico trouxe?', o:['Cebolinha','Um banco amarelo','Mudas de tomate','Um regador','Alface'], a:2, h:'3º parágrafo.', e:'"até o síndico trouxe mudas de tomate".'},
   {type:'mc', q:'O que os moradores fazem quando colhem alguma coisa?', o:['Pagam para o síndico','Deixam um bilhete no quadro','Avisam dona Célia pelo telefone','Plantam outra muda','Pintam o banco'], a:1, h:'4º parágrafo.', e:'Deixam um bilhete de agradecimento no quadro.'},
   {type:'mc', q:'Para Júlia, a horta "deu mais do que verduras" porque:', o:['vende verduras para outros prédios','fez os vizinhos se conhecerem','deixou o terraço mais limpo','deu trabalho para o síndico','ensinou ela a cozinhar'], a:1, h:'Leia a fala de Júlia no último parágrafo.', e:'"Agora todo mundo se conhece pelo nome."'}
  ]}
},
/* ================= AULA 5 ================= */
{
 n:5, dia:'Sex · 18/12', titulo:'Revisão + o que é narrar',
 mat:{ tema:'Revisão da semana',
  yt:'sistema de numeração decimal revisão 5º ano',
  slides:[
   {t:'Resumo: ordens e classes', v:'<p class="big">7.402.019</p><div class="chips"><span>7 ordens</span><span>3 classes</span></div>', s:'Revisão rápida. Ordens são as casas de cada algarismo; classes são grupos de três ordens. Sete milhões, quatrocentos e dois mil e dezenove tem sete ordens e três classes.'},
   {t:'Resumo: comparar e arredondar', v:'<p>mais algarismos = maior · empate? compare da esquerda · 0–4 fica, 5–9 sobe</p>', s:'Para comparar, conte os algarismos; se empatar, compare da esquerda para a direita. Para arredondar, olhe o vizinho da direita: de zero a quatro fica, de cinco a nove sobe.'},
   {t:'Resumo: romanos', v:'<p class="big">I V X L C D M</p><p>menor antes = subtrai · menor depois = soma</p>', s:'E nos romanos: menor antes do maior, subtrai; menor depois do maior, soma. E nunca repita mais de três vezes.'}
  ],
  qs:[
   {type:'num', q:'Qual é o valor posicional do 4 em 7.402.019?', a:['400000'], h:'O 4 está na centena de milhar.', e:'400.000'},
   {type:'mc', q:'Como se lê 12.012?', o:['doze mil e doze','mil e doze','cento e vinte mil e doze','doze mil cento e vinte','doze mil e cento e dois'], a:0, h:'12 | 012', e:'doze mil e doze.'},
   {type:'num', q:'Arredonde 84.950 para o milhar mais próximo.', a:['85000'], h:'Olhe a centena: 9.', e:'9 sobe: 85.000.'},
   {type:'mc', q:'Qual número romano representa 1.444?', o:['MCDXLIV','MCCCCXLIV','MCDXXXXIV','MDCXLIV','MCDLXIV'], a:0, h:'1000 + 400 + 40 + 4.', e:'M + CD + XL + IV.'},
   {type:'num', q:'Escreva com algarismos: noventa mil e nove.', a:['90009'], h:'90 | 009', e:'90.009'},
   {type:'order', q:'Toque do MENOR para o MAIOR:', items:['XIX','XXI','XL','LX'], h:'Converta: 19, 21, 40, 60.', e:'XIX (19) < XXI (21) < XL (40) < LX (60)'}
  ]},
 desafio:{type:'num', q:'Um livro tem 100 páginas, numeradas de 1 a 100. Quantos algarismos foram impressos, ao todo, para numerar essas páginas?', a:['192'], h:'1 a 9: 1 algarismo cada. 10 a 99: 2 cada. 100: 3.', e:'9×1 + 90×2 + 1×3 = 9 + 180 + 3 = 192.'},
 red:{ tema:'O que é narrar · regras que eliminam',
  yt:'redação narrativa colégio militar 6º ano',
  slides:[
   {t:'Narrar é contar uma história', v:'<div class="chips"><span>quem? personagem</span><span>onde? espaço</span><span>quando? tempo</span><span>o quê? enredo</span><span>quem conta? narrador</span></div>', s:'Narrar é contar uma história. Toda narrativa tem personagens, que são quem vive a história; um espaço, que é onde acontece; um tempo, que é quando acontece; um enredo, que é o que acontece; e um narrador, que é a voz que conta.'},
   {t:'Narrar, descrever ou opinar?', v:'<p><b>Narra:</b> "Pedro correu até o barco e pulou."<br><b>Descreve:</b> "O barco era azul e velho."<br><b>Opina:</b> "Andar de barco é o melhor passeio."</p>', s:'Cuidado para não confundir. Narrar é mostrar ações acontecendo no tempo. Descrever é mostrar como algo é. Opinar é dizer o que você acha. A redação do Colégio Militar pede uma narrativa: precisa ter ações e acontecimentos.'},
   {t:'A história é uma montanha-russa', v:'<div class="mt"><span>1. Situação inicial</span><span>2. Complicação</span><span>3. Clímax</span><span>4. Desfecho</span></div>', s:'Uma boa história é como uma montanha-russa. Primeiro a situação inicial: apresenta quem, onde e quando, tudo calmo. Depois a complicação: aparece um problema. Aí vem o clímax: o momento de maior emoção. E por fim o desfecho: como o problema se resolve.'},
   {t:'O que ELIMINA na prova', v:'<ul class="list"><li>Fugir do tema ou não narrar</li><li>Escrever em forma de poema</li><li>Menos de 15 ou mais de 30 linhas</li><li>Usar lápis (só caneta azul ou preta)</li><li>Escrever seu nome ou assinar</li><li>Letra ilegível ou escrever fora das linhas</li></ul>', s:'Atenção, isso é muito sério: a redação do Colégio Militar elimina quem fugir do tema, quem escrever poema em vez de história, quem escrever menos de quinze ou mais de trinta linhas, quem usar lápis, quem escrever o próprio nome, ou tiver letra que ninguém entende. A meta é escrever entre vinte e vinte e oito linhas, sempre à caneta.'},
   {t:'Um exemplo inteiro', v:'<div class="model"><p class="p1"><b>Situação inicial.</b> Era sábado de manhã e Nina, de dez anos, ajudava o avô a vender açaí na feira do bairro.</p><p class="p2"><b>Complicação.</b> De repente, o avô passou mal com o calor e precisou se sentar. A fila de clientes só aumentava.</p><p class="p3"><b>Clímax.</b> Nina respirou fundo, pegou as cuias e começou a atender sozinha, contando o troco com cuidado, enquanto uma vizinha buscava água para o avô.</p><p class="p4"><b>Desfecho.</b> No fim da manhã, o avô, já melhor, abraçou a neta: — Hoje quem salvou a feira foi você.</p></div>', s:'Veja um exemplo curtinho com as quatro partes. Situação inicial: Nina ajuda o avô na feira. Complicação: o avô passa mal e a fila cresce. Clímax: Nina atende sozinha. Desfecho: o avô melhora e agradece. Percebeu? Cada parte virou um parágrafo.'}
  ],
  qs:[
   {type:'mc', q:'Qual destes trechos é uma NARRAÇÃO?', o:['A praça é grande e cheia de árvores.','Acho que todo mundo deveria ler mais.','Lucas pegou a bicicleta e saiu pedalando até a praça.','O céu de Manaus é muito azul.','Sorvete de cupuaçu é o melhor.'], a:2, h:'Procure ações acontecendo.', e:'"pegou", "saiu pedalando": ações no tempo.'},
   {type:'mc', q:'No exemplo da Nina, qual é a COMPLICAÇÃO?', o:['Nina ajudava na feira','O avô passou mal e a fila aumentava','Nina atendeu sozinha','O avô agradeceu a neta','Era sábado de manhã'], a:1, h:'É o momento em que surge o problema.', e:'O problema aparece quando o avô passa mal.'},
   {type:'mc', q:'Quantas linhas a redação deve ter, no mínimo e no máximo?', o:['10 e 20','15 e 30','20 e 40','5 e 15','Não tem limite'], a:1, h:'Fora disso, elimina!', e:'Entre 15 e 30 linhas. Meta segura: 20 a 28.'},
   {type:'mc', q:'Posso escrever a versão final da redação a lápis?', o:['Sim, se a letra for bonita','Sim, apagando os erros','Não: só caneta azul ou preta','Só o título a lápis','Sim, se o fiscal deixar'], a:2, h:'É uma regra de eliminação.', e:'Lápis só no rascunho. Folha final: caneta azul ou preta.'},
   {type:'mc', q:'Qual destas atitudes ELIMINA o candidato?', o:['Dar um título criativo','Escrever 24 linhas','Assinar o nome no fim do texto','Usar diálogo com travessão','Dividir em 4 parágrafos'], a:2, h:'A banca não pode saber quem escreveu.', e:'Qualquer identificação elimina.'}
  ],
  missao:{titulo:'Missão no caderno', html:'<p>Proposta: <b>"O dia em que o barco atrasou"</b>.</p><p>Hoje você vai escrever <b>só a situação inicial</b> (um parágrafo de 4 a 6 linhas), a lápis, no caderno. Antes, preencha o plano abaixo:</p>',
   campos:['Quem é o personagem principal? (nome e idade)','Onde a história começa?','Quando? (dia, hora)','Qual vai ser o problema (complicação)?'],
   checklist:['Escrevi entre 4 e 6 linhas','Apresentei quem, onde e quando','Comecei o parágrafo com recuo (espaço no início)','Ainda NÃO contei o problema (ele vem no próximo parágrafo)','Reli procurando letras maiúsculas e pontos']}
 }
},
/* ================= AULA 6 ================= */
{
 n:6, dia:'Seg · 21/12', titulo:'Juntar, tirar e comparar',
 mat:{ tema:'Adição e subtração em problemas',
  yt:'problemas de adição e subtração 5º ano reserva empréstimo',
  slides:[
   {t:'Adição: juntar ou acrescentar', v:'<pre class="conta">  ¹ ¹ ¹\n  1 4 8 7\n+ 2 6 3 5\n―――――――\n  4 1 2 2</pre>', s:'Somar é juntar ou acrescentar. Arme a conta com cada ordem embaixo da sua: unidade embaixo de unidade. Sete mais cinco dá doze: fica dois e sobe um. Oito mais três mais um, doze: fica dois, sobe um. Quatro mais seis mais um, onze: fica um, sobe um. Um mais dois mais um, quatro. Resultado: quatro mil cento e vinte e dois.'},
   {t:'Subtração: três ideias', v:'<div class="chips"><span>TIRAR: sobrou?</span><span>COMPARAR: quanto a mais?</span><span>COMPLETAR: quanto falta?</span></div>', s:'A subtração tem três ideias. Tirar: tinha dez, gastei três, quanto sobrou? Comparar: quanto um tem a mais que o outro? E completar: quanto falta para chegar lá? As três se resolvem com menos.'},
   {t:'Empréstimo com zeros', v:'<pre class="conta">  4 9 9 10\n  5 0 0 0\n− 1 2 3 6\n―――――――\n  3 7 6 4</pre>', s:'Quando o de cima é menor, pedimos emprestado ao vizinho. Em cinco mil menos mil duzentos e trinta e seis, os zeros não têm o que emprestar, então o cinco vira quatro e os zeros viram nove, e o último vira dez. Agora é fácil: dez menos seis, quatro. Nove menos três, seis. Nove menos dois, sete. Quatro menos um, três.'},
   {t:'Prova real', v:'<p class="big">3.764 + 1.236 = 5.000 ✓</p>', s:'Para conferir uma subtração, faça a prova real: some o resultado com o número que você tirou. Se der o número de cima, acertou. Três mil setecentos e sessenta e quatro mais mil duzentos e trinta e seis dá cinco mil. Certinho!'},
   {t:'Problema em 4 passos', v:'<ol class="list"><li>Leia tudo (2 vezes)</li><li>Sublinhe os dados</li><li>Escolha a operação</li><li>Responda com a unidade (R$, páginas…)</li></ol>', s:'Para resolver problemas: leia tudo duas vezes, sublinhe os números importantes, escolha a operação pensando na ideia, e responda com a unidade. Nunca responda só um número solto.'}
  ],
  qs:[
   {type:'num', q:'Quanto é 3.708 + 1.596?', a:['5304'], h:'Arme a conta e cuidado com o "vai um".', e:'3.708 + 1.596 = 5.304'},
   {type:'num', q:'Quanto é 6.000 − 2.347?', a:['3653'], h:'Empréstimo em cadeia: 6000 vira 5 9 9 10.', e:'6.000 − 2.347 = 3.653 (prova: 3.653 + 2.347 = 6.000)'},
   {type:'num', q:'Uma escola tem 1.245 alunos de manhã e 987 à tarde. Quantos alunos ao todo?', a:['2232'], h:'"Ao todo" = juntar.', e:'1.245 + 987 = 2.232 alunos.'},
   {type:'num', q:'Um livro tem 312 páginas. Lia já leu 179. Quantas páginas faltam?', a:['133'], h:'"Quanto falta" = completar → subtração.', e:'312 − 179 = 133 páginas.'},
   {type:'num', q:'O Teatro Amazonas foi inaugurado em 1896. Quantos anos ele completou em 2026?', a:['130'], h:'Ano atual − ano da inauguração.', e:'2026 − 1896 = 130 anos.'},
   {type:'num', q:'Paulo tinha R$ 250. Ganhou R$ 75 e depois gastou R$ 118. Com quantos reais ficou?', a:['207'], h:'Primeiro some o que ganhou, depois tire o que gastou.', e:'250 + 75 = 325; 325 − 118 = R$ 207.'},
   {type:'mc', q:'Numa subtração, o número de cima (minuendo) é 900 e o resultado é 345. Qual número foi tirado?', o:['555','545','1.245','655','455'], a:0, h:'900 − ? = 345. Faça 900 − 345.', e:'900 − 345 = 555. Prova: 345 + 555 = 900.'},
   {type:'num', q:'Num jogo, Bia fez 1.250 pontos na 1ª fase, 980 na 2ª e PERDEU 345 na 3ª. Com quantos pontos terminou?', a:['1885'], h:'Some as duas primeiras fases e tire o que perdeu.', e:'1.250 + 980 = 2.230; 2.230 − 345 = 1.885 pontos.'}
  ]},
 desafio:{type:'num', q:'Somei três números ÍMPARES seguidos e deu 45. Qual é o MAIOR deles?', a:['17'], h:'O do meio é 45 ÷ 3.', e:'O do meio é 15; os números são 13, 15 e 17.'},
 port:{ tema:'Gêneros: fábula, notícia e receita',
  dica:'Cada gênero tem uma <b>finalidade</b> (para que serve): a fábula <b>ensina uma lição</b>, a notícia <b>informa um fato</b>, a receita <b>ensina a fazer</b>.',
  texto:{img:'img/aula6.jpg', titulo:'Três textos, três jeitos', tipo:'Gêneros', html:'<h4>Texto 1 — O Macaco e o Bem-te-vi</h4><p>Um macaco vivia pulando de galho em galho, rindo dos outros bichos. Certa tarde, o bem-te-vi avisou: — Cuidado, aquele galho está podre! O macaco gargalhou: — Quem é você para me dar conselhos? Pulou, o galho quebrou, e ele caiu bem no meio do igarapé. Molhado e envergonhado, ouviu o passarinho cantar lá de cima.<br><i>Moral: quem avisa amigo é.</i></p><h4>Texto 2 — Escola ribeirinha ganha biblioteca flutuante</h4><p>Manaus, 3 de novembro — Uma escola da zona rural de Manaus inaugurou ontem uma biblioteca que funciona dentro de um barco. O espaço tem 800 livros e vai visitar quatro comunidades por semana. Segundo a diretora, a ideia é levar leitura a crianças que moram longe da cidade. <i>(notícia fictícia, para estudo)</i></p><h4>Texto 3 — Suco de cupuaçu</h4><p><b>Ingredientes:</b> 2 xícaras de polpa de cupuaçu; 1 litro de água gelada; açúcar a gosto.<br><b>Modo de preparo:</b> Coloque a polpa e a água no liquidificador. Bata por 1 minuto. Adoce a gosto e sirva gelado.</p>'},
  qs:[
   {type:'mc', q:'Qual é a finalidade do Texto 1 (fábula)?', o:['Informar uma notícia','Ensinar a preparar algo','Transmitir uma lição de vida','Vender um produto','Descrever um lugar'], a:2, h:'Para que serve a "Moral" no final?', e:'A fábula usa animais para ensinar uma lição.'},
   {type:'mc', q:'O que mostra que o Texto 2 é uma notícia?', o:['Tem animais que falam','Tem lugar, data e informa um fato recente','Tem ingredientes','Tem rimas','Termina com uma moral'], a:1, h:'Notícia responde: o quê, onde, quando, quem.', e:'"Manaus, 3 de novembro" + um fato que aconteceu.'},
   {type:'mc', q:'Na receita, as palavras "Coloque", "Bata" e "Sirva" servem para:', o:['contar uma história','dar ordens/instruções','dar uma opinião','fazer uma pergunta','descrever o cupuaçu'], a:1, h:'Quem lê a receita precisa fazer o quê?', e:'São verbos que dão instruções (modo imperativo).'},
   {type:'mc', q:'Qual é a moral da fábula?', o:['Quem avisa amigo é','Devagar se vai ao longe','A união faz a força','Quem tudo quer nada tem','Mais vale um pássaro na mão'], a:0, h:'Está escrita no fim do Texto 1.', e:'"Moral: quem avisa amigo é."'},
   {type:'num', q:'Segundo a notícia, quantas comunidades a biblioteca vai visitar por semana?', a:['4'], h:'Localize no Texto 2.', e:'"vai visitar quatro comunidades por semana".'},
   {type:'mc', q:'Por que o macaco caiu no igarapé?', o:['Porque o bem-te-vi o empurrou','Porque não ouviu o aviso do amigo','Porque estava com fome','Porque o igarapé subiu','Porque quis nadar'], a:1, h:'Ele riu de quem?', e:'Ignorou o aviso de que o galho estava podre.'}
  ]}
},
/* ================= AULA 7 ================= */
{
 n:7, dia:'Ter · 22/12', titulo:'Multiplicar é somar ligeiro',
 mat:{ tema:'Multiplicação e combinações',
  yt:'multiplicação com dois algarismos 5º ano problemas',
  slides:[
   {t:'Somar parcelas iguais', v:'<div class="grid46"></div><p class="big">6+6+6+6 = 4 × 6 = 24</p>', s:'Multiplicar é um jeito rápido de somar parcelas iguais. Quatro caixas com seis ovos: seis mais seis mais seis mais seis, ou simplesmente quatro vezes seis, vinte e quatro.'},
   {t:'Fileiras e colunas', v:'<p class="big">18 fileiras × 24 cadeiras</p>', s:'Quando as coisas estão arrumadas em fileiras e colunas, como cadeiras de um auditório ou quadradinhos de um chocolate, multiplique fileiras pelo número de itens em cada fileira.'},
   {t:'Conta com dois algarismos', v:'<pre class="conta">    2 3\n×   1 4\n―――――――\n    9 2   (23×4)\n+ 2 3 0   (23×10)\n―――――――\n  3 2 2</pre>', s:'Vinte e três vezes catorze. Primeiro vinte e três vezes quatro: noventa e dois. Depois vinte e três vezes dez: duzentos e trinta. Repare no zero, porque o um do catorze vale dez. Some: trezentos e vinte e dois.'},
   {t:'Atalhos espertos', v:'<div class="chips"><span>×10 → põe 1 zero</span><span>×100 → põe 2 zeros</span><span>×5 = ×10 ÷ 2</span></div>', s:'Atalhos: vezes dez, acrescente um zero. Vezes cem, dois zeros. Vezes cinco, multiplique por dez e divida por dois. Quarenta e oito vezes cinco é quatrocentos e oitenta dividido por dois: duzentos e quarenta.'},
   {t:'Combinações (a prova adora!)', v:'<p class="big">3 camisetas × 2 bermudas = 6 looks</p>', s:'Se você tem três camisetas e duas bermudas, quantos jeitos diferentes de se vestir? Para cada camiseta, duas bermudas: três vezes dois, seis combinações. Sempre que for escolher uma coisa de cada grupo, multiplique.'},
   {t:'Dobro, triplo, quádruplo', v:'<div class="chips"><span>dobro ×2</span><span>triplo ×3</span><span>quádruplo ×4</span></div>', s:'Lembre: dobro é vezes dois, triplo é vezes três, quádruplo é vezes quatro. O triplo de duzentos e cinquenta é setecentos e cinquenta.'}
  ],
  qs:[
   {type:'num', q:'Quanto é 47 × 6?', a:['282'], h:'7×6 = 42 (fica 2, sobe 4); 4×6 = 24, + 4.', e:'47 × 6 = 282'},
   {type:'num', q:'Quanto é 125 × 8?', a:['1000'], h:'125 × 8 = 125 × 2 × 2 × 2.', e:'250, 500, 1.000.'},
   {type:'num', q:'Quanto é 36 × 25?', a:['900'], h:'25 × 4 = 100. 36 = 9 × 4.', e:'9 × 100 = 900.'},
   {type:'num', q:'Quanto é 304 × 15?', a:['4560'], h:'304 × 5 = 1.520 e 304 × 10 = 3.040.', e:'1.520 + 3.040 = 4.560'},
   {type:'num', q:'Um auditório tem 18 fileiras com 24 cadeiras cada. Quantas cadeiras ao todo?', a:['432'], h:'18 × 24 = 18 × 20 + 18 × 4.', e:'360 + 72 = 432 cadeiras.'},
   {type:'num', q:'Uma lanchonete tem 4 tipos de pão e 3 recheios. Quantos sanduíches diferentes dá para montar com 1 pão e 1 recheio?', a:['12'], h:'Combinação: multiplique.', e:'4 × 3 = 12 sanduíches.'},
   {type:'mc', q:'Quanto é o triplo de 250 mais o dobro de 75?', o:['900','825','650','750','1.050'], a:0, h:'Triplo = ×3; dobro = ×2.', e:'750 + 150 = 900.'},
   {type:'num', q:'Uma caixa de chocolates tem 3 camadas. Cada camada tem 4 fileiras de 6 chocolates. Quantos chocolates há em 5 caixas?', a:['360'], h:'Primeiro uma caixa: 3 × 4 × 6.', e:'1 caixa = 72; 5 caixas = 360 chocolates.'}
  ]},
 desafio:{type:'num', q:'Qual é o algarismo das UNIDADES do resultado de 7 × 7 × 7 × 7?', a:['1'], h:'Só importa o último algarismo a cada passo: 7×7 termina em 9; 9×7 termina em 3…', e:'7 → 9 → 3 → 1. (7×7×7×7 = 2.401)'},
 port:{ tema:'Gêneros: propaganda, poema e carta',
  dica:'Propaganda quer <b>convencer</b>. Poema brinca com <b>versos, estrofes e rimas</b>. Carta tem <b>local e data, saudação, mensagem e despedida</b>.',
  texto:{img:'img/aula7.jpg', titulo:'Mais três gêneros', tipo:'Gêneros', html:'<h4>Texto 1 — Propaganda</h4><p class="ad"><b>ADOTE UM AMIGO!</b><br>Feira de adoção de cães e gatos — sábado, das 9h às 15h, na praça do bairro.<br>Todos vacinados e esperando um lar. <b>Leve amor para casa!</b> <i>(anúncio fictício)</i></p><h4>Texto 2 — Chuva de Manaus</h4><p class="poem">A chuva chega correndo,<br>sem pedir licença ao sol,<br>molha a rua, molha o rio,<br>molha o meu velho lençol.<br><br>Depois vai embora ligeira,<br>deixando o céu bem lavado,<br>e o calor volta sorrindo<br>como quem nunca foi chamado.</p><h4>Texto 3 — Carta</h4><p>Manaus, 20 de dezembro.<br>Querida vovó,<br>estou com muita saudade! Nas férias estou estudando para a prova do Colégio Militar, mas também vou à piscina com meus primos. Quando a senhora vem nos visitar? Guardei um pote de doce de cupuaçu só para nós duas.<br>Um abraço bem apertado,<br>Lia.</p>'},
  qs:[
   {type:'mc', q:'Qual é a finalidade principal do Texto 1?', o:['Contar uma história','Convencer o leitor a adotar um animal','Ensinar a cuidar de cães','Informar a previsão do tempo','Desejar feliz Natal'], a:1, h:'O que o anúncio quer que você FAÇA?', e:'Propaganda tenta convencer: "ADOTE", "Leve amor para casa!".'},
   {type:'num', q:'Quantas estrofes tem o poema "Chuva de Manaus"?', a:['2'], h:'Estrofe é cada bloco de versos separado por uma linha em branco.', e:'2 estrofes de 4 versos cada.'},
   {type:'num', q:'E quantos versos tem o poema ao todo?', a:['8'], h:'Verso é cada linha do poema.', e:'4 + 4 = 8 versos.'},
   {type:'mc', q:'Qual palavra rima com "sol" no poema?', o:['rio','lençol','rua','correndo','chuva'], a:1, h:'Procure o som final "-ol".', e:'sol / lençol.'},
   {type:'mc', q:'Na carta, quem escreve (remetente) e para quem (destinatário)?', o:['Vovó para Lia','Lia para a vovó','Lia para os primos','A mãe para a vovó','Lia para a professora'], a:1, h:'Veja a saudação e a assinatura.', e:'"Querida vovó" … assinado "Lia".'},
   {type:'mc', q:'No poema, "o calor volta sorrindo" dá ao calor uma característica de pessoa. Isso é um exemplo de:', o:['linguagem figurada','erro de português','informação científica','instrução','opinião do leitor'], a:0, h:'Calor sorri de verdade?', e:'É linguagem figurada (personificação): dar ações humanas a coisas.'}
  ]}
},
/* ================= AULA 8 ================= */
{
 n:8, dia:'Qua · 23/12', titulo:'Dividir sem brigar',
 mat:{ tema:'Divisão, resto e prova real',
  yt:'divisão com resto prova real 5º ano problemas',
  slides:[
   {t:'Duas ideias de dividir', v:'<div class="chips"><span>REPARTIR: 24 balas para 4 → 6 cada</span><span>QUANTOS CABEM: 24 em saquinhos de 6 → 4 saquinhos</span></div>', s:'Dividir tem duas ideias. Repartir igualmente: vinte e quatro balas para quatro crianças, seis para cada. E ver quantas vezes cabe: vinte e quatro balas em saquinhos de seis, cabem quatro saquinhos.'},
   {t:'O nome de cada parte', v:'<pre class="conta">dividendo │ divisor\n   157    │ 6\n  −12     │――――\n    37    │ 26 ← quociente\n   −36    │\n     1  ← resto</pre>', s:'Cento e cinquenta e sete dividido por seis. Quinze dividido por seis dá dois, sobra três. Desce o sete: trinta e sete dividido por seis dá seis, sobra um. Quociente vinte e seis, resto um. O número que divide é o divisor, o que é dividido é o dividendo.'},
   {t:'O resto é sempre menor', v:'<p class="big">resto &lt; divisor</p>', s:'Regra de ouro: o resto é sempre menor que o divisor. Se sobrou seis numa divisão por seis, ainda dava para dar mais um para cada! Então, dividindo por cinco, o resto só pode ser zero, um, dois, três ou quatro.'},
   {t:'Prova real', v:'<p class="big">6 × 26 + 1 = 157 ✓</p>', s:'Para conferir: divisor vezes quociente, mais o resto, tem que dar o dividendo. Seis vezes vinte e seis é cento e cinquenta e seis, mais um, cento e cinquenta e sete. Certo!'},
   {t:'O resto muda a resposta', v:'<p>50 alunos, vans de 12 lugares</p><p class="big">50 ÷ 12 = 4, resto 2 → 5 vans!</p>', s:'Atenção na prova: cinquenta alunos em vans de doze lugares. Cinquenta dividido por doze dá quatro e sobram dois. Mas os dois alunos não podem ficar para trás! Então precisa de cinco vans. Sempre pense: o que significa o resto na história?'}
  ],
  qs:[
   {type:'num', q:'Quanto é 252 ÷ 7?', a:['36'], h:'25 ÷ 7 = 3, sobra 4; desce o 2: 42 ÷ 7.', e:'252 ÷ 7 = 36 (7 × 36 = 252).'},
   {type:'num', q:'Qual é o RESTO de 100 ÷ 7?', a:['2'], h:'7 × 14 = 98.', e:'100 − 98 = 2.'},
   {type:'num', q:'Quanto é 1.035 ÷ 15?', a:['69'], h:'15 × 70 = 1.050. Um pouco menos…', e:'15 × 69 = 1.035.'},
   {type:'mc', q:'Numa divisão, o divisor é 8, o quociente é 12 e o resto é 5. Qual é o dividendo?', o:['101','96','91','100','109'], a:0, h:'Prova real: divisor × quociente + resto.', e:'8 × 12 + 5 = 101.'},
   {type:'num', q:'45 alunos vão fazer um passeio em barcos de 8 lugares. Todos precisam ir. Quantos barcos são necessários?', a:['6'], h:'45 ÷ 8 = 5 e sobra… e quem sobrou?', e:'5 barcos levam 40; sobram 5 alunos → precisa de 6 barcos.'},
   {type:'mc', q:'Qual número NÃO pode ser o resto de uma divisão por 5?', o:['0','1','3','4','5'], a:4, h:'O resto é sempre menor que o divisor.', e:'Se sobrasse 5, daria para dividir mais uma vez.'},
   {type:'num', q:'R$ 1.260 foram divididos igualmente entre 4 irmãos. Quanto cada um recebeu?', a:['315'], h:'12 ÷ 4 = 3; 6 ÷ 4 = 1 sobra 2; 20 ÷ 4 = 5.', e:'1.260 ÷ 4 = R$ 315.'},
   {type:'num', q:'Ana tem entre 30 e 36 figurinhas. Ao arrumar em pacotes de 6, sobram 2. Quantas figurinhas ela tem?', a:['32'], h:'Teste os números de 31 a 35 dividindo por 6.', e:'32 ÷ 6 = 5, resto 2. É o único entre 30 e 36.'}
  ]},
 desafio:{type:'mc', q:'Hoje é segunda-feira. Que dia da semana será daqui a 100 dias?', o:['segunda','terça','quarta','quinta','sexta'], a:2, h:'A semana se repete a cada 7 dias. Qual o resto de 100 ÷ 7?', e:'100 ÷ 7 = 14 semanas e resto 2. Segunda + 2 dias = quarta-feira.'},
 red:{ tema:'Personagem, tempo, espaço e narrador',
  yt:'elementos da narrativa personagem tempo espaço narrador',
  slides:[
   {t:'Personagens', v:'<div class="chips"><span>principal (protagonista)</span><span>secundários</span></div>', s:'Personagens são quem vive a história. O personagem principal, ou protagonista, é quem enfrenta o problema. Os secundários ajudam ou atrapalham. Dê ao seu personagem um nome, uma idade e uma característica marcante.'},
   {t:'Tempo', v:'<p>"Numa tarde de domingo…" · "No dia seguinte…" · "Duas horas depois…"</p>', s:'O tempo mostra quando a história acontece e como ele passa. Use marcadores de tempo como: numa tarde de domingo, no dia seguinte, duas horas depois. Eles ajudam o leitor a não se perder.'},
   {t:'Espaço', v:'<p>a feira · o barco · a escola · o igarapé</p>', s:'O espaço é o lugar onde a história acontece. Um detalhe bem escolhido deixa o lugar vivo: o cheiro de peixe frito na feira, o barulho do motor do barco.'},
   {t:'Narrador: 1ª ou 3ª pessoa', v:'<p><b>1ª pessoa:</b> "Eu abri a porta e vi…"<br><b>3ª pessoa:</b> "Ela abriu a porta e viu…"</p>', s:'O narrador é quem conta. Em primeira pessoa, ele participa da história e usa eu. Em terceira pessoa, ele conta de fora e usa ele ou ela. Na prova, a proposta às vezes manda qual usar. Escolha uma e não troque no meio do texto!'}
  ],
  qs:[
   {type:'mc', q:'"No dia seguinte, bem cedo, Davi voltou ao rio." A expressão destacada indica:', o:['espaço','tempo','personagem','narrador','opinião'], a:1, h:'Responde à pergunta "quando?".', e:'"No dia seguinte, bem cedo" é marcador de tempo.'},
   {type:'mc', q:'"Eu nunca tinha visto um boto tão de perto." O narrador está em:', o:['1ª pessoa','3ª pessoa','não há narrador','2ª pessoa','é um poema'], a:0, h:'Quem fala é "eu"?', e:'"Eu" = narrador-personagem, 1ª pessoa.'},
   {type:'mc', q:'Em "O mercado municipal estava lotado e cheirava a peixe fresco", o trecho mostra principalmente:', o:['o tempo','o espaço','o desfecho','o narrador','a moral'], a:1, h:'Fala de um lugar.', e:'Descreve o espaço onde a cena acontece.'},
   {type:'mc', q:'Qual é o ERRO neste trecho? "Eu cheguei na escola. Ela abriu a mochila e eu peguei o lanche." (todos sobre a mesma menina)', o:['Não tem erro','Mistura 1ª e 3ª pessoa para a mesma personagem','Falta espaço','Falta tempo','Tem rima'], a:1, h:'A mesma menina é "eu" e depois "ela"?', e:'O narrador trocou de pessoa no meio. Escolha uma só!'}
  ],
  missao:{titulo:'Ficha da história', html:'<p>Monte a ficha de uma história chamada <b>"O sumiço do caderno verde"</b>. Depois, no caderno, escreva <b>a situação inicial e a complicação</b> (2 parágrafos, cerca de 10 linhas).</p>',
   campos:['Personagem principal: nome, idade e uma característica','Personagem secundário (quem ajuda ou atrapalha)','Espaço: onde a história acontece','Tempo: quando começa','Narrador: 1ª ou 3ª pessoa?','Complicação: o que deu errado?'],
   checklist:['Escrevi 2 parágrafos com recuo','O leitor sabe quem, onde e quando','O problema aparece no 2º parágrafo','Usei a mesma pessoa do narrador o tempo todo','Usei pelo menos 1 marcador de tempo ("de repente", "no dia seguinte"…)']}
 }
},
/* ================= AULA 9 ================= */
{
 n:9, dia:'Seg · 28/12', titulo:'A ordem das contas',
 mat:{ tema:'Expressões numéricas',
  yt:'expressões numéricas parênteses colchetes chaves 6º ano',
  slides:[
   {t:'A ordem muda tudo', v:'<p class="big ok">2 + 3 × 4 = 14</p><p class="big no">2 + 3 × 4 = 20 ✗</p>', s:'Uma expressão numérica tem várias contas numa linha só, e a ordem muda o resultado. Dois mais três vezes quatro é catorze, e não vinte. Por quê? Porque a multiplicação vem primeiro.'},
   {t:'Primeiro × e ÷, depois + e −', v:'<ol class="list"><li>Multiplicações e divisões (da esquerda para a direita)</li><li>Adições e subtrações (da esquerda para a direita)</li></ol>', s:'A regra é: primeiro as multiplicações e divisões, na ordem em que aparecem, da esquerda para a direita. Depois as adições e subtrações, também da esquerda para a direita.'},
   {t:'Esquerda para a direita', v:'<p class="big">20 − 5 + 3 = 18</p><p class="big">24 ÷ 4 × 2 = 12</p>', s:'Quando as operações são do mesmo nível, resolva da esquerda para a direita. Vinte menos cinco é quinze, mais três, dezoito. Vinte e quatro dividido por quatro é seis, vezes dois, doze. Não pule!'},
   {t:'( ) depois [ ] depois { }', v:'<p class="big">50 − [ (6 × 8) ÷ (12 + 4) ]</p><p class="big">= 50 − [ 48 ÷ 16 ]</p><p class="big">= 50 − 3 = 47</p>', s:'Os sinais mandam: primeiro o que está nos parênteses, depois nos colchetes, por último nas chaves. Seis vezes oito, quarenta e oito. Doze mais quatro, dezesseis. Quarenta e oito dividido por dezesseis, três. Cinquenta menos três, quarenta e sete.'},
   {t:'Um passo por linha', v:'<p>Resolva <b>uma</b> etapa, copie o resto <b>igualzinho</b> na linha de baixo.</p>', s:'O segredo para não errar: resolva uma etapa por vez e copie o resto da expressão igualzinho na linha de baixo. Pressa é a maior inimiga das expressões.'}
  ],
  qs:[
   {type:'num', q:'Quanto é 8 + 4 × 5?', a:['28'], h:'Multiplicação primeiro.', e:'4 × 5 = 20; 8 + 20 = 28.'},
   {type:'num', q:'E (8 + 4) × 5?', a:['60'], h:'Agora o parêntese manda.', e:'12 × 5 = 60.'},
   {type:'num', q:'Quanto é 30 − 12 ÷ 3 + 2?', a:['28'], h:'Divisão primeiro; depois da esquerda para a direita.', e:'12 ÷ 3 = 4; 30 − 4 + 2 = 28.'},
   {type:'num', q:'Quanto é 100 − [ 20 + (15 − 3) × 2 ]?', a:['56'], h:'Parênteses → multiplicação → colchetes.', e:'(12) × 2 = 24; 20 + 24 = 44; 100 − 44 = 56.'},
   {type:'num', q:'Quanto é { 40 + [ 18 ÷ (5 − 2) ] × 4 } ÷ 8?', a:['8'], h:'5 − 2 = 3; 18 ÷ 3 = 6; depois 6 × 4.', e:'40 + 24 = 64; 64 ÷ 8 = 8.'},
   {type:'mc', q:'Comprei 3 cadernos de R$ 12 e paguei com uma nota de R$ 50. Qual expressão dá o troco?', o:['50 − 3 × 12','(50 − 3) × 12','50 − 3 + 12','3 × 12 − 50','50 ÷ 3 × 12'], a:0, h:'Troco = o que paguei − o que gastei.', e:'50 − 36 = R$ 14.'},
   {type:'num', q:'Quanto é 48 ÷ 6 × 2?', a:['16'], h:'Mesmo nível: da esquerda para a direita.', e:'48 ÷ 6 = 8; 8 × 2 = 16.'},
   {type:'mc', q:'Onde colocar parênteses para que 2 + 3 × 4 − 1 dê 19?', o:['(2 + 3) × 4 − 1','2 + 3 × (4 − 1)','(2 + 3) × (4 − 1)','2 + (3 × 4) − 1','não precisa de parênteses'], a:0, h:'Teste cada opção.', e:'5 × 4 − 1 = 19.'}
  ]},
 desafio:{type:'mc', q:'Qual destas expressões com quatro 4 dá exatamente 5?', o:['(4 × 4 + 4) ÷ 4','4 + 4 ÷ 4 − 4','4 × 4 ÷ 4 + 4','(4 + 4) ÷ 4 × 4','44 ÷ 4 − 4'], a:0, h:'Resolva cada uma com a ordem certa.', e:'(16 + 4) ÷ 4 = 20 ÷ 4 = 5.'},
 port:{ tema:'Elementos da narrativa num conto',
  dica:'Para analisar um conto, pergunte: <b>quem?</b> (personagens) <b>onde?</b> (espaço) <b>quando?</b> (tempo) <b>quem conta?</b> (narrador) e <b>o que acontece?</b> (situação inicial → complicação → clímax → desfecho).',
  texto:{img:'img/aula9.jpg', titulo:'O guarda-chuva amarelo', tipo:'Conto', paras:[
   'Naquela manhã de abril, Manaus amanheceu com cara de chuva. Bruno, de onze anos, saiu atrasado para a escola e esqueceu o guarda-chuva em casa.',
   'No ponto de ônibus, uma senhora de cabelos brancos segurava um guarda-chuva amarelo enorme. Quando as primeiras gotas caíram, ela olhou para o menino e disse: — Venha, aqui cabem dois.',
   'O ônibus demorou. Os dois conversaram sobre gatos, sobre bolo de macaxeira e sobre o tempo em que ela era professora. Bruno descobriu que ela se chamava dona Irene.',
   'Quando o ônibus finalmente chegou, Bruno subiu e só então percebeu: dona Irene tinha ficado no ponto. Ela não estava esperando ônibus nenhum.',
   'No dia seguinte, Bruno levou dois guarda-chuvas. Um era para ele. O outro ficou no ponto, com um bilhete preso no cabo: "Para quem precisar. Aqui cabem dois."']},
  qs:[
   {type:'mc', q:'Quem são os personagens principais?', o:['Bruno e o motorista','Bruno e dona Irene','Dona Irene e seus gatos','Bruno e a professora dele','Só Bruno'], a:1, h:'Quem participa da história do início ao fim?', e:'Bruno e dona Irene.'},
   {type:'mc', q:'Onde acontece a maior parte da história?', o:['Na escola','Na casa de Bruno','No ponto de ônibus','Dentro do ônibus','Na casa de dona Irene'], a:2, h:'Espaço = onde.', e:'No ponto de ônibus.'},
   {type:'mc', q:'O narrador da história:', o:['é Bruno, em 1ª pessoa','é dona Irene, em 1ª pessoa','conta de fora, em 3ª pessoa','é o motorista','não existe'], a:2, h:'Aparece "eu" contando?', e:'"Bruno saiu…", "ela olhou…": narrador em 3ª pessoa.'},
   {type:'mc', q:'Qual é o CLÍMAX (momento de maior surpresa)?', o:['Manaus amanhece com chuva','Os dois conversam sobre gatos','Bruno percebe que dona Irene não esperava ônibus nenhum','Bruno leva dois guarda-chuvas','O ônibus demora'], a:2, h:'O momento em que o leitor também se surpreende.', e:'A descoberta muda o sentido de tudo.'},
   {type:'mc', q:'Por que dona Irene provavelmente estava no ponto?', o:['Esperava o neto','Estava perdida','Para proteger da chuva quem precisasse','Para vender guarda-chuvas','Porque perdeu o ônibus'], a:2, h:'A resposta não está escrita: deduza pelas pistas.', e:'Ela não esperava ônibus e ofereceu abrigo: estava ali para ajudar.'},
   {type:'mc', q:'O que Bruno fez no desfecho mostra que ele:', o:['ficou com raiva de dona Irene','aprendeu a ajudar os outros, como ela fez','perdeu o guarda-chuva','mudou de escola','não gostou da conversa'], a:1, h:'Compare o bilhete com a fala de dona Irene.', e:'Ele repete o gesto e a frase dela: "Aqui cabem dois."'}
  ]}
},
/* ================= AULA 10 ================= */
{
 n:10, dia:'Ter · 29/12', titulo:'Do problema para a expressão',
 mat:{ tema:'Expressões em problemas (estilo prova)',
  yt:'problemas com expressões numéricas sistema monetário 6º ano',
  slides:[
   {t:'Transforme a história em conta', v:'<p>"2 biscoitos de R$ 4, 1 suco de R$ 6, paguei com R$ 20"</p><p class="big">20 − (2 × 4 + 6) = 6</p>', s:'Problemas com várias etapas viram uma expressão. Ana comprou dois pacotes de biscoito de quatro reais e um suco de seis. Pagou com vinte. O gasto é dois vezes quatro mais seis, catorze. O troco é vinte menos catorze: seis reais. Os parênteses juntam tudo o que ela gastou.'},
   {t:'Palavras viram sinais', v:'<div class="chips"><span>"cada" → ×</span><span>"dividiu igualmente" → ÷</span><span>"troco", "sobrou" → −</span><span>"ao todo", "juntos" → +</span></div>', s:'Algumas palavras dão pistas: cada geralmente vira multiplicação. Dividiu igualmente vira divisão. Troco e sobrou viram subtração. Ao todo e juntos viram adição.'},
   {t:'Estime antes de calcular', v:'<p>5 picolés de R$ 3 + 2 sucos de R$ 4 ≈ R$ 23<br>Troco de R$ 50 ≈ R$ 27</p>', s:'Antes de marcar a resposta, faça uma estimativa. Se o resultado der muito diferente do que você imaginou, refaça. Isso evita muito erro bobo na prova.'},
   {t:'Expressões grandes, calma!', v:'<p class="big">2 × { 30 − [ 4 × (9 − 6) + 8 ] }</p><p class="big">= 2 × { 30 − 20 } = 20</p>', s:'Expressões grandes assustam, mas são só várias pequenas. Nove menos seis, três. Quatro vezes três, doze. Doze mais oito, vinte. Trinta menos vinte, dez. Dois vezes dez, vinte.'}
  ],
  qs:[
   {type:'num', q:'Comprei 5 picolés de R$ 3 e 2 sucos de R$ 4. Paguei com R$ 50. Quanto recebi de troco?', a:['27'], h:'50 − (5 × 3 + 2 × 4).', e:'15 + 8 = 23; 50 − 23 = R$ 27.'},
   {type:'num', q:'Quanto é [ (120 ÷ 4) + 6 × 5 ] − 15?', a:['45'], h:'120 ÷ 4 = 30 e 6 × 5 = 30.', e:'[30 + 30] − 15 = 45.'},
   {type:'mc', q:'32 alunos foram divididos em 4 grupos iguais. Cada grupo recebeu 3 caixas com 8 lápis e dividiu igualmente entre seus alunos. Qual expressão dá quantos lápis cada aluno recebeu?', o:['(3 × 8) ÷ (32 ÷ 4)','32 ÷ 4 × 3 × 8','3 × 8 + 32 ÷ 4','(32 ÷ 4) ÷ (3 × 8)','32 − 4 × 3 × 8'], a:0, h:'Lápis do grupo ÷ alunos do grupo.', e:'24 lápis ÷ 8 alunos = 3 lápis.'},
   {type:'num', q:'Quanto é 2 × { 30 − [ 4 × (9 − 6) + 8 ] }?', a:['20'], h:'De dentro para fora.', e:'(3) → 12 + 8 = 20 → 30 − 20 = 10 → 2 × 10 = 20.'},
   {type:'num', q:'No cinema, o ingresso de adulto custa R$ 25 e o de criança R$ 12. Quanto paga uma família com 2 adultos e 3 crianças?', a:['86'], h:'2 × 25 + 3 × 12.', e:'50 + 36 = R$ 86.'},
   {type:'num', q:'Quanto é 7 + 3 × (18 − 4 × 4)?', a:['13'], h:'Dentro do parêntese, multiplicação primeiro.', e:'18 − 16 = 2; 3 × 2 = 6; 7 + 6 = 13.'},
   {type:'mc', q:'Pedro resolveu 6 + 4 × 2 e achou 20. Qual foi o erro dele?', o:['Somou antes de multiplicar','Multiplicou antes de somar','Esqueceu o parêntese','Errou a tabuada do 2','Não há erro'], a:0, h:'Qual é o resultado certo?', e:'Certo: 4 × 2 = 8; 6 + 8 = 14. Ele fez (6 + 4) × 2.'},
   {type:'num', q:'Uma excursão levou 3 vans com 12 alunos cada e 2 carros com 4 alunos cada. O lanche custou R$ 5 por aluno. Quanto se gastou com lanche?', a:['220'], h:'(3 × 12 + 2 × 4) × 5.', e:'36 + 8 = 44 alunos; 44 × 5 = R$ 220.'}
  ]},
 desafio:{type:'mc', q:'Colocando sinais entre 1 2 3 4 (nessa ordem, sem parênteses), qual expressão dá 9?', o:['1 × 2 + 3 + 4','1 + 2 × 3 + 4','1 × 2 × 3 + 4','1 + 2 + 3 × 4','1 − 2 + 3 × 4'], a:0, h:'Lembre: × antes de +.', e:'2 + 3 + 4 = 9. (As outras dão 11, 10, 15 e 11.)'},
 port:{ tema:'Foco narrativo: 1ª ou 3ª pessoa',
  dica:'<b>1ª pessoa</b>: o narrador participa e diz "eu/nós" (narrador-personagem). <b>3ª pessoa</b>: o narrador conta de fora, "ele/ela". Se ele sabe até os <b>pensamentos</b> de todos, é o narrador <b>onisciente</b>.',
  texto:{img:'img/aula10.jpg', titulo:'Quatro trechos para investigar', tipo:'Trechos', html:'<p><b>A)</b> "Abri a janela e senti o cheiro do tucumã que minha mãe trazia da feira."</p><p><b>B)</b> "Marina abriu a janela. Do lado de fora, o vizinho regava as plantas."</p><p><b>C)</b> "Rafael sorriu para os colegas, mas por dentro tremia de medo: sabia que a prova seria difícil."</p><p><b>D)</b> "Nós corremos até o barco antes que a chuva começasse."</p>'},
  qs:[
   {type:'mc', q:'Em qual trecho o narrador é personagem e fala no SINGULAR ("eu")?', o:['A','B','C','D','Nenhum'], a:0, h:'Procure verbos como "abri", "senti".', e:'A: "Abri", "senti", "minha mãe".'},
   {type:'mc', q:'O trecho D está em:', o:['1ª pessoa do plural','3ª pessoa do singular','3ª pessoa do plural','1ª pessoa do singular','não tem narrador'], a:0, h:'"Nós" é qual pessoa?', e:'"Nós corremos" = 1ª pessoa do plural.'},
   {type:'mc', q:'No trecho C, como sabemos que o narrador é ONISCIENTE?', o:['Ele usa "eu"','Ele conta o que Rafael sente por dentro','Ele descreve a escola','Ele faz uma pergunta','Ele fala com o leitor'], a:1, h:'Dá para ver medo "por dentro" só olhando de fora?', e:'Ele conhece os sentimentos escondidos do personagem.'},
   {type:'mc', q:'Passe para a 3ª pessoa: "Eu cheguei atrasada e todos olharam para mim."', o:['Ela chegou atrasada e todos olharam para ela.','Nós chegamos atrasadas e todos olharam para nós.','Eu chegava atrasada e todos me olhavam.','Ela cheguei atrasada e todos olharam para mim.','Você chegou atrasada e todos olharam para você.'], a:0, h:'Troque "eu" por "ela" e ajuste o verbo.', e:'eu cheguei → ela chegou; mim → ela.'},
   {type:'mc', q:'No conto "O guarda-chuva amarelo" (aula 9), o foco narrativo é:', o:['1ª pessoa, narrado por Bruno','1ª pessoa, narrado por dona Irene','3ª pessoa','2ª pessoa','misturado'], a:2, h:'"Bruno saiu atrasado…"', e:'Narrador de fora: 3ª pessoa.'},
   {type:'mc', q:'Qual trecho está em 3ª pessoa e NÃO mostra pensamentos (narrador observador)?', o:['A','B','C','D','Todos'], a:1, h:'Só mostra o que se vê.', e:'B só descreve ações visíveis: Marina abriu a janela, o vizinho regava.'}
  ]}
}
];
