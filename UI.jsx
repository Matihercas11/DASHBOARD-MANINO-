import React from "react";
import { T, FONT_BODY, FONT_DISPLAY } from "../styles/tokens";

const BADGE_COLORS = {
  "Próximo a recompra": T.gold, "Recompra esperada": T.olive, "Atrasado": T.copper,
  "En riesgo": T.copperDeep, "Inactivo": T.copper, "Perdido": T.red, "Compra única": T.inkSoft,
  "Alta": T.green, "Media": T.gold, "Baja": T.red, "Sin datos": T.inkSoft,
  "Stock suficiente": T.green, "Revisar": T.gold, "Comprar": T.copper, "Riesgo de agotamiento": T.red,
  "Costo pendiente": T.gold,
  "Campeones": T.green, "Leales": T.olive, "Nuevos": T.gold, "Potenciales": T.copperDeep,
  "En riesgo RFM": T.copper, "Perdidos": T.red,
};

export function Badge({ text }) {
  const c = BADGE_COLORS[text] || T.inkSoft;
  return (
    <span style={{
      fontFamily: FONT_BODY, fontSize: 11, fontWeight: 700, color: "#fff",
      background: c, padding: "3px 9px", borderRadius: 999, whiteSpace: "nowrap", display: "inline-block",
    }}>
      {text}
    </span>
  );
}

export function Pill({ children, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      fontFamily: FONT_BODY, fontSize: 13, fontWeight: 600, padding: "7px 14px",
      borderRadius: 999, border: `1px solid ${active ? T.copper : T.line}`,
      background: active ? T.copper : "transparent", color: active ? T.cream : T.inkSoft,
      cursor: "pointer", whiteSpace: "nowrap",
    }}>
      {children}
    </button>
  );
}

export function SectionTitle({ eyebrow, title, right }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: T.copper, fontWeight: 700 }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 26, color: T.cream, fontWeight: 500 }}>
          {title}
        </div>
      </div>
      {right}
    </div>
  );
}

export function GhostButton({ children, onClick, ...rest }) {
  return (
    <button onClick={onClick} {...rest} style={{
      display: "inline-flex", alignItems: "center", gap: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 13,
      padding: "8px 13px", borderRadius: 8, border: `1px solid ${T.gold}`, background: "transparent", color: T.gold,
      cursor: "pointer",
    }}>
      {children}
    </button>
  );
}

export function Card({ children, style }) {
  return (
    <div style={{ background: T.card, borderRadius: 10, border: `1px solid ${T.line}`, padding: 16, ...style }}>
      {children}
    </div>
  );
}

export function InfoNote({ children }) {
  return (
    <p style={{ fontFamily: FONT_BODY, fontSize: 12, color: "#C8B69A", marginTop: 12, maxWidth: 680, lineHeight: 1.5 }}>
      {children}
    </p>
  );
}
