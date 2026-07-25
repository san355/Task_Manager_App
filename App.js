import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LoginAdmin from "./pages/LoginAdmin";
import RegisterAdmin from "./pages/RegisterAdmin";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Home from "./pages/Home";

import "./App.css";

function App(){

  const token = localStorage.getItem("token");

return(

  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/admin" element={<LoginAdmin/>} />
    <Route path="/user" element={<Login/>} />

    
  
    <Route path="/register" element={<Register/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/registeradmin" element={<RegisterAdmin/>} />
    <Route path="/loginadmin" element={<LoginAdmin/>} />
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/admindashboard" element={<Admin/>}/>
    
  </Routes>
  </BrowserRouter>
);

}

export default App;