import { useEffect, useId, useMemo, useState } from "react";
import { api } from "../services/api";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

// Helpers
const currency = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n ?? 0);

const monthLabel = (isoMonth) => {
  // "2025-07" -> "Jul"
  const [y, m] = isoMonth.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleString("es-CO", { month: "short" });
};

export default function SalesChart() {
  const gradId = useId().replace(/:/g, "");
  const [raw, setRaw] = useState([]);
  const [years, setYears] = useState([]);
  const [year, setYear] = useState(""); // se define al cargar
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setErr(null);

    api
      .sales()
      .then((rows) => {
        if (ignore) return;
        setRaw(rows || []);
        // extraer años disponibles
        const ys = Array.from(
          new Set((rows || []).map((r) => String(r.month || "").slice(0, 4)))
        ).filter(Boolean);
        ys.sort(); // asc
        setYears(ys);
        // por defecto: el más reciente
        if (ys.length && !year) setYear(ys[ys.length - 1]);
      })
      .catch((e) => !ignore && setErr(e?.message || "Error cargando ventas"))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, []); // una sola carga

  const data = useMemo(() => {
    return raw
      .filter((r) => (r.month || "").startsWith(String(year)))
      .map((r) => ({ ...r, label: monthLabel(r.month) }));
  }, [raw, year]);

  const maxY = useMemo(() => {
    const m = Math.max(0, ...data.map((d) => d.amount || 0));
    return Math.round(m * 1.1);
  }, [data]);

  const total = useMemo(
    () => data.reduce((acc, d) => acc + (d.amount || 0), 0),
    [data]
  );

  return (
    <section aria-labelledby="ventas" style={{ marginTop: 24 }}>
      <div
        className="card"
        style={{
          padding: 12,
          marginBottom: 12,
          display: "flex",
          alignItems: "center",
          gap: 12,
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <h2 id="ventas" style={{ margin: 0 }}>
          Ventas {year || ""}
        </h2>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <label htmlFor="year">
            Año:
          </label>
          <select
            id="year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            style={{
              padding: "8px 10px",
              borderRadius: 10,
              border: "1px solid #334155",
              background: "#0b1220",
              color: "var(--text)",
            }}
            aria-label="Seleccionar año de ventas"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <div
            aria-label="Total del año"
            title="Total del año"
            style={{ color: "var(--muted)" }}
          >
            Total: <strong style={{ color: "var(--text)" }}>{currency(total)}</strong>
          </div>
        </div>
      </div>

      {err && (
        <div className="card" role="alert" style={{ padding: 16, marginBottom: 12 }}>
          {err}
        </div>
      )}

      <div
        className="card chart-card"
        role="img"
        aria-label={`Gráfico de ventas del año ${year || ""}`}
      >
        {loading ? (
          <div style={{ padding: 16 }}>Cargando gráfico…</div>
        ) : data.length === 0 ? (
          <div style={{ padding: 16 }}>Sin datos para el año seleccionado.</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`salesFill-${gradId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#1f2a3a" strokeDasharray="4 4" />
              <XAxis dataKey="label" axisLine={{ stroke: "#243042" }} tick={{ fill: "var(--text)" }} />
              <YAxis
                domain={[0, maxY]}
                axisLine={{ stroke: "#243042" }}
                tick={{ fill: "var(--text)" }}
                tickFormatter={(v) =>
                  new Intl.NumberFormat("es-CO", { notation: "compact" }).format(v)
                }
              />
              <Tooltip
                formatter={(value) => currency(value)}
                labelFormatter={(l) => `Mes: ${l}`}
                contentStyle={{
                  background: "#0b1220",
                  border: "1px solid #243042",
                  borderRadius: 12,
                  color: "var(--text)",
                }}
              />
              <Legend wrapperStyle={{ color: "var(--text)" }} />
              <Area
                name="Ventas"
                type="monotone"
                dataKey="amount"
                stroke="#38bdf8"
                strokeWidth={2}
                fill={`url(#salesFill-${gradId})`}
                dot={{ r: 2 }}
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: 8 }}>
        Visualización de las ventas mensuales. Pase el cursor para ver valores exactos.
      </p>
    </section>
  );
}
