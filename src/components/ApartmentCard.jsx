function ApartmentCard({ title, location, price, rooms, size, image }) {
  return (
    <article className="apartmentCard">
      <img src={image} alt={title} className="apartmentPhoto" />
      <div className="apartmentInfo">
        <h3>{title}</h3>
        <p className="apartmentLocation">{location}</p>
        <div className="apartmentDetails">
          <span>{rooms} habitaciones</span>
          <span>{size} m²</span>
        </div>
        <div className="apartmentFooter">
          <span className="apartmentPrice">{price}€ / mes</span>
          <button className="btn btnPrimary btnSmall">Ver más</button>
        </div>
      </div>
    </article>
  );
}

export default ApartmentCard;