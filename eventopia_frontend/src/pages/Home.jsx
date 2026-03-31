import { Link } from "react-router-dom";

function Home() {

  return (

    <div style={{padding:"30px"}}>

      {/* Hero Section */}

      <div style={{
        background:"#4a90e2",
        color:"white",
        padding:"40px",
        borderRadius:"10px",
        textAlign:"center"
      }}>

        <h1>Welcome to Eventopia</h1>

        <p>
          Eventopia is a modern event management platform where you can
          explore exciting events, book tickets and stay updated with
          the latest happenings around you.
        </p>

        <Link to="/events">
          <button style={{
            padding:"10px 20px",
            marginTop:"15px",
            background:"white",
            color:"#4a90e2",
            border:"none",
            fontWeight:"bold",
            cursor:"pointer"
          }}>
            Explore Events
          </button>
        </Link>

      </div>


      {/* About Section */}

      <div style={{marginTop:"40px"}}>

        <h2>About Eventopia</h2>

        <p>
          Eventopia helps users discover, manage and participate in various
          events including technology festivals, cultural programs,
          workshops, conferences and entertainment shows.
        </p>

        <p>
          Our platform connects event organizers and participants,
          making event management simple and efficient.
        </p>

      </div>


      {/* Featured Events */}

      <div style={{marginTop:"40px"}}>

        <h2>Featured Events</h2>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fill, minmax(250px,1fr))",
          gap:"20px",
          marginTop:"20px"
        }}>

          <div style={{
            border:"1px solid #ccc",
            padding:"20px",
            borderRadius:"8px"
          }}>
            <h3>Tech Fest 2026</h3>
            <p>
              Join the biggest technology festival featuring coding
              competitions, robotics exhibitions and innovation showcases.
            </p>
          </div>

          <div style={{
            border:"1px solid #ccc",
            padding:"20px",
            borderRadius:"8px"
          }}>
            <h3>Music Night</h3>
            <p>
              Experience an amazing night filled with live music,
              DJs and energetic performances.
            </p>
          </div>

          <div style={{
            border:"1px solid #ccc",
            padding:"20px",
            borderRadius:"8px"
          }}>
            <h3>Startup Summit</h3>
            <p>
              Meet entrepreneurs, investors and innovators discussing
              startup ideas and business growth.
            </p>
          </div>

        </div>

      </div>


      {/* Platform Features */}

      <div style={{marginTop:"40px"}}>

        <h2>Why Choose Eventopia?</h2>

        <ul>

          <li>Discover upcoming events easily</li>

          <li>Simple event booking system</li>

          <li>Stay updated with the latest events</li>

          <li>Easy event management for organizers</li>

          <li>User-friendly and modern interface</li>

        </ul>

      </div>


      {/* Call to Action */}

      <div style={{
        marginTop:"40px",
        textAlign:"center"
      }}>

        <h2>Ready to Explore Events?</h2>

        <p>
          Browse upcoming events and book your spot today.
        </p>

        <Link to="/events">

          <button style={{
            padding:"10px 20px",
            background:"#333",
            color:"white",
            border:"none",
            cursor:"pointer"
          }}>
            View All Events
          </button>

        </Link>

      </div>

    </div>

  );

}

export default Home;