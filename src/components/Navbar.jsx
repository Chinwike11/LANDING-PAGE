const links = ["Home", "About Us", "Community", "Pricing"];

export default function Navbar() {
  return (
    <header className="nav">
      <a className="nav__logo" href="#home">FITAbs</a>
      <nav className="nav__links" aria-label="Main">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`}>{l}</a>
        ))}
      </nav>
      <div className="nav__actions">
        <button className="icon-btn" aria-label="Search">⌕</button>
        <button className="icon-btn" aria-label="Saved">♡</button>
        <a className="btn btn--outline" href="#contact">Contact Us</a>
      </div>
    </header>
  );
}
