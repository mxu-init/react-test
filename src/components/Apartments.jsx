import apartments from '../data/apartments';
import ApartmentCard from './ApartmentCard';

function Apartments() {
  return (
    <section id="pisos" className="apartments">
      <div className="sectionContainer">
        <p className="kicker">Nuestra oferta</p>
        <h2>Pisos disponibles</h2>
        <p className="sectionSubtitle">
          Una selección de nuestros pisos compartidos más populares entre estudiantes.
        </p>
        <div className="apartmentsGrid">
          {apartments.map((apt) => (
            <ApartmentCard key={apt.id} {...apt} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Apartments;