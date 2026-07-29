function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerBrand">
          <p className="logo">Piso<span>U</span></p>
          <p className="footerTagline">
            Pisos compartidos para estudiantes en Salamanca.
          </p>
        </div>

        <div className="footerLinks">
          <h4>Enlaces</h4>
          <a href="#inicio">Inicio</a>
          <a href="#agentes">Agentes</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#pisos">Pisos</a>
        </div>

        <div className="footerContact">
          <h4>Contacto</h4>
          <p>contacto@pisou.com</p>
          <p>+34 923 000 000</p>
          <p>Salamanca, España</p>
        </div>
      </div>

      <p className="footerCopy">
        © {year} PisoU. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;