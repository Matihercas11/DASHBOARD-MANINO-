import { useState, useMemo, useCallback, useEffect } from "react";
import { DEFAULT_MASTER_TABLE } from "../data/defaultMasterTable";
import { parseCsvText, guessColumnMap, buildClientes, buildVentas, buildInventario, checkVentasContraClientes } from "../utils/csvImport";
import { buildCostIndex, enrichSale, canonicalizeProduct } from "../utils/productCatalog";
import { buildCustomerAggregates, classifyActivity, computeRFM } from "../utils/customerAnalytics";
import { estimateRepurchase, customersToContact } from "../utils/repurchase";
import { weeklySeriesForProduct, forecastDemand7d, computeSafetyStock, recommendOrder } from "../utils/inventory";
import { normalizeText } from "../utils/parsing";

const DEFAULT_FILTERS = { range: "all", from: "", to: "", cliente: "", producto: "", categoria: "" };
const DEFAULT_THRESHOLDS = { enRiesgo: 30, inactivo: 60, perdido: 90 };

export function useDashboardData() {
  const today = useMemo(() => new Date(), []);

  const [clientesInfo, setClientesInfo] = useState([]);
  const [ventasRaw, setVentasRaw] = useState([]);
  const [inventarioBase, setInventarioBase] = useState([]);
  const [inventarioOverrides, setInventarioOverrides] = useState({}); // productoCanonico -> stock editado

  const [importIssues, setImportIssues] = useState({ clientes: [], ventas: [], inventario: [], cruzadas: [] });
  const [masterTable, setMasterTable] = useState(() => DEFAULT_MASTER_TABLE.map((r) => ({ ...r })));
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);

  const hasClientes = clientesInfo.length > 0;
  const hasVentas = ventasRaw.length > 0;
  const hasInventario = inventarioBase.length > 0;

  /* ---------------- Importación ---------------- */
  const importClientesCsv = useCallback((text, mapping) => {
    const { fields, rows } = parseCsvText(text);
    const finalMap = mapping || guessColumnMap(fields, "clientes");
    const { clientes, issues } = buildClientes(rows, finalMap, today);
    setClientesInfo(clientes);
    setImportIssues((prev) => ({ ...prev, clientes: issues }));
    return { fields, rows, map: finalMap };
  }, [today]);

  const importVentasCsv = useCallback((text, mapping) => {
    const { fields, rows } = parseCsvText(text);
    const finalMap = mapping || guessColumnMap(fields, "ventas");
    const { ventas, issues } = buildVentas(rows, finalMap, today);
    setVentasRaw(ventas);
    setImportIssues((prev) => ({ ...prev, ventas: issues }));
    return { fields, rows, map: finalMap };
  }, [today]);

  const importInventarioCsv = useCallback((text, mapping) => {
    const { fields, rows } = parseCsvText(text);
    const finalMap = mapping || guessColumnMap(fields, "inventario");
    const { inventario, issues } = buildInventario(rows, finalMap);
    setInventarioBase(inventario);
    setInventarioOverrides({});
    setImportIssues((prev) => ({ ...prev, inventario: issues }));
    return { fields, rows, map: finalMap };
  }, []);

  const resetAll = useCallback(() => {
    setClientesInfo([]); setVentasRaw([]); setInventarioBase([]); setInventarioOverrides({});
    setImportIssues({ clientes: [], ventas: [], inventario: [], cruzadas: [] });
    setFilters(DEFAULT_FILTERS);
  }, []);

  const updateMasterRow = useCallback((idx, field, value) => {
    setMasterTable((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  }, []);

  const setStockOverride = useCallback((productoCanonico, stock) => {
    setInventarioOverrides((prev) => ({ ...prev, [productoCanonico]: stock }));
  }, []);

  /* ---------------- Pipeline derivado ---------------- */
  const costIndex = useMemo(() => buildCostIndex(masterTable), [masterTable]);

  const ventasEnriquecidas = useMemo(
    () => ventasRaw.map((v) => enrichSale(v, costIndex)),
    [ventasRaw, costIndex]
  );

  useEffect(() => {
    setImportIssues((prev) => ({ ...prev, cruzadas: checkVentasContraClientes(ventasRaw, clientesInfo) }));
  }, [ventasRaw, clientesInfo]);

  const filteredVentas = useMemo(() => {
    let list = ventasEnriquecidas;
    if (filters.range === "mes") {
      list = list.filter((v) => v.fecha.getFullYear() === today.getFullYear() && v.fecha.getMonth() === today.getMonth());
    } else if (filters.range === "30d") {
      const cut = new Date(today.getTime() - 30 * 86400000);
      list = list.filter((v) => v.fecha >= cut);
    } else if (filters.range === "custom" && filters.from && filters.to) {
      const from = new Date(filters.from), to = new Date(filters.to + "T23:59:59");
      list = list.filter((v) => v.fecha >= from && v.fecha <= to);
    }
    if (filters.cliente.trim()) {
      const q = filters.cliente.trim().toLowerCase();
      list = list.filter((v) => v.cliente.toLowerCase().includes(q));
    }
    if (filters.producto.trim()) {
      const q = filters.producto.trim().toLowerCase();
      list = list.filter((v) => v.productoCanonico.toLowerCase().includes(q));
    }
    if (filters.categoria) list = list.filter((v) => v.categoria === filters.categoria);
    return list;
  }, [ventasEnriquecidas, filters, today]);

  /* ---------------- Clientes / recompra ---------------- */
  const customerAggregates = useMemo(
    () => buildCustomerAggregates(ventasEnriquecidas, clientesInfo),
    [ventasEnriquecidas, clientesInfo]
  );

  const customersWithRepurchase = useMemo(
    () => customerAggregates.map((c) => ({ ...c, repurchase: estimateRepurchase(c) })),
    [customerAggregates]
  );

  const customersWithActivity = useMemo(
    () => customersWithRepurchase.map((c) => ({ ...c, activity: classifyActivity(c, c.repurchase, today, thresholds) })),
    [customersWithRepurchase, today, thresholds]
  );

  const rfm = useMemo(() => computeRFM(customerAggregates, today), [customerAggregates, today]);

  const contactList = useMemo(
    () => customersToContact(customersWithRepurchase, today, 7),
    [customersWithRepurchase, today]
  );

  /* ---------------- Productos / inventario ---------------- */
  const productosCanonicos = useMemo(() => {
    const set = new Set();
    ventasEnriquecidas.forEach((v) => set.add(v.productoCanonico));
    inventarioBase.forEach((i) => set.add(canonicalizeProduct(i.producto).name));
    return Array.from(set).sort();
  }, [ventasEnriquecidas, inventarioBase]);

  const inventarioPorProducto = useMemo(() => {
    const map = {};
    inventarioBase.forEach((i) => {
      const name = canonicalizeProduct(i.producto).name;
      map[name] = (map[name] || 0) + i.stock;
    });
    return map;
  }, [inventarioBase]);

  const contactCountByProduct = useMemo(() => {
    const map = {};
    contactList.forEach((c) => {
      const p = c.repurchase.productoProbable;
      if (p) map[p] = (map[p] || 0) + 1;
    });
    return map;
  }, [contactList]);

  const inventoryAnalysis = useMemo(() => {
    return productosCanonicos.map((nombre) => {
      const weekly = weeklySeriesForProduct(ventasEnriquecidas, nombre);
      const forecast = forecastDemand7d(weekly);
      const safety = computeSafetyStock(weekly, forecast.demanda);
      const stockBase = inventarioPorProducto[nombre] ?? null;
      const stockActual = inventarioOverrides[nombre] != null ? inventarioOverrides[nombre] : stockBase;
      const senal = contactCountByProduct[nombre] || 0;
      const order = stockActual != null
        ? recommendOrder(stockActual, forecast.demanda, safety.stockSeguridad, senal)
        : null;
      return { producto: nombre, stockActual, weekly, forecast, safety, order, senalRecompra: senal };
    });
  }, [productosCanonicos, ventasEnriquecidas, inventarioPorProducto, inventarioOverrides, contactCountByProduct]);

  /* ---------------- Calidad de datos ---------------- */
  const productQualityIssues = useMemo(() => {
    const desconocidos = new Map();
    const pendientesCosto = new Map();
    ventasEnriquecidas.forEach((v) => {
      const canonical = canonicalizeProduct(v.producto);
      if (!canonical.matched) desconocidos.set(v.productoCanonico, (desconocidos.get(v.productoCanonico) || 0) + 1);
      if (v.pendienteCosto) pendientesCosto.set(v.productoCanonico, (pendientesCosto.get(v.productoCanonico) || 0) + 1);
    });
    const out = [];
    desconocidos.forEach((n, p) => out.push({ tipo: "Producto no reconocido en la tabla de costos", detalle: `${p} (${n} venta${n > 1 ? "s" : ""})` }));
    pendientesCosto.forEach((n, p) => out.push({ tipo: "Costo pendiente", detalle: `${p} (${n} venta${n > 1 ? "s" : ""}) — ventas y unidades sí se contabilizan` }));
    return out;
  }, [ventasEnriquecidas]);

  const allDataIssues = useMemo(() => ([
    ...importIssues.clientes,
    ...importIssues.ventas,
    ...importIssues.inventario,
    ...importIssues.cruzadas,
    ...productQualityIssues,
  ]), [importIssues, productQualityIssues]);

  return {
    today, hasClientes, hasVentas, hasInventario,
    clientesInfo, ventasRaw, ventasEnriquecidas, filteredVentas, inventarioBase,
    importClientesCsv, importVentasCsv, importInventarioCsv, resetAll,
    masterTable, updateMasterRow, costIndex,
    filters, setFilters, thresholds, setThresholds,
    customerAggregates, customersWithRepurchase, customersWithActivity, rfm, contactList,
    productosCanonicos, inventoryAnalysis, setStockOverride, inventarioOverrides,
    allDataIssues, importIssues,
    normalizeText,
  };
}
