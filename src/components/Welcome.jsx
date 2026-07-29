function Welcome() {
  return (
    <section id="inicio" className="welcome">
      <div className="welcomeContainer">
        <p className="kicker">Pisos compartidos en Salamanca</p>
        <h1>Encuentra tu hogar ideal como estudiante</h1>
        <p className="welcomeText">
          Te ayudamos a encontrar el piso compartido perfecto, cerca de tu
          facultad y con la mejor compañía. Sin líos, sin sorpresas.
        </p>
        <div className="welcomeActions">
          <a href="#pisos" className="btn btnPrimary">Ver pisos disponibles</a>
          <a href="#nosotros" className="btn btnSecondary">Conócenos</a>
        </div>
      </div>
    </section>
  );
}

export default Welcome;