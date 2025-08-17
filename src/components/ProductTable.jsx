import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../services/api";

const currency = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n ?? 0);

// Hook simple para debounce
function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

export default function ProductTable() {
  const [search, setSearch] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState(null);
  const liveRef = useRef(null);

  const debounced = useDebouncedValue(search, 350);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    // json-server soporta stock_lte=10
    const opts = {
      q: debounced || undefined,
      ...(lowOnly ? { stock_lte: 10 } : {}),
    };

    api
      .products(opts)
      .then((data) => {
        if (ignore) return;
        setRows(data);
        if (liveRef.current) {
          liveRef.current.textContent = `${data.length} resultados`;
        }
      })
      .catch((e) => !ignore && setError(e.message || "Error cargando productos"))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [debounced, lowOnly]);

  const status = useMemo(() => {
    if (loading) return "Cargando…";
    if (error) return `Error: ${error}`;
    return `${rows.length} resultados`;
  }, [loading, error, rows]);

  return (
    <section aria-labelledby="productos" style={{ marginTop: 24 }}>
      <h2 id="productos" style={{ margin: 0, marginBottom: 12 }}>
        Productos
      </h2>

      {/* Toolbar (usa clases CSS para ser responsiva) */}
      <div className="card" style={{ padding: 12, marginBottom: 12 }}>
        <div className="toolbar">
          <div className="toolbar-search">
            <label htmlFor="search" style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
              Buscar:
            </label>
            <input
              id="search"
              type="search"
              placeholder="Nombre, SKU, categoría…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={lowOnly}
              onChange={(e) => setLowOnly(e.target.checked)}
              aria-describedby="low-help"
            />
            <span>Stock bajo (≤ 10)</span>
          </label>
          {/* ayuda accesible para aria-describedby */}
          <span id="low-help" className="visually-hidden">
            Al activar, se muestran únicamente productos con stock menor o igual a diez unidades.
          </span>
        </div>

        {/* Región viva para anunciar resultados */}
        <div
          ref={liveRef}
          role="status"
          aria-live="polite"
          style={{ marginTop: 8, color: "var(--muted)", fontSize: ".9rem" }}
        >
          {status}
        </div>
      </div>

      {/* Tabla responsiva */}
      <div className="card" style={{ overflowX: "auto" }}>
        <table role="table" style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr>
              <Th>Producto</Th>
              <Th>SKU</Th>
              <Th>Categoría</Th>
              <Th style={{ textAlign: "right" }}>Precio</Th>
              <Th style={{ textAlign: "right" }}>Stock</Th>
              <Th>Estado</Th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} style={{ padding: 16 }}>
                  Cargando…
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: 16 }}>
                  Sin resultados
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((p) => (
                <tr key={p.id} tabIndex={0}>
                  <Td>{p.name}</Td>
                  <Td>{p.sku}</Td>
                  <Td>{p.category}</Td>
                  <Td style={{ textAlign: "right" }}>{currency(p.price)}</Td>
                  <Td style={{ textAlign: "right", fontWeight: 600 }}>{p.stock}</Td>
                  <Td>
                    <Badge tone={p.stock <= 10 ? "danger" : "ok"}>
                      {p.stock <= 10 ? "Bajo" : "OK"}
                    </Badge>
                  </Td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Th({ children, ...rest }) {
  return (
    <th
      {...rest}
      style={{
        textAlign: "left",
        padding: "12px 14px",
        position: "sticky",
        top: 0,
        background: "var(--panel-2)",
        borderBottom: "1px solid #243042",
        fontWeight: 700,
      }}
      scope="col"
    >
      {children}
    </th>
  );
}

function Td({ children, ...rest }) {
  return (
    <td
      {...rest}
      style={{
        padding: "12px 14px",
        borderBottom: "1px solid #1f2a3a",
        verticalAlign: "middle",
      }}
    >
      {children}
    </td>
  );
}

function Badge({ tone = "ok", children }) {
  const bg = tone === "danger" ? "#3b0f12" : "#0f2f1a";
  const bd = tone === "danger" ? "#7f1d1d" : "#14532d";
  const tx = tone === "danger" ? "#fecaca" : "#bbf7d0";
  return (
    <span
      style={{
        background: bg,
        color: tx,
        border: `1px solid ${bd}`,
        padding: "4px 8px",
        borderRadius: 999,
        fontSize: ".8rem",
      }}
    >
      {children}
    </span>
  );
}
