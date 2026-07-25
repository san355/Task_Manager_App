import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Home (){
    return(
        <div>
            <h1>Welcome to the Task Manager App</h1>
            <p>Please login or register to continue.</p>
            <Link to="/admin"> Admin</Link>
            <Link to="/user"> User</Link>
        </div>
    )
}
export default Home;