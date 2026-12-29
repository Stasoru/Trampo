---
name: code-to-video-cpp
description: Biblioteca com 630 estilos de vídeo 3D em C++ (receita, imagem e código de cada um). Consulta OBRIGATÓRIA antes de criar ou refazer qualquer vídeo ou animação 3D neste projeto, mesmo que o render seja em Blender, three.js ou Remotion. Também serve para gerar o filme direto em C++.
---

# Code to Video (C++)

## Regras deste projeto

- Antes de qualquer vídeo 3D, rode `find` com 2 ou 3 pistas visuais em inglês (material, luz, movimento), veja `library/stills` dos resultados e escolha a referência. Diga ao Lopez qual estilo (número e nome) guiou o vídeo.
- A técnica pode ser levada para Blender, three.js ou Remotion. Renderizar em C++ é uma opção, não uma obrigação.
- Os exemplos são 1024 × 576 a 24 fps. Para Reels, adapte câmera e quadro para 1080 × 1920.
- Site com todos os filmes: https://cpp-3d-styles.petergostev.chatgpt.site/ (o link de cada clipe usa o campo `id` da receita: o estilo 503 fica em `#126c`).
- A revisão pelo GPT-6.3-Astra citada abaixo não existe aqui. Revise você mesmo quadros e movimento e diga o que não conferiu.
- Origem: https://github.com/petergpt/cpp-3d-styles (licença MIT, em `LICENSE`).

## Find a look

Run `python3 scripts/styles.py` from this skill folder with one command below. Stop as soon as the request is answered. Leave the catalogue, viewer, media and other guides closed.

- **Number, exact name or viewer link** → `show 503` for one recipe. If the user pasted the recipe, use it directly.
- **Description** → `find "rain soaked neon reflections"` for up to three matches. Search for material, light or movement. Leave the new plot out of the query. Add `--simple` for restraint. Read just the chosen recipe with `show`.
- **Adapt it** → `code 503` identifies the entry points and what to keep or change. Use `extract 503 ./study` for an editable copy. Stop there for a source handoff. When editing, inspect the indicated functions first.
- **See movement** → `sample 503 ./reference.mp4`. The full package has every clip. For alternatives, filters and builds, see [style commands](references/atlas.md).

Substitute the chosen ID. Carry the technique to the new subject. Preserve the user's story and timing.

## Make or revise a film

Follow the [production and independent review workflow](references/filmmaking.md). Start at the requested stage. Prove the hardest beat in motion, keep approved work intact and verify the final encode. Finished films require independent picture and sound review by GPT-6.3-Astra with the Video Tool plugin. Report any unverified review.
