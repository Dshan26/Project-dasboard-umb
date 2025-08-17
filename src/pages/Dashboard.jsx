import { useEffect, useState } from "react";
import { api } from "../services/api";
import ProductTable from "../components/ProductTable";
import SalesChart from "../components/SalesChart";

// Formateador de moneda (COP)
const currency = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n ?? 0);

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .metrics()
      .then(setMetrics)
      .catch((e) => setError(e?.message || "Error cargando métricas"));
  }, []);

  return (
    <>
      {/* ===== Resumen ===== */}
      <section aria-labelledby="resumen" style={{ marginBottom: 24 }}>
        <h2 id="resumen" style={{ marginTop: 0 }}>Resumen</h2>

        {error && (
          <div className="card" role="alert" style={{ padding: 16, marginBottom: 12 }}>
            {error}
          </div>
        )}

        {!metrics ? (
          <p>Cargando métricas…</p>
        ) : (
          <div className="metrics-grid">
            <MetricCard title="Ventas totales" aria="Ventas totales">
              <strong>{currency(metrics.totalSales)}</strong>
            </MetricCard>

            <MetricCard title="Pedidos hoy" aria="Pedidos hoy">
              <strong>{metrics.ordersToday}</strong>
            </MetricCard>

            <MetricCard title="Stock crítico" aria="Stock crítico">
              <strong>{metrics.lowStock}</strong>
            </MetricCard>

            <MetricCard title="Clientes" aria="Clientes">
              <strong>{metrics.customers}</strong>
            </MetricCard>
          </div>
        )}
      </section>

      {/* ===== Productos ===== */}
      <ProductTable />

      {/* ===== Ventas ===== */}
      <SalesChart />
    </>
  );
}

/* ---------- Subcomponente de tarjeta ---------- */
function MetricCard({ title, aria, children }) {
  return (
    <article
      className="card"
      aria-label={aria}
      style={{
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        minHeight: 96,
      }}
    >
      <h3 style={{ margin: 0, fontSize: 16 }}>{title}</h3>
      <div style={{ fontSize: 18 }}>{children}</div>
    </article>
  );
}
