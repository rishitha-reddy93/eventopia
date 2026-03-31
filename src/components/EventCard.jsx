function EventCard({event}) {

  return (

    <div style={{
      border:"1px solid gray",
      padding:"15px",
      margin:"10px"
    }}>

      <h3>{event.title}</h3>

      <p>{event.description}</p>

      <p><b>Date:</b> {event.date}</p>

      <p><b>Location:</b> {event.location}</p>

    </div>

  );

}

export default EventCard;