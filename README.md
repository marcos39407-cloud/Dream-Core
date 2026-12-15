# Antessala

Site Dreamcore / Weirdcore em HTML, CSS e JavaScript puros. Sem servidor, sem banco de dados, sem custo.

## Estrutura

```
antessala/
├── index.html      páginas e menu
├── style.css       visual (cores e fontes no topo)
├── content.js      lista de itens (edite aqui para adicionar conteúdo)
├── script.js       cenas, navegação e áudio
├── .nojekyll       evita processamento do Jekyll no GitHub Pages
└── assets/
    ├── images/     suas imagens (.jpg, .webp)
    ├── video/      seus vídeos (.mp4)
    └── audio/      sua música (.mp3)
```

As cenas são desenhadas por código (canvas), então o site funciona e carrega rápido sem nenhuma imagem. A música ambiente também é gerada no navegador.

## Publicar no GitHub Pages

1. Crie uma conta em github.com.
2. Clique em **New repository**, dê um nome (ex.: `antessala`), deixe **Public** e crie.
3. Clique em **uploading an existing file** e arraste **todo o conteúdo** da pasta `antessala` (incluindo `assets` e `.nojekyll`). Clique em **Commit changes**.
4. Vá em **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
6. Em cerca de 1 minuto o site fica em `https://SEU-USUARIO.github.io/antessala/`.

Para atualizar, envie os arquivos alterados da mesma forma; o site republica sozinho.

## Como editar

- **Novo item:** em `content.js`, copie um objeto da lista `ITEMS` e mude `id` (único, sem espaços), `cat`, `title`, `sub`, `text`.
- **Imagem real:** coloque o arquivo em `assets/images/` e adicione `src:'assets/images/foto.jpg'` ao item.
- **Vídeo real:** coloque o `.mp4` em `assets/video/` e adicione `src:'assets/video/fita.mp4'` ao item de `cat:'videos'`.
- **Cores e fontes:** variáveis `:root` no início de `style.css`.
- **Frases da página inicial:** lista `WHISPERS` em `script.js`.

Use só imagens e vídeos que você criou ou que tenham licença livre (ex.: Unsplash, Pexels, Wikimedia Commons).

## Novidades (v2)

- **Música própria:** coloque um arquivo chamado `ambiente.mp3` em `assets/audio/`. Se ele existir no site publicado, o botão Música toca esse arquivo (com o volume do controle). Sem ele, toca o som gerado.
- **Cenas novas:** `window` (janela com cortina) e `balloons` (balões). Use no campo `kind` de um item.
- **Céu da página inicial** muda com a hora do dia, e a contagem de visitas fica salva no navegador.
- **Segredo:** existe uma página escondida. Pistas: uma palavra para digitar e um lugar para clicar três vezes.

## Ajustes (v2.1)

- **Menu mobile corrigido:** o blur da barra ficava no próprio `.bar` e encolhia o menu de tela cheia; agora fica em um `::before`.
- **Navegação:** cliques rápidos entre páginas não se atropelam mais, e as setas ← → do teclado passam entre os itens.
- **Segurança do conteúdo:** títulos e textos de `content.js` são escapados, então aspas e `<` não quebram a página.
- **Aba do navegador:** o título correto volta ao retornar para a aba (antes virava sempre "Antessala").
- **Movimento reduzido:** as cenas não ficam mais em branco ao redimensionar a janela.
- **Celular:** o granulado animado fica parado, para poupar bateria.

## Novidades (v3)

- **Visual pastel** (lilás, azul e rosa) com névoa suave, brilhos flutuando e cartões de vidro.
- **Fitas VHS:** cada fita é um cassete com etiqueta, e o vídeo abre num "televisor" com `PLAY`, relógio, data, `SP`, ruído e faixa de rastreio.
- **Controles de som** novos: botões de vidro, equalizador animado quando a música toca e volume com gradiente.
- **Imagens ligadas às descrições:** Corredor sem fim, A piscina às três da tarde, Lua baixa demais, O poste que ainda funciona (galeria), Escola em férias e Hotel do lago (lugares).
- **Vídeos nas fitas** (`assets/video/`): `fita-shopping`, `fita-festa`, `fita-estrada` e `fita-quarto`. Eles foram gerados a partir das imagens, com efeito de fita, e servem de provisório. Para usar vídeos reais ou de IA, coloque o `.mp4` na mesma pasta com o **mesmo nome** (e, se quiser, um `.jpg` de capa com o mesmo nome). Para fita nova: copie um item `cat:'videos'` em `content.js` com `src` e `poster`.

## Segredos (spoilers!)

Há 5 salas escondidas. O rodapé mostra o progresso (ex.: `2/5 salas`). Ao achar todas, a porta da página inicial passa a brilhar rosa.

1. **O quarto:** digitar `acordar` em qualquer página, ou clicar 3 vezes no rodapé.
2. **O espelho** (`#/sala/espelho`): digitar `espelho`. A pista está no quarto.
3. **Sala das estrelas:** de tempos em tempos uma estrela cai pela tela. Pegue 5 (a contagem fica salva).
4. **Fita 00:** em uma fita aberta, clicar 5 vezes no relógio (canto superior direito).
5. **Subsolo:** código antigo na página inicial: ↑ ↑ ↓ ↓ ← → ← → B A.

Pequenos segredos: clicar 5 vezes na logo, clicar 3 vezes no título da página inicial, ficar 1 minuto parado, abrir o console do navegador, visitar às 3 da manhã.

Para criar uma sala nova, adicione um objeto na lista `SECRETS` de `content.js` (o endereço é `#/sala/id`) e escolha um gatilho em `script.js`.

## Fotos e vídeos de terceiros (fanart, fan vídeos)

Para usar material de outras pessoas sem copiar o arquivo, aponte para a fonte e dê o crédito:

- **Vídeo do YouTube:** no item de `cat:'videos'`, adicione `yt:'ID_DO_VIDEO'` (a parte depois de `v=` no link), `poster:'assets/video/capa.jpg'` (uma capa sua, usada na lista) e `credit:'Nome do autor'`, com `link:'https://...'` se quiser. O vídeo continua no canal do autor.
- **Imagem:** baixe o arquivo (ideal com permissão do autor ou licença livre, como Pexels, Pixabay, Unsplash ou Wikimedia), coloque em `assets/images/` e use `src` com `credit` e `link`.

## Novidades (v4)

- **Interface nova:** um "computador antigo" dreamcore, com janelas de bisel, barra de tarefas, menu Iniciar, relógio e ícones na área de trabalho. O céu muda com a hora do dia.
- **Música nova:** caixa de música com acordes suaves, eco de salão vazio e chiado de fita gasta, tudo gerado no navegador. Para usar um arquivo seu, coloque `ambiente.mp3` em `assets/audio/` (ou na raiz).
- **Imagens e vídeos mais teimosos:** se um arquivo não for achado em `assets/images/` ou `assets/video/`, o site procura o mesmo nome na raiz. Assim funciona mesmo se você enviar os arquivos soltos, sem pastas.
- **Vídeo preto corrigido:** removi os efeitos de mistura de cores que ficavam por cima do vídeo em alguns celulares.
- **Dica de envio pelo celular:** no GitHub do celular não dá para enviar pastas, então envie os `.jpg`, `.mp4` e `.mp3` direto na raiz do repositório.

## Visual (v5): Dreamcore clássico

- Céu azul pastel com nuvens, brilho de sol, tons de rosa e pêssego, grama clara e porta luminosa. À noite (depois das 20h e antes das 5h) o céu escurece; no fim de tarde fica rosa e pêssego.
- Fotos viram polaroides desbotadas, as páginas viram painéis de vidro fosco, e a barra de baixo ficou só uma faixa suave com o menu, a música, os efeitos e o relógio.
- Cores e fontes ficam nas variáveis `:root` no fim do `style.css`.

## Visual (v6): colagem Dreamcore

- **Página inicial** montada como a colagem clássica: céu azul forte com nuvens, grama vibrante, escada de pedra até uma porta rachada, cogumelos com olho, olhos que seguem o cursor, olho gigante no céu, rostinho triste e avisos empilhados no estilo Windows 98.
- A porta leva aos **Lugares**. O aviso tem botões para Galeria, Fitas e Lugares, e muda de frase quando você clica nele.
- Páginas internas são janelas de aviso sobre o céu e a grama. O desenho da cena está no `index.html` (bloco `<svg class="scene">`).

## Correção de imagens e vídeos (v6.1)

- **`media.js`:** guarda cópias embutidas das imagens e vídeos padrão. Com ele, o site mostra tudo mesmo sem as pastas `assets`. Basta enviar estes 5 arquivos juntos, direto na raiz do repositório: `index.html`, `style.css`, `script.js`, `content.js` e `media.js`.
- **Vídeo:** os controles ficavam cortados para fora da moldura (parecia tela preta sem botão de play). Isso foi corrigido, e o vídeo mostra a capa até você apertar play.
- **Arquivos seus:** para usar uma imagem ou vídeo próprio, coloque em `assets/` com um nome novo e aponte em `content.js`. O `media.js` só cobre os nomes padrão.

## Visual (v7): Windows XP

- Barra de tarefas azul com botão "Antessala" verde e menu Iniciar, bandeja com música, efeitos, volume e relógio, e avisos no formato de balão do XP.
- Janelas com barra de título azul arredondada e botões de minimizar, maximizar e fechar (só o vermelho funciona). Botões e controles no estilo XP.
- Fundo de céu com nuvens e colina verde. Na página inicial: ícones de área de trabalho, aviso empilhado, escada de pedra até uma porta rachada, olho no céu (clique nele) e porta flutuante.
- Tirei os elementos de desenho (rostinho, cogumelos) para a cena ficar mais realista. Se quiser algum de volta, é só pedir.

## Imagens e visual (v7.1)

- **Todos os itens têm foto.** As cenas desenhadas em cores chapadas saíram da galeria e dos lugares (o código delas continua no `script.js`). As fotos novas (`escada-ceu`, `janela-quarto`, `baloes-tarde`, `porta-horizonte`, `casa-vovo`, `escola-verao`, `aeroporto`, `sala-espera`, `jardim-baloes`) são recortes e ajustes de cor das suas fotos originais, enquanto não há fotos novas. Para trocar, coloque o arquivo com um nome novo em `assets/images/` e aponte `src` em `content.js`.
- **Salas escondidas** (`SECRETS`) também usam foto.
- Página inicial mais sóbria: título em fonte lisa, contador discreto, sem os olhinhos decorativos.
