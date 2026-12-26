import React from "react";
import { createRoot } from "react-dom/client";
// Copiado do repositório oficial para a pasta de trabalho (ver references/bibliotecas.md).
import LightRays from "./componentes/LightRays/LightRays";
createRoot(document.getElementById("raiz")).render(<LightRays raysOrigin="top-center" raysColor="#EEA534" followMouse={false} />);
