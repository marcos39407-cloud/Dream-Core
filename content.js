'use strict';
/* ===== ANTESSALA · conteúdo =====
   Para adicionar ou editar itens, mexa só neste arquivo.
   Ele é carregado antes de script.js. */

/* ---------- 1) CONTEÚDO ----------
   cat: 'galeria' | 'videos' | 'lugares'
   kind: hall | pool | stairs | moon | field | door
   Para usar imagem/vídeo reais: src:'assets/images/foto.jpg' (galeria/lugares)
   ou src:'assets/video/fita.mp4' (videos). Sem src, a cena é desenhada. */
const SKY = {
  dia:   ['#bcd4f5', '#f7d5e8', '#8d9bd6'],
  bruma: ['#eef0fb', '#cfe0ff', '#f2b8d0'],
  ocaso: ['#2a2650', '#8f7fc4', '#f2b8d0'],
  noite: ['#0d0f22', '#2a2650', '#6f8fc9']
};
const ITEMS = [
  { id:'corredor-azul', cat:'galeria', title:'Corredor sem fim', sub:'Luzes acesas, ninguém em casa', kind:'hall', seed:3, sky:SKY.bruma, gnd:'#a9b9e6',
    text:'As luzes funcionam, o carpete está limpo e há portas dos dois lados. Nenhuma delas tem número.\nVocê caminha o que parecem minutos e o fundo do corredor continua do mesmo tamanho.' },
  { id:'piscina-vazia', cat:'galeria', title:'A piscina às três da tarde', sub:'A água parada lembra de alguém', kind:'pool', seed:8, sky:SKY.dia, gnd:'#9fd0e8',
    text:'Azulejos brancos, arcos baixos, um eco de risada que vem de outro andar.\nA água nunca balança, mas há uma marca de pé molhado na borda.' },
  { id:'escada-ceu', cat:'galeria', title:'Escada para o céu errado', sub:'Todos os degraus levam para cima', kind:'stairs', seed:12, sky:SKY.ocaso, gnd:'#2a2650',
    text:'A escada não está presa a nada. No topo, uma luz branca que não esquenta.\nQuem sobe diz que já ouviu o próprio nome, uma vez, em voz de criança.' },
  { id:'lua-baixa', cat:'galeria', title:'Lua baixa demais', sub:'Ela chegou mais perto enquanto você dormia', kind:'moon', seed:5, sky:SKY.noite, gnd:'#1b2150',
    text:'O lago reflete uma lua maior do que a do céu. Os dois nunca combinam.\nÉ melhor não conferir qual das duas é a verdadeira.' },
  { id:'poste-ligado', cat:'galeria', title:'O poste que ainda funciona', sub:'Um campo inteiro esperando uma carona', kind:'field', seed:21, sky:SKY.dia, gnd:'#8aa0d6',
    text:'Capim na altura do joelho, vento morno e um único poste aceso em pleno dia.\nAlguém combinou de te buscar aqui. Você só não lembra quem.' },
  { id:'porta-horizonte', cat:'galeria', title:'Porta no horizonte', sub:'Entreaberta há muito tempo', kind:'door', seed:30, sky:SKY.bruma, gnd:'#c6b4e0',
    text:'Uma porta sozinha, longe, com luz saindo pela fresta.\nQuanto mais você anda, mais ela parece uma lembrança do que uma porta.' },

  { id:'fita-shopping', cat:'videos', title:'Fita 01: Shopping às 6h', sub:'Sem som, sem funcionários', kind:'hall', seed:41, sky:SKY.dia, gnd:'#c9b6e4',
    text:'Corredores de loja com a música desligada e as vitrines acesas. Alguém esqueceu a câmera ligada no balcão da praça de alimentação.\nPara usar um vídeo real, coloque o arquivo em assets/video/ e adicione src neste item.' },
  { id:'fita-festa', cat:'videos', title:'Fita 02: A festa acabou', sub:'Balões ainda no teto', kind:'pool', seed:52, sky:SKY.bruma, gnd:'#f0c3dc',
    text:'Uma sala de festa depois do último convidado. Os balões descem devagar, um por hora.\nA fita termina quando alguém, fora do quadro, diz "pode apagar".' },
  { id:'fita-estrada', cat:'videos', title:'Fita 03: Estrada sem nome', sub:'Dirigir devagar, janelas abertas', kind:'field', seed:63, sky:SKY.ocaso, gnd:'#4a4690',
    text:'O entardecer dura mais do que deveria. A estrada tem faixas pintadas para um carro que ninguém dirige.\nO rádio chia uma música que você conhece, mas não sabe de onde.' },

  { id:'casa-vovo', cat:'lugares', title:'A casa que você lembra', sub:'Nunca visitou, conhece cada cômodo', kind:'door', seed:71, sky:SKY.ocaso, gnd:'#7d6aa8',
    text:'Cheiro de bolo e janelas fechadas. O sofá fica onde você sabia que ficaria.\nNa cozinha, um calendário parado num dia de verão de 1998.' },
  { id:'escola-verao', cat:'lugares', title:'Escola em férias', sub:'Os corredores guardam o barulho', kind:'hall', seed:82, sky:SKY.dia, gnd:'#b5c6ee',
    text:'Armários abertos, giz no quadro, a quadra com a luz de fim de tarde.\nO sinal toca e ninguém aparece. Só os sapatos de alguém, alinhados na porta.' },
  { id:'aeroporto', cat:'lugares', title:'Aeroporto sem voos', sub:'O painel mostra horários impossíveis', kind:'stairs', seed:93, sky:SKY.bruma, gnd:'#cfd8f5',
    text:'Esteiras rolando sem malas e portões numerados até um número que não existe.\nO alto-falante pede, com muita calma, que você não se preocupe.' },
  { id:'lago-hotel', cat:'lugares', title:'Hotel do lago', sub:'Reserva em seu nome, desde sempre', kind:'moon', seed:104, sky:SKY.noite, gnd:'#1f2a62',
    text:'O saguão tem poltronas de veludo e um aquário sem peixes. A chave já está no balcão.\nO quarto dá para o lago, e o lago dá para o céu invertido.' },
  { id:'janela-quarto', cat:'galeria', title:'A janela do quarto', sub:'A cortina respira sozinha', kind:'window', seed:111, sky:SKY.dia, gnd:'#b9a8dc',
    text:'Tem vento dentro do quarto, mas a janela está fechada.\nLá fora, o céu é o mesmo de todas as tardes de domingo.' },
  { id:'baloes-tarde', cat:'galeria', title:'Balões sem festa', sub:'Subindo devagar, sem dono', kind:'balloons', seed:122, sky:SKY.bruma, gnd:'#b7cdf0',
    text:'Ninguém soltou. Eles só decidiram ir embora ao mesmo tempo.\nUm deles tem o seu nome escrito, bem pequeno.' },
  { id:'fita-quarto', cat:'videos', title:'Fita 04: Quarto de criança', sub:'A câmera não sabe onde focar', kind:'window', seed:133, sky:SKY.ocaso, gnd:'#8a79c0',
    text:'A câmera tenta focar na janela, desiste e mostra o chão. Dá para ouvir um desenho animado ao fundo.\nNinguém aparece, mas a luz muda como se alguém atravessasse o cômodo.' },
  { id:'sala-espera', cat:'lugares', title:'Sala de espera', sub:'Sua senha é a próxima', kind:'window', seed:144, sky:SKY.bruma, gnd:'#cbd3f0',
    text:'Cadeiras azuis, revistas de anos que não aconteceram e uma planta artificial regada com cuidado.\nO painel pisca o seu número, mas nenhuma porta se abre.' },
  { id:'jardim-baloes', cat:'lugares', title:'Jardim de balões', sub:'Um parque de diversões depois do horário', kind:'balloons', seed:155, sky:SKY.dia, gnd:'#a7d0c6',
    text:'Carrossel parado, algodão-doce em plástico e balões presos a nada.\nO portão está aberto. Ele sempre esteve.' },
  { id:'rua-noite', cat:'galeria', title:'Rua depois do turno', sub:'Os postes acendem sozinhos', src:'assets/images/rua-noite.jpg',
    text:'O expediente acabou faz horas, mas os sinais ainda trocam de cor para ninguém.\nAlguns prédios têm uma janela acesa. Nenhuma delas é a sua.' },
  { id:'quarto-estrelas', cat:'galeria', title:'Quarto sem teto', sub:'O céu entra sem pedir licença', src:'assets/images/quarto-estrelas.jpg',
    text:'Azulejos até onde a vista alcança, uma cama feita e um abajur que não esquenta.\nPelo buraco no teto dá para contar as estrelas. Elas são sempre as mesmas, e sempre mais perto.' },
  { id:'escadaria-baloes', cat:'galeria', title:'Escadaria de balões', sub:'Ninguém lembra quem encheu', src:'assets/images/escadaria-baloes.jpg',
    text:'O relógio da parede parou na hora da festa. Os balões ocupam o andar inteiro, até o corrimão.\nSe você descer, eles se afastam só o bastante para abrir caminho.' },
  { id:'campo-lua', cat:'galeria', title:'Lua no campo vazio', sub:'Ela nasce devagar para não assustar', src:'assets/images/campo-lua.jpg',
    text:'O capim é curto demais para esconder alguma coisa, e mesmo assim você sente que está sendo observado.\nA lua nunca termina de subir. Fica na metade, esperando você decidir se vai embora.' },
  { id:'corredor-hotel', cat:'galeria', title:'Corredor do hotel', sub:'Todas as portas sabem o seu nome', src:'assets/images/corredor-hotel.jpg',
    text:'O tapete vermelho continua além do ponto em que o corredor deveria acabar.\nAs portas de madeira estão fechadas, mas dá para ouvir alguém arrumando um quarto.' },
  { id:'salao-alagado', cat:'galeria', title:'Salão alagado', sub:'A água lembra de cada azulejo', src:'assets/images/salao-alagado.jpg',
    text:'Colunas brancas, luz de fim de tarde e um chão que reflete um teto mais alto do que o verdadeiro.\nA água não faz barulho. Só desenha, bem devagar, o caminho que você vai fazer.' }
];
