// Style note: Cartographie Sensible — editorial travel magazine layout, warm paper, azurite accents, asymmetric chapters.
import { useState } from "react";
import { Route, Switch } from "wouter";
import Home from "./pages/Home";
import MarrakechAgadirEssaouira from "./pages/MarrakechAgadirEssaouira";
import NotFound from "./pages/NotFound";
import Lisbon from "./pages/Lisbon";
import { AgadirDay, CasablancaDay, GrandSud, QuadMarrakech, Raid4x4, ToubkalHike } from "./pages/TourPages";

function Shell() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Karim Morocco Tourism home">
          <span className="brand-mark" aria-hidden="true"><i /><b /></span>
          <span>KARIM <em>✦</em> MOROCCO<br /><small>TOURISM</small></span>
        </a>
        <button className="menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu">
          <span>MENU</span>
          <i aria-hidden="true" />
        </button>
      </header>

      {menuOpen && (
        <div className="menu-panel" role="dialog" aria-modal="true" aria-label="Main navigation">
          <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation">CLOSE ×</button>
          <div className="menu-inner">
            <p className="eyebrow">The slow route / 01</p>
            <nav>
              {["Group Tours", "VIP Private Tours", "City Guides", "Travel Notes", "Hotels", "Morocco Stories"].map((item) => (
                <a href="#journal" key={item} onClick={() => setMenuOpen(false)}>{item}<sup>↗</sup></a>
              ))}
            </nav>
            <div className="menu-footer">
              <a href="#about" onClick={() => setMenuOpen(false)}>About the journal</a>
              <a href="#newsletter" onClick={() => setMenuOpen(false)}>Subscribe</a>
              <span>Instagram · Pinterest · Lisboa</span>
            </div>
          </div>
        </div>
      )}

      <main><Home /></main>
    </div>
  );
}

export default function App() {
  return (
    <Switch>
      <Route path={"/"} component={Shell} />
      <Route path={"/marrakech-agadir-essaouira"} component={MarrakechAgadirEssaouira} />
      <Route path="/lisbon" component={Lisbon} />
      <Route path="/grand-sud-maroc" component={GrandSud} />
      <Route path="/raid-4x4-maroc" component={Raid4x4} />
      <Route path="/excursion-casablanca" component={CasablancaDay} />
      <Route path="/quad-marrakech" component={QuadMarrakech} />
      <Route path="/randonnee-toubkal" component={ToubkalHike} />
      <Route path="/excursion-agadir" component={AgadirDay} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}
