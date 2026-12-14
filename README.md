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
