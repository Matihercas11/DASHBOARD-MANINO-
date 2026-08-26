import React from "react";
import { T, FONT_BODY } from "../styles/tokens";

export default function DataTable({ columns, rows, empty }) {
  if (!rows.length) {
    return <div style={{ fontFamily: FONT_BODY, color: T.inkSoft, fontSize: 13, padding: "18px 4px" }}>{empty || "Sin datos para este filtro."}</div>;
  }
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ fontFamily: FONT_BODY, fontSize: 13 }}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} style={{
                textAlign: c.align || "left", padding: "8px 10px", borderBottom: `2px solid ${T.ink}`,
                fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase", color: T.inkSoft, fontWeight: 700,
                whiteSpace: "nowrap",
              }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderBottom: `1px solid ${T.line}` }}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: "9px 10px", textAlign: c.align || "left", color: T.ink }}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
