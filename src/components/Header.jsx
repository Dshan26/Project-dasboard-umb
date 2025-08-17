export default function Header({ collapsed, onToggle }) {
  return (
    <>
      <button
        onClick={onToggle}
        aria-pressed={collapsed}
        aria-label={collapsed ? "Expandir menú lateral" : "Colapsar menú lateral"}
        style={{
          padding: "8px 12px",
          borderRadius: 12,
          border: "1px solid #334155",
          background: "#1f2937",
          color: "white",
          cursor: "pointer"
        }}
        onKeyDown={(e) => {
          // Permite usar Enter o Space
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        {collapsed ? "☰" : "⮜"}
      </button>
      <h1 style={{ margin: 0, fontSize: 18 }}>Inventario &amp; Ventas</h1>
    </>
  );
}
