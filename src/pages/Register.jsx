import { useState } from "react";
import { registerUser } from "../services/api";

function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async (e)=>{

    e.preventDefault();

    try{

      await registerUser({name,email,password});

      alert("Registration Successful");

    }
    catch(err){

      alert("Registration Failed");

    }

  }

  return(

    <div style={{padding:"20px"}}>

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        />

        <br/><br/>

        <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <br/><br/>

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <br/><br/>

        <button type="submit">Register</button>

      </form>

    </div>

  )

}

export default Register