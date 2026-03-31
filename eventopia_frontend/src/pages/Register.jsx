
import { useState } from "react";

function Booking(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [event,setEvent] = useState("");
  const [tickets,setTickets] = useState("");
  const [message,setMessage] = useState("");

  const handleSubmit = (e)=>{

    e.preventDefault();

    const bookingData = {
      name:name,
      email:email,
      event:event,
      tickets:tickets
    };

    console.log("Booking Details:",bookingData);

    setMessage("Event Booked Successfully!");

    setName("");
    setEmail("");
    setEvent("");
    setTickets("");
  };

  return(

    <div style={{padding:"30px"}}>

      <h2>Event Booking</h2>

      <p>
      Fill the form below to book your event tickets.
      </p>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <br/>

        <input
        type="text"
        placeholder="Enter Your Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        required
        />

        <br/><br/>

        <label>Email</label>
        <br/>

        <input
        type="email"
        placeholder="Enter Your Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
        />

        <br/><br/>

        <label>Select Event</label>
        <br/>

        <select
        value={event}
        onChange={(e)=>setEvent(e.target.value)}
        required
        >

          <option value="">Choose Event</option>

          <option>Tech Fest 2026</option>

          <option>Music Night</option>

          <option>Startup Summit</option>

          <option>AI Workshop</option>

          <option>Cultural Fest</option>

        </select>

        <br/><br/>

        <label>Number of Tickets</label>
        <br/>

        <input
        type="number"
        placeholder="Enter Number of Tickets"
        value={tickets}
        onChange={(e)=>setTickets(e.target.value)}
        required
        />

        <br/><br/>

        <button type="submit">
        Book Event
        </button>

      </form>

      {message && (

        <p style={{color:"green",marginTop:"20px"}}>
        {message}
        </p>

      )}

    </div>

  )

}

export default Booking;