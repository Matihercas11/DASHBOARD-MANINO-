import React, { useState } from "react";
import { T, FONT_BODY } from "../styles/tokens";
import { SCHEMAS } from "../utils/csvImport";
import { GhostButton } from "./UI";

// Muestra el mapeo adivinado (editable) + vista previa de las primeras filas,
// y solo procesa los datos cuando el usuario confirma.
export default function ColumnMapper({ kind, fields, rows, initialMap, onConfirm, onCancel }) {
  const [map, setMap] = useState(initialMap);
  const schema = SCHEMAS[kind];
  const missingRequired = schema.filter((f) => f.required && !map[f.key]);

  return (
    <div style={{ background: T.card, border: `1px solid ${T.line}`, borderRadius: 10, padding: 16, marginTop: 12 }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 14, color: T.ink, marginBottom: 10 }}>
        Confirmá qué columna corresponde a cada dato
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10, marginBottom: 14 }}>
        {schema.map((f) => (
          <label key={f.key} style={{ fontFamily: FONT_BODY, fontSize: 12, color: T.inkSoft, display: "block" }}>
            {f.label}{f.required && " *"}
            <select
              value={map[f.key] || ""}
              onChange={(e) => setMap((m) => ({ ...m, [f.key]: e.target.value || null }))}
              style={{ display: "block", width: "100%", marginTop: 4, padding: "7px 8px", borderRadius: 7, border: `1px solid ${T.line}`, fontSize: 13, background: "#fff", color: T.ink }}
            >
              <option value="">— sin asignar —</option>
              {fields.map((fld) => <option key={fld} value={fld}>{fld}</option>)}
            </select>
          </label>
        ))}
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 11, fontWeight: 700, color: T.inkSoft, textTransform: "uppercase", marginBottom: 6 }}>
        Vista previa ({rows.length} filas leídas, mostrando 5)
      </div>
      <div style={{ overflowX: "auto", marginBottom: 14 }}>
        <table style={{ fontFamily: FONT_BODY, fontSize: 12 }}>
          <thead>
            <tr>{fields.map((f) => <th key={f} style={{ textAlign: "left", padding: "4px 8px", borderBottom: `1px solid ${T.line}`, color: T.inkSoft }}>{f}</th>)}</tr>
          </thead>
          <tbody>
            {rows.slice(0, 5).map((r, i) => (
              <tr key={i}>{fields.map((f) => <td key={f} style={{ padding: "4px 8px", color: T.ink }}>{String(r[f] ?? "")}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>

      {missingRequired.length > 0 && (
        <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: T.red, marginBottom: 10 }}>
          Falta asignar: {missingRequired.map((f) => f.label).join(", ")}
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <GhostButton onClick={() => onConfirm(map)} disabled={missingRequired.length > 0}>
          Usar estos datos
        </GhostButton>
        <button onClick={onCancel} style={{ fontFamily: FONT_BODY, fontSize: 13, color: T.inkSoft, background: "none", border: "none", cursor: "pointer" }}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
