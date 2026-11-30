import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadInterTight } from "@remotion/google-fonts/InterTight";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Carrossel "revista": fundo claro, foto real em preto e branco, serifada preta + itálico laranja.
// Molde usado no @aldimarmkt. Cores, textos, fotos e objetos são do projeto.
const { fontFamily: serif } = loadSerif("normal", {
  weights: ["400"],
  subsets: ["latin", "latin-ext"],
});
loadSerif("italic", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const { fontFamily: sans } = loadInterTight("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});
const { fontFamily: mono } = loadMono("normal", {
  weights: ["500"],
  subsets: ["latin", "latin-ext"],
});

const PAPEL = "#EFEFED";
const TINTA = "#111111";
// Acento: a cor de destaque. Troque pela cor da sua marca.
const ACENTO = "#D97757";

// Faísca de raios desiguais, referência à marca do Claude: fica atrás da foto para o leitor ligar o post a Claude Code.
const RAIOS = [1, 0.72, 0.9, 0.66, 0.96, 0.7, 0.86, 0.62, 1, 0.74, 0.9, 0.68];
const Faisca: React.FC<{ x: number; y: number; t: number; giro?: number; op?: number }> = ({ x, y, t, giro = 0, op = 1 }) => (
  <svg
    width={t}
    height={t}
    viewBox="-100 -100 200 200"
    style={{ position: "absolute", left: x - t / 2, top: y - t / 2, opacity: op, transform: "rotate(" + giro + "deg)" }}
  >
    {RAIOS.map((r, i) => {
      const a = (i * Math.PI * 2) / RAIOS.length;
      return (
        <line
          key={i}
          x1={Math.cos(a) * 10}
          y1={Math.sin(a) * 10}
          x2={Math.cos(a) * 92 * r}
          y2={Math.sin(a) * 92 * r}
          stroke={ACENTO}
          strokeWidth={15}
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);
// Marca opcional no fecho, ao lado do "comente": "claude" (faísca), "codex" (terminal) ou "nenhuma" (padrão).
type Marca = "claude" | "codex" | "nenhuma";
const MarcaIA: React.FC<{ marca?: Marca; x: number; y: number; t: number }> = ({ marca = "nenhuma", x, y, t }) => {
  if (marca === "nenhuma") return null;
  if (marca === "codex") {
    return (
      <div
        style={{
          position: "absolute",
          left: x - t / 2,
          top: y - t / 2,
          width: t,
          height: t,
          borderRadius: t * 0.22,
          background: TINTA,
          color: PAPEL,
          fontFamily: mono,
          fontWeight: 500,
          fontSize: t * 0.46,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "rotate(8deg)",
        }}
      >
        {">_"}
      </div>
    );
  }
  return <Faisca x={x} y={y} t={t} giro={8} />;
};

// Caixa da foto no slide: largura, canto e se o busto esfuma para o papel (para recorte que termina reto).
type Caixa = { w: number; x: number; y: number; esfuma?: boolean };
const ESFUMA = "linear-gradient(to bottom, #000 79%, transparent 85.5%)";

const Foto: React.FC<{ src: string; c: Caixa }> = ({ src, c }) => (
  <Img
    src={staticFile(src)}
    style={{
      position: "absolute",
      width: c.w,
      left: c.x,
      top: c.y,
      ...(c.esfuma ? { maskImage: ESFUMA, WebkitMaskImage: ESFUMA } : {}),
    }}
  />
);

type Topo = { data: string; arroba: string; cargo: string };

export type CapaRevista = Topo & {
  tipo: "capa";
  linha: string; // serifada preta, em cima
  sigla: string; // palavra gigante
  destaque: string[]; // itálico laranja, ao lado da sigla
  rodape: string[]; // promessa contável
  // Variação "riscado": linha preta, destaque em itálico numa linha só
  // e, no lugar da sigla, uma palavra gigante seguida de outra riscada na cor de acento.
  grande?: string;
  riscada?: string;
  foto: string; // recorte em preto e branco
  caixa?: Caixa;
};

export type ItemRevista = {
  n: number;
  texto: string;
  objeto?: string; // png com fundo transparente
  cartao?: { nome: string; linhas: string[] }; // bloco de notas no lugar do objeto
};

export type GradeRevista = Topo & {
  tipo: "grade";
  titulo: string;
  destaque: string;
  parte: number;
  partes: number;
  itens: ItemRevista[]; // 7 itens: 3 em cima, 1 de cada lado do título, 1 de cada lado do marcador
};

export type FechoRevista = {
  tipo: "fecho";
  esquerda: [string, string];
  direita: [string, string];
  chamada: string;
  palavra: string;
  corpo: string;
  foto: string; // recorte em preto e branco
  caixa?: Caixa;
  rodape?: string; // pedido de salvar e compartilhar, em etiqueta no pé
  marca?: Marca;
};

export type SlideRevista = CapaRevista | GradeRevista | FechoRevista;

const Rotulo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontFamily: sans,
      fontWeight: 700,
      fontSize: 23,
      letterSpacing: "0.11em",
      color: TINTA,
    }}
  >
    {children}
  </div>
);

const Cabecalho: React.FC<{ s: Topo }> = ({ s }) => (
  <div
    style={{
      position: "absolute",
      top: 62,
      left: 70,
      right: 70,
      display: "flex",
      justifyContent: "space-between",
    }}
  >
    <Rotulo>{s.data}</Rotulo>
    <Rotulo>{s.arroba}</Rotulo>
    <Rotulo>{s.cargo}</Rotulo>
  </div>
);

const TituloSigla: React.FC<{ s: CapaRevista }> = ({ s }) => (
  <>
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: serif,
        fontSize: 118,
        lineHeight: 1,
        letterSpacing: "-0.035em",
        color: TINTA,
      }}
    >
      {s.linha}
    </div>
    <div
      style={{
        position: "absolute",
        top: 262,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 26,
      }}
    >
      <div
        style={{
          fontFamily: serif,
          fontSize: 330,
          lineHeight: 0.86,
          letterSpacing: "-0.04em",
          color: TINTA,
        }}
      >
        {s.sigla}
      </div>
      <div
        style={{
          fontFamily: serif,
          fontStyle: "italic",
          fontSize: 122,
          lineHeight: 0.95,
          letterSpacing: "-0.02em",
          color: ACENTO,
          paddingTop: 18,
        }}
      >
        {s.destaque.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  </>
);

const TituloRiscado: React.FC<{ s: CapaRevista }> = ({ s }) => {
  const frase = (s.grande ? s.grande + " " : "") + (s.riscada ?? "");
  const corpo = Math.min(230, Math.floor(2350 / frase.length)); // cabe em uma linha de ~980 px
  return (
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", fontFamily: serif, color: TINTA }}>
      <div style={{ fontSize: 100, lineHeight: 1, letterSpacing: "-0.035em" }}>{s.linha}</div>
      <div style={{ fontSize: 100, lineHeight: 1.08, letterSpacing: "-0.02em", fontStyle: "italic", color: ACENTO }}>
        {s.destaque.join(" ")}
      </div>
      <div style={{ fontSize: corpo, lineHeight: 1.02, letterSpacing: "-0.035em", marginTop: 6, whiteSpace: "nowrap" }}>
        {s.grande ? s.grande + " " : null}
        <span style={{ position: "relative", display: "inline-block" }}>
          {s.riscada}
          <span
            style={{
              position: "absolute",
              left: "-3%",
              right: "-3%",
              top: "54%",
              height: Math.round(corpo * 0.065),
              borderRadius: 8,
              background: ACENTO,
              transform: "rotate(-3deg)",
            }}
          />
        </span>
      </div>
    </div>
  );
};

const Capa: React.FC<{ s: CapaRevista }> = ({ s }) => (
  <AbsoluteFill style={{ background: PAPEL, overflow: "hidden" }}>
    <Cabecalho s={s} />

    {s.riscada ? <TituloRiscado s={s} /> : <TituloSigla s={s} />}

    {/* Padrão: busto da foto de estúdio, que esfuma abaixo dos ombros porque os braços somem no fundo escuro. */}
    <Foto src={s.foto} c={s.caixa ?? { w: 1080, x: 0, y: 119, esfuma: true }} />

    {/* O rodapé vai numa etiqueta da cor do papel: some no fundo claro e continua legível quando a foto passa por trás. */}
    <div
      style={{
        position: "absolute",
        bottom: 34,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 18,
          fontFamily: sans,
          fontWeight: 600,
          fontSize: 31,
          color: TINTA,
          background: PAPEL,
          padding: "10px 26px",
          borderRadius: 30,
        }}
      >
        {s.rodape.map((r, i) => (
          <div key={r} style={{ display: "flex", gap: 18 }}>
            {i > 0 ? <span style={{ opacity: 0.35 }}>|</span> : null}
            <span>{r}</span>
          </div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

const Cartao: React.FC<{ c: { nome: string; linhas: string[] } }> = ({ c }) => (
  <div
    style={{
      width: 236,
      background: "#fff",
      borderRadius: 10,
      overflow: "hidden",
      boxShadow: "0 10px 24px rgba(0,0,0,0.10)",
      border: "1.5px solid #111",
      textAlign: "left",
    }}
  >
    <div
      style={{
        background: TINTA,
        color: "#fff",
        fontFamily: mono,
        fontSize: 17,
        padding: "6px 12px",
      }}
    >
      {c.nome}
    </div>
    <div
      style={{
        padding: "10px 12px 12px",
        fontFamily: mono,
        fontSize: 17,
        lineHeight: 1.45,
        color: TINTA,
      }}
    >
      {c.linhas.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  </div>
);

const LARG = 300;
const COLUNAS = [70, 390, 710];
const LINHAS = [140, 545, 950];
// Ordem dos 7 itens na grade 3x3 (o centro e o centro de baixo ficam para o título e o marcador).
const CASAS: [number, number][] = [
  [0, 0],
  [1, 0],
  [2, 0],
  [0, 1],
  [2, 1],
  [0, 2],
  [2, 2],
];

const Item: React.FC<{ item: ItemRevista; x: number; y: number }> = ({
  item,
  x,
  y,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: LARG,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    }}
  >
    <div
      style={{
        height: 190,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {item.cartao ? (
        <Cartao c={item.cartao} />
      ) : item.objeto ? (
        <Img
          src={staticFile(item.objeto)}
          style={{
            maxWidth: 220,
            maxHeight: 186,
            objectFit: "contain",
            filter: "drop-shadow(0 12px 14px rgba(0,0,0,0.16))",
          }}
        />
      ) : null}
    </div>
    <div
      style={{
        marginTop: 16,
        width: 46,
        height: 46,
        borderRadius: 23,
        background: ACENTO,
        color: "#fff",
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 21,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {String(item.n).padStart(2, "0")}
    </div>
    <div
      style={{
        marginTop: 14,
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 30,
        lineHeight: 1.14,
        letterSpacing: "-0.01em",
        color: TINTA,
        textWrap: "balance",
      }}
    >
      {item.texto}
    </div>
  </div>
);

const Grade: React.FC<{ s: GradeRevista }> = ({ s }) => (
  <AbsoluteFill style={{ background: PAPEL, overflow: "hidden" }}>
    <Cabecalho s={s} />
    {s.itens.slice(0, 7).map((it, i) => (
      <Item
        key={it.n}
        item={it}
        x={COLUNAS[CASAS[i][0]]}
        y={LINHAS[CASAS[i][1]]}
      />
    ))}

    <div
      style={{
        position: "absolute",
        left: COLUNAS[1] - 20,
        width: LARG + 40,
        top: LINHAS[1] + 60,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: serif,
          fontSize: 100,
          lineHeight: 0.95,
          letterSpacing: "-0.035em",
          color: TINTA,
        }}
      >
        {s.titulo}
      </div>
      <div
        style={{
          fontFamily: serif,
          fontStyle: "italic",
          fontSize: 78,
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: ACENTO,
        }}
      >
        {s.destaque}
      </div>
    </div>

    <div
      style={{
        position: "absolute",
        left: COLUNAS[1],
        width: LARG,
        top: LINHAS[2] + 150,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Rotulo>
        PARTE {s.parte} DE {s.partes}
      </Rotulo>
      <div style={{ display: "flex", gap: 9 }}>
        {Array.from({ length: s.partes }, (_, i) => (
          <div
            key={i}
            style={{
              width: 11,
              height: 11,
              borderRadius: 6,
              background: i + 1 === s.parte ? ACENTO : "#C9C9C6",
            }}
          />
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

const Assinatura: React.FC<{
  par: [string, string];
  lado: "left" | "right";
}> = ({ par, lado }) => (
  <div style={{ textAlign: lado }}>
    <div
      style={{
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 20,
        letterSpacing: "0.11em",
        color: TINTA,
      }}
    >
      {par[0]}
    </div>
    <div
      style={{
        fontFamily: serif,
        fontStyle: "italic",
        fontSize: 46,
        lineHeight: 1.1,
        color: TINTA,
      }}
    >
      {par[1]}
    </div>
  </div>
);

const Fecho: React.FC<{ s: FechoRevista }> = ({ s }) => (
  <AbsoluteFill style={{ background: PAPEL, overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        top: 58,
        left: 70,
        right: 70,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Assinatura par={s.esquerda} lado="left" />
      <Assinatura par={s.direita} lado="right" />
    </div>

    <div
      style={{
        position: "absolute",
        top: 196,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 92,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        color: TINTA,
      }}
    >
      {s.chamada}
    </div>
    <div
      style={{
        position: "absolute",
        top: 282,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: serif,
        fontSize: 236,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        color: ACENTO,
      }}
    >
      “{s.palavra}”
    </div>
    <div
      style={{
        position: "absolute",
        top: 540,
        left: 150,
        right: 150,
        textAlign: "center",
        fontFamily: sans,
        fontWeight: 500,
        fontSize: 36,
        lineHeight: 1.25,
        color: TINTA,
      }}
    >
      {s.corpo}
    </div>

    <MarcaIA marca={s.marca} x={880} y={236} t={118} />
    <Foto src={s.foto} c={s.caixa ?? { w: 810, x: 135, y: 500 }} />
    {s.rodape ? (
      <div style={{ position: "absolute", bottom: 34, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 600,
            fontSize: 31,
            color: TINTA,
            background: PAPEL,
            padding: "10px 26px",
            borderRadius: 30,
          }}
        >
          {s.rodape}
        </div>
      </div>
    ) : null}
  </AbsoluteFill>
);

export const Revista: React.FC<{ slide: SlideRevista }> = ({ slide }) => {
  if (slide.tipo === "grade") return <Grade s={slide} />;
  if (slide.tipo === "fecho") return <Fecho s={slide} />;
  return <Capa s={slide} />;
};
