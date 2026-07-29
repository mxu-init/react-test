function Header() {
  return (
    <header className="header">
      <div className="headerContainer">
        <a href="#inicio" className="logo">
          Coliving<span>Campus</span>
        </a>
        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#agentes">Agentes</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#pisos">Pisos</a>
        </nav>
        <a href="#pisos" className="btn btnPrimary">
          Ver pisos
        </a>
      </div>
    </header>
  );
}

export default Header;