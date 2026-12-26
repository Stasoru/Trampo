// Fundo Paper Shaders + título animado por Theatre.js, os dois presos ao quadro do Remotion.
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { MeshGradient, LiquidMetal } from "@paper-design/shaders-react";
import { getProject, types } from "@theatre/core";
import estado from "./titulo.theatre.json";

export const PaperETheatre: React.FC<{ texto?: string }> = ({ texto = "BECO" }) => {
  const quadro = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const obj = useMemo(
    () =>
      getProject("Titulo", { state: estado })
        .sheet("Cena")
        .object("Titulo", {
          y: types.number(0, { range: [-2000, 2000] }),
          opacidade: types.number(1, { range: [0, 1] }),
        }),
    [],
  );
  // Escrever a posição a cada quadro (nunca sequence.play()) deixa o render determinístico.
  obj.sheet.sequence.position = quadro / fps;
  const v = obj.value;
  const ms = (quadro / fps) * 1000;
  return (
    <AbsoluteFill style={{ backgroundColor: "#17171a" }}>
      {/* speed={0} + frame em milissegundos = shader controlado pelo Remotion */}
      <MeshGradient speed={0} frame={ms} width={width} height={height}
        colors={["#17171a", "#5a3a10", "#EEA534", "#2a2a30"]} distortion={0.9} swirl={0.5} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <LiquidMetal speed={0} frame={ms} width={640} height={640} shape="diamond"
          colorBack="#00000000" colorTint="#ffd9a0" />
        <div style={{ font: "800 190px Montserrat, sans-serif", color: "#fff", opacity: v.opacidade, transform: `translateY(${v.y}px)` }}>
          {texto}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
