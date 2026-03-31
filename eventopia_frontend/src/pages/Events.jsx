import { useState } from "react";
import EventCard from "../components/EventCard";

function Events() {

  const [events] = useState([

    {
      id:1,
      title:"Tech Fest 2026",
      description:"Annual college technology festival including coding competitions, hackathons and robotics exhibitions.",
      date:"2026-04-20",
      location:"Hyderabad"
    },

    {
      id:2,
      title:"Music Night",
      description:"Live music concert featuring famous bands, DJs and student performers.",
      date:"2026-05-10",
      location:"Bangalore"
    },

    {
      id:3,
      title:"Startup Summit",
      description:"Entrepreneurs and investors discuss startup ideas, innovation and funding opportunities.",
      date:"2026-06-02",
      location:"Mumbai"
    },

    {
      id:4,
      title:"AI & Machine Learning Workshop",
      description:"Hands-on workshop introducing Artificial Intelligence concepts, neural networks and real world applications.",
      date:"2026-06-18",
      location:"Hyderabad"
    },

    {
      id:5,
      title:"Cultural Fest",
      description:"Celebration of music, dance, art and drama performances by students from different colleges.",
      date:"2026-07-05",
      location:"Chennai"
    },

    {
      id:6,
      title:"Cyber Security Conference",
      description:"Experts discuss latest cyber security threats, ethical hacking techniques and data protection.",
      date:"2026-07-22",
      location:"Delhi"
    },

    {
      id:7,
      title:"Gaming Tournament",
      description:"Competitive gaming event including FIFA, PUBG and Valorant tournaments with exciting prizes.",
      date:"2026-08-12",
      location:"Pune"
    },

    {
      id:8,
      title:"Photography Exhibition",
      description:"Display of creative photography from professional photographers and students.",
      date:"2026-08-28",
      location:"Kolkata"
    }

  ]);

  return(

    <div style={{padding:"30px"}}>

      <h1>Upcoming Events</h1>

      <p>Explore exciting events happening across different cities.</p>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fill, minmax(300px,1fr))",
        gap:"20px",
        marginTop:"20px"
      }}>

        {events.map((event)=>(
          <EventCard key={event.id} event={event}/>
        ))}

      </div>

    </div>

  );

}

export default Events;