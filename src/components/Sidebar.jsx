import { useEffect, useState } from "react";
import { LuLayoutDashboard, LuPackage, LuReceipt, LuUsers } from "react-icons/lu";

const ITEMS = [
  { href: "#/dashboard", label: "Dashboard", icon: LuLayoutDashboard },
  { href: "#/products",  label: "Productos", icon: LuPackage },
  { href: "#/orders",    label: "Pedidos",   icon: LuReceipt },
  { href: "#/customers", label: "Clientes",  icon: LuUsers },
];

const getHash = () => window.location.hash || "#/dashboard";

export default function Sidebar() {
  const [active, setActive] = useState(getHash());

  useEffect(() => {
    const onHashChange = () => setActive(getHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <nav aria-label="Navegación principal" className="sidebar__nav">
      {/* Marca (opcional) */}
      <div className="sidebar__brand" aria-hidden="true">
        <div className="sidebar__logo" />
        <span className="sidebar__brandText sidebar__label">Inventario</span>
      </div>

      <p className="sidebar__sectionTitle sidebar__label">General</p>

      <ul className="sidebar__menu">
        {ITEMS.map((it) => {
          const Icon = it.icon;
          const isActive = active === it.href;
          return (
            <li key={it.href}>
              <a
                href={it.href}
                className={`sidebar__link ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                title={it.label} // útil cuando está colapsado
              >
                <span className="sidebar__icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="sidebar__label">{it.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
