import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        if(window.confirm("Are you sure you want to logout?")){
            localStorage.removeItem("token");
            localStorage.removeItem("name");
            navigate("/login");
            window.location.reload();
        }
    }
return(

    <nav className="navbar">
        <h2>Task Manager</h2>
        <div>
            <span className="user">
            Welcome,
            <b> {localStorage.getItem("name")}</b>
            </span>

        <button className="logout-btn"onClick={logout}>Logout</button>
        </div>

    </nav>
);

}

export default Navbar;