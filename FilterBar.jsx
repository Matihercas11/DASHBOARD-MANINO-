import React from "react";
import { Search, X } from "lucide-react";
import { T, FONT_BODY } from "../styles/tokens";

export default function FilterBar({ filters, setFilters, showProducto = true, showCliente = true, showCategoria = false, categorias = [] }) {
  const clear = () => setFilters((f) => ({ ...f, range: "all", from: "", to: "", cliente: "", producto: "", categoria: "" }));
  const active = filters.range !== "all" || filters.cliente || filters.producto || filters.categoria;

  return (
    <div style={{
      background: T.card, borderRadius: 10, border: `1px solid ${T.line}`, padding: "12px 14px",
      display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", marginBottom: 22,
    }}>
      <select value={filters.range} onChange={(e) => setFilters((f) => ({ ...f, range: e.target.value }))}
        style={{ padding: "8px 10px", borderRadius: 7, border: `1px solid ${T.line}`, background: "#fff", color: T.ink, fontSize: 13 }}>
        <option value="all">Todo el tiempo</option>
        <option value="mes">Este mes</option>
        <option value="30d">Últimos 30 días</option>
        <option value="custom">Rango personalizado</option>
      </select>
      {filters.range === "custom" && (
        <>
          <input type="date" value={filters.from} onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))}
            style={{ padding: "7px 9px", borderRadius: 7, border: `1px solid ${T.line}`, fontSize: 13 }} />
          <input type="date" value={filters.to} onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))}
            style={{ padding: "7px 9px", borderRadius: 7, border: `1px solid ${T.line}`, fontSize: 13 }} />
        </>
      )}
      {showCliente && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", borderRadius: 7, border: `1px solid ${T.line}`, padding: "0 9px" }}>
          <Search size={14} color={T.inkSoft} />
          <input placeholder="Buscar cliente" value={filters.cliente}
            onChange={(e) => setFilters((f) => ({ ...f, cliente: e.target.value }))}
            style={{ border: "none", outline: "none", padding: "8px 4px", fontSize: 13, width: 140 }} />
        </div>
      )}
      {showProducto && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", borderRadius: 7, border: `1px solid ${T.line}`, padding: "0 9px" }}>
          <Search size={14} color={T.inkSoft} />
          <input placeholder="Buscar producto" value={filters.producto}
            onChange={(e) => setFilters((f) => ({ ...f, producto: e.target.value }))}
            style={{ border: "none", outline: "none", padding: "8px 4px", fontSize: 13, width: 140 }} />
        </div>
      )}
      {showCategoria && (
        <select value={filters.categoria} onChange={(e) => setFilters((f) => ({ ...f, categoria: e.target.value }))}
          style={{ padding: "8px 10px", borderRadius: 7, border: `1px solid ${T.line}`, background: "#fff", color: T.ink, fontSize: 13 }}>
          <option value="">Todas las categorías</option>
          {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      )}
      {active && (
        <button onClick={clear} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: T.copper, background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
          <X size={13} /> Limpiar filtros
        </button>
      )}
    </div>
  );
}
