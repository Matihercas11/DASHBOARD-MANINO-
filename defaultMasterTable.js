// Tabla maestra de costos por defecto.
// costo: null significa "sin dato" — nunca se inventa un costo.
export const DEFAULT_MASTER_TABLE = [
  { category: "Café", product: "MANINO CLÁSICO", presentation: "250g", molienda: "Grano", precio: 4000, costo: 2700 },
  { category: "Café", product: "MANINO CLÁSICO", presentation: "500g", molienda: "Grano", precio: 7000, costo: 4500 },
  { category: "Café", product: "MANINO CLÁSICO", presentation: "1kg", molienda: "Grano", precio: 12500, costo: 8100 },
  { category: "Café", product: "MANINO HONEY", presentation: "250g", molienda: "Grano", precio: 5500, costo: 4300 },
  { category: "Café", product: "MANINO HONEY", presentation: "500g", molienda: "Grano", precio: 9500, costo: 6900 },
  { category: "Café", product: "MANINO HONEY", presentation: "1kg", molienda: "Grano", precio: 16000, costo: 13000 },
  { category: "Café", product: "RESERVA MANINO", presentation: "250g", molienda: "Grano", precio: 5500, costo: 4300 },
  { category: "Café", product: "RESERVA MANINO", presentation: "500g", molienda: "Grano", precio: 9500, costo: 6900 },
  { category: "Café", product: "RESERVA MANINO", presentation: "1kg", molienda: "Grano", precio: 16000, costo: 13000 },
  { category: "Especial 100% Manino", product: "Caturra Miel", presentation: "250g", molienda: "Grano", precio: 5500, costo: 4100 },
  { category: "Especial 100% Manino", product: "Caturra Natural", presentation: "250g", molienda: "Grano", precio: 5500, costo: 4300 },
  { category: "Especial 100% Manino", product: "Geisha Honey / Geisha Miel", presentation: "250g", molienda: "Grano", precio: 6500, costo: 4900 },
  { category: "Alimento", product: "Miel de abeja Monofloral", presentation: "1kg", molienda: "—", precio: 8300, costo: 5900 },
  { category: "Alimento", product: "Miel de abeja Multifloral", presentation: "—", molienda: "—", precio: 6500, costo: 5500 },
  { category: "Alimento", product: "Polen", presentation: "100g", molienda: "—", precio: 4500, costo: 3000 },
  { category: "Accesorio", product: "FILTROS V60 02", presentation: "—", molienda: "—", precio: 6500, costo: 5750 },
  { category: "Accesorio", product: "Set V60 completo", presentation: "Blanco", molienda: "—", precio: 18000, costo: 15000 },
  { category: "Accesorio", product: "V60 HARIO", presentation: "Blanco", molienda: "—", precio: 9000, costo: 7000 },
  { category: "Accesorio", product: "Báscula", presentation: "—", molienda: "—", precio: 8000, costo: null },
  { category: "Accesorio", product: "Prensa Francesa", presentation: "—", molienda: "—", precio: 24000, costo: null },
  { category: "Accesorio", product: "Recipiente Hermético 39oz", presentation: "39oz", molienda: "—", precio: 28500, costo: null },
  { category: "Accesorio", product: "Recipiente Hermético 16oz", presentation: "16oz", molienda: "—", precio: 18500, costo: null },
].map((r) => ({
  ...r,
  sizeToken: /^(250g|500g|1kg|100g|39oz|16oz)$/.test(r.presentation) ? r.presentation : "",
}));
