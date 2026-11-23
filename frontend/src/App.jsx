import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ToolsGrid from "./components/ToolsGrid.jsx";
import Footer from "./components/Footer.jsx";
import { FALLBACK_TOOLS } from "./data/tools.js";

export default function App() {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/tools")
      .then((res) => {
        if (!res.ok) throw new Error(`API responded ${res.status}`);
        return res.json();
      })
      .then(setTools)
      .catch(() => setTools(FALLBACK_TOOLS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ToolsGrid tools={tools} loading={loading} />
      </main>
      <Footer />
    </div>
  );
}
