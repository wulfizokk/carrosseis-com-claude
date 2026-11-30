// Renderiza um carrossel (carrosseis/<nome>.json) em imagens 1080x1350 dentro de saida/<id>/.
// Uso: node render.mjs carrosseis/exemplo.json
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const arquivos = process.argv.slice(2);
if (!arquivos.length) {
  console.error("informe ao menos um arquivo: node render.mjs carrosseis/exemplo.json");
  process.exit(1);
}

// O pacote temporário é apagado no fim, para não acumular gigas na pasta Temp a cada render.
const pacote = mkdtempSync(path.join(os.tmpdir(), "carrossel-"));
process.on("exit", () => {
  try { rmSync(pacote, { recursive: true, force: true }); } catch { /* fica para a próxima */ }
});
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), outDir: pacote });

for (const arq of arquivos) {
  const c = JSON.parse(readFileSync(arq, "utf8"));
  const saida = path.resolve("saida", c.id);
  mkdirSync(saida, { recursive: true });
  for (let i = 0; i < c.slides.length; i++) {
    const inputProps = { slide: c.slides[i] };
    const composition = await selectComposition({ serveUrl, id: "Revista", inputProps });
    const destino = path.join(saida, `${String(i + 1).padStart(2, "0")}.png`);
    await renderStill({ composition, serveUrl, output: destino, inputProps, imageFormat: "png" });
    console.log("ok", destino);
  }
}
process.exit(0);
