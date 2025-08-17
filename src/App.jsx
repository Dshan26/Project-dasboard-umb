import { useState } from "react";
import "./css/variables.css";
import "./css/layout.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <div className={`app ${collapsed ? "collapsed" : ""}`}>
        <aside className="sidebar" role="navigation" aria-label="Barra lateral">
          <Sidebar collapsed={collapsed} />
        </aside>

        <header className="header" role="banner">
          <Header collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
        </header>

        <main id="main" className="main" role="main">
          <Dashboard />
        </main>

        <footer className="footer" role="contentinfo">
          <Footer />
        </footer>
      </div>
    </>
  );
}

export default App;
