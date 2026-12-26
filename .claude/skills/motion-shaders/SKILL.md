---
name: motion-shaders
description: Efeitos de shader e motion para vídeos (Remotion ou página filmada) e sites, com Paper Shaders, Theatre.js, liquidGL, glass-ripple, glsl-playground e React Bits. Use quando o pedido envolver fundo animado, degradê vivo, metal ou vidro líquido, refração, ondulação de água, tela CRT, brilho estilo Siri, ou para transformar um efeito web em vídeo.
---

# Motion shaders

Seis bibliotecas testadas neste ambiente de nuvem (sem GPU, WebGL por software) em 26/12/2026. São bibliotecas de código, então cada projeto instala só as que usar, com versão travada.

## Escolher

| Quero | Uso | Como vira vídeo |
| --- | --- | --- |
| Fundo vivo, degradê, metal líquido, fumaça, raios, halftone, água | Paper Shaders | Direto no Remotion |
| Coreografia fina com curvas por propriedade, câmera 3D | Theatre.js (`@theatre/core`) | Direto no Remotion |
| Placa de vidro que distorce o que está atrás | liquidGL | `scripts/filmar.mjs` |
| Logo que ondula como água, com cara de TV antiga | glass-ripple | `scripts/filmar.mjs` |
| Onda de voz ou borda de luz estilo Siri, gotas que se fundem | glsl-playground | `scripts/filmar.mjs` |
| Componente React pronto (texto, galeria, cursor, fundo) | React Bits: ler também a skill `react-bits` | `scripts/filmar.mjs` |

Um efeito forte por cena. Se Paper Shaders resolve, prefira ele: é o mais rápido e o mais previsível.

## Regra que vale para todos

O vídeo é quem manda no tempo. Efeito que anda pelo relógio do navegador treme ou pula quadro no render. Por isso:

- **No Remotion:** só entra o que aceita o tempo de fora (Paper com `speed={0}` e `frame`, Theatre com `sequence.position`). Nunca `requestAnimationFrame` nem `sequence.play()`.
- **O resto:** filme a página com `scripts/filmar.mjs`, que troca o relógio da página por um virtual, e use o MP4 no Remotion com `<OffthreadVideo>`.

Detalhes, versões, licenças e armadilhas de cada uma: [references/bibliotecas.md](references/bibliotecas.md).

## Remotion (Paper + Theatre)

```bash
npm i -E @paper-design/shaders-react@0.0.84 @theatre/core@0.7.2
npx remotion still MinhaCena out/q.png --frame=40 --gl=swangle   # conferir
npx remotion render MinhaCena out/video.mp4 --gl=swangle
```

`--gl=swangle` é para a nuvem. Num PC com placa de vídeo, use `--gl=angle`.
Exemplo pronto: `exemplos/remotion/` (copie os dois arquivos para `src/cenas/` e registre a composição). O estúdio do projeto fica em `/mnt/project-files/remotion-estudio/projeto`; copie para uma pasta de trabalho antes de instalar.

## Filmar uma página

Copie `exemplos/web/` para uma pasta de trabalho e, nela:

```bash
npm init -y && npm i -E liquid-gl@3.0.0 glass-ripple@2.2.0 three@0.182.0 react@19.2.0 react-dom@19.2.0 esbuild
npx esbuild vidro-liquido.js --bundle --format=esm --outfile=vidro-liquido.bundle.js
SK=<pasta desta skill>
node $SK/scripts/filmar.mjs vidro-liquido.html conferir/ --so 0,60 --espera 3000   # quadros soltos
node $SK/scripts/filmar.mjs vidro-liquido.html vidro.mp4 --seg 4 --fps 30          # vídeo
```

- Confira 2 ou 3 quadros com `--so` antes de renderizar tudo.
- `--roteiro arquivo.mjs` mexe na página a cada quadro (mover o ponteiro, clicar). O glass-ripple só ondula com ponteiro: ver `exemplos/web/onda-vidro.roteiro.mjs`.
- `[erro na página]` na saída quer dizer efeito quebrado, mesmo que o arquivo saia.
- Para `.jsx`, acrescente `--jsx=automatic` ao esbuild.
- O script precisa de `ffmpeg` e do Playwright, que já vêm na nuvem.
