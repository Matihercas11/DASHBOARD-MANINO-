import React from "react";
import { T, FONT_BODY, FONT_MONO } from "../styles/tokens";

export default function Kpi({ label, value, sub, tone, insuficiente }) {
  return (
    <div style={{ background: T.card, borderRadius: 10, padding: "16px 18px", border: `1px solid ${T.line}`, minWidth: 0 }}>
      <div style={{ fontFamily: FONT_BODY, fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: T.inkSoft, fontWeight: 600 }}>
        {label}
      </div>
      {insuficiente ? (
        <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: T.gold, marginTop: 8, fontWeight: 600 }}>
          Información insuficiente
        </div>
      ) : (
        <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 500, color: tone || T.ink, marginTop: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {value}
        </div>
      )}
      {sub && <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: T.inkSoft, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}
