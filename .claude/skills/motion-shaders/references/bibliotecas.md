# As seis bibliotecas

Conferidas em 26/12/2026. Trave a versão: Paper Shaders avisa que muda a API entre versões 0.0.x.

## Paper Shaders · github.com/paper-design/shaders
- `@paper-design/shaders-react@0.0.84` (React) ou `@paper-design/shaders` (JS puro). Apache-2.0, uso comercial livre. Ao redistribuir o código em outra biblioteca, manter LICENSE e NOTICE.
- `speed={0} frame={quadro / fps * 1000}`: `frame` é em **milissegundos**, não em número de quadro.
- Passe `width` e `height`; sem tamanho, o canvas some.
- Componentes: ColorPanels, Dithering, DotGrid, DotOrbit, FlutedGlass, GemSmoke, GodRays, GrainGradient, HalftoneCmyk, HalftoneDots, Heatmap, ImageDithering, LensDistortion, LiquidMetal, MeshGradient, Metaballs, NeuroNoise, PaperTexture, PerlinNoise, PulsingBorder, SimplexNoise, SmokeRing, Spiral, StaticMeshGradient, StaticRadialGradient, Swirl, Voronoi, Warp, Water, Waves.
- Props de cada um: tipos em `node_modules/@paper-design/shaders-react/dist/shaders/*.d.ts`.

## Theatre.js · github.com/theatre-js/theatre
- `@theatre/core@0.7.2`, Apache-2.0. É o que vai no vídeo.
- `@theatre/studio` (editor visual) é **AGPL-3.0**: só para editar localmente, nunca em site ou app publicado.
- O repositório público está parado desde 2024; o pacote funciona.
- A animação mora num JSON (`exemplos/remotion/titulo.theatre.json`). `position` é em segundos. `handles` são quatro números: os dois primeiros são a chegada no keyframe, os dois últimos a saída.
- A chave da propriedade no JSON é o caminho serializado: `"[\"y\"]"`.
- Para um movimento simples, `interpolate` e `spring` do Remotion bastam.

## liquidGL · github.com/naughtyduk/liquidGL
- Pacote npm: `liquid-gl@3.0.0` (com hífen). MIT só para o código; os áudios e fontes da pasta `assets/` do repositório não podem ser reaproveitados.
- Na nuvem, use `engine: "webgl2"` e `reveal: "none"`.
- Ele fotografa o fundo. Vídeo atrás do vidro atualiza sozinho; texto animado precisa de `liquidGL.registerDynamic(".seletor")`; animação CSS não é refratada.
- O vidro precisa ser `position: fixed` e ter `z-index` alto. Use `--espera 3000`.

## glass-ripple · github.com/ZenAlexa/glass-ripple
- `glass-ripple@2.2.0` + `three@0.182.0`. MIT. O GitHub mostra 2.3.0, mas o npm publicou até a 2.2.0.
- Vem com 186 logos de marcas em `glass-ripple/icons`. As marcas continuam sendo dos donos: não use logo de terceiro como se fosse parceria.
- Logo própria: `{ svgPath, color, viewBox, scale, position }` ou `{ svg: "<svg…>" }`.
- O visual padrão é bem CRT e puxa a cor para RGB. Para a cor da marca aparecer, desligue com `effects: { retroScreen: false }`.
- É o mais pesado aqui: filme em 540x960 e amplie, se demorar.

## glsl-playground · github.com/aaaa-zhen/glsl-playground
- Quatro HTML soltos, sem npm: `siri-wave`, `siri-edge-light`, `liquid-glass`, `metaball-search`. O README diz MIT, mas não há arquivo LICENSE; por isso o código não foi copiado para cá.
- Usar: `git clone --depth 1 https://github.com/aaaa-zhen/glsl-playground`, copiar o HTML para a pasta de trabalho, esconder os botões da demo e aumentar o canvas, que é pequeno.
- Só o `siri-wave` foi testado com o `filmar.mjs`.

## React Bits · github.com/DavidHDev/react-bits
- MIT + Commons Clause: pode usar em vídeo, site e trabalho pago. Não pode vender nem redistribuir os componentes em si. Não faça commit deles neste repositório de skills.
- O site reactbits.dev é bloqueado na nuvem. Pegue o componente pelo GitHub, sem baixar os 520 MB:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/DavidHDev/react-bits rb
git -C rb sparse-checkout set src/ts-default/Backgrounds/LightRays
cp -r rb/src/ts-default/Backgrounds/LightRays componentes/
```

- Pastas: `Animations`, `Backgrounds`, `Components`, `Micro`, `TextAnimations`. Veja os `import` do arquivo para saber o que instalar (`ogl`, `three`, `gsap`, `motion`).
- Só o `LightRays` foi testado com o `filmar.mjs`.
