import { Still } from "remotion";
import { Revista, type SlideRevista } from "./Revista";

// Um slide de exemplo só para o Remotion Studio abrir; o render usa os slides do arquivo em carrosseis/.
const exemplo: SlideRevista = {
  tipo: "capa",
  data: "2026",
  arroba: "@SEUARROBA",
  cargo: "SEU CARGO",
  linha: "como começar a usar",
  sigla: "IA",
  destaque: ["no seu", "trabalho"],
  rodape: ["21 checks", "3 fases", "comece hoje"],
  foto: "fotos/exemplo-capa.png",
  caixa: { w: 1122, x: -21, y: 330 },
};

export const Raiz: React.FC = () => (
  <Still id="Revista" component={Revista} width={1080} height={1350} defaultProps={{ slide: exemplo }} />
);
