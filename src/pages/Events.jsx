import { useEffect, useState } from "react";
import { getEvents } from "../services/api";
import EventCard from "../components/EventCard";

function Events(){

  const [events,setEvents] = useState([]);

  useEffect(()=>{

    getEvents().then((res)=>{

      setEvents(res.data);

    });

  },[]);

  return(

    <div style={{padding:"20px"}}>

      <h2>All Events</h2>

      {

        events.map((event)=>(

          <EventCard key={event.id} event={event}/>

        ))

      }

    </div>

  )

}

export default Events