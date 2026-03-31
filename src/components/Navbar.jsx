import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav style={{padding:"10px", background:"#333"}}>

      <Link to="/" style={{color:"white", marginRight:"15px"}}>Home</Link>

      <Link to="/events" style={{color:"white", marginRight:"15px"}}>Events</Link>

      <Link to="/login" style={{color:"white", marginRight:"15px"}}>Login</Link>

      <Link to="/register" style={{color:"white"}}>Register</Link>

    </nav>

  );

}

export default Navbar;