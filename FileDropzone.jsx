import React, { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { T, FONT_BODY } from "../styles/tokens";

export default function FileDropzone({ label, hint, onFile }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) onFile(f); }}
      onClick={() => inputRef.current && inputRef.current.click()}
      style={{
        background: dragOver ? "#F1E0D2" : T.card, border: `2px dashed ${dragOver ? T.copper : T.line}`,
        borderRadius: 12, padding: "28px 16px", textAlign: "center", cursor: "pointer",
      }}
    >
      <Upload size={22} color={T.copper} style={{ marginBottom: 6 }} />
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, color: T.ink, fontSize: 14 }}>{label}</div>
      {hint && <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: T.inkSoft, marginTop: 4 }}>{hint}</div>}
      <input
        ref={inputRef} type="file" accept=".csv" style={{ display: "none" }}
        onChange={(e) => { const f = e.target.files[0]; if (f) onFile(f); e.target.value = ""; }}
      />
    </div>
  );
}
