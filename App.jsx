import React, { useState } from "react";
import { Coffee } from "lucide-react";
import { T, FONT_BODY, FONT_DISPLAY } from "./styles/tokens";
import { Pill } from "./components/UI";
import { useDashboardData } from "./hooks/useDashboardData";

import Inicio from "./pages/Inicio";
import Ventas from "./pages/Ventas";
import Clientes from "./pages/Clientes";
import Recompras from "./pages/Recompras";
import ContactarSemana from "./pages/ContactarSemana";
import Inventario from "./pages/Inventario";
import PedidoSemanal from "./pages/PedidoSemanal";
import Productos from "./pages/Productos";
import Costos from "./pages/Costos";
import CalidadDatos from "./pages/CalidadDatos";
import Datos from "./pages/Datos";

const TABS = [
  { id: "inicio", label: "Inicio", Comp: Inicio },
  { id: "ventas", label: "Ventas", Comp: Ventas },
  { id: "clientes", label: "Clientes", Comp: Clientes },
  { id: "recompras", label: "Recompras", Comp: Recompras },
  { id: "contactar", label: "Contactar esta semana", Comp: ContactarSemana },
  { id: "inventario", label: "Inventario", Comp: Inventario },
  { id: "pedido", label: "Pedido semanal", Comp: PedidoSemanal },
  { id: "productos", label: "Productos", Comp: Productos },
  { id: "costos", label: "Costos", Comp: Costos },
  { id: "calidad", label: "Calidad de datos", Comp: CalidadDatos },
  { id: "datos", label: "Datos", Comp: Datos },
];

export default function App() {
  const data = useDashboardData();
  const [tab, setTab] = useState(data.hasVentas ? "inicio" : "datos");

  const ActiveComp = TABS.find((t) => t.id === tab)?.Comp || Inicio;
  const issuesCount = data.allDataIssues.length;
  const contactCount = data.contactList.length;

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: FONT_BODY }}>
      <div style={{ background: `linear-gradient(150deg, ${T.bg}, ${T.bgSoft})`, padding: "26px 20px 20px", borderBottom: "1px solid #3A2A1C" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", border: `1.5px solid ${T.gold}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Coffee size={20} color={T.gold} />
          </div>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: T.gold, fontWeight: 600 }}>
              Manino Coffee · Dealer & Curator
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontStyle: "italic", fontSize: 28, color: T.cream, lineHeight: 1.1 }}>
              Manino Analytics
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "18px 20px 60px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {TABS.map((t) => (
            <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
              {t.id === "calidad" && issuesCount > 0 && ` (${issuesCount})`}
              {t.id === "contactar" && contactCount > 0 && ` (${contactCount})`}
            </Pill>
          ))}
        </div>

        <ActiveComp data={data} />

        <div style={{ textAlign: "center", marginTop: 50, fontFamily: FONT_BODY, fontSize: 11, color: "#7A6349" }}>
          Manino Coffee Dealer & Curator · La Guácima, Costa Rica · Todo el procesamiento ocurre en tu navegador
        </div>
      </div>
    </div>
  );
}
