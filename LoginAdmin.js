import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function LoginAdmin() {

    const navigate = useNavigate();
    const [form, setForm] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState("");

    const changeHandler = (e) => {
    setForm({...form,[e.target.name]: e.target.value});
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!form.email || !form.password) {
        return setError("All fields are required");
        }

        try {
            const res = await API.post("/auth/loginadmin", form);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("name", res.data.name);
            navigate("/dashboard");
            window.location.reload();

        } 
        catch (err) {
            setError(err.response?.data?.message || "Login Failed");
        }

};

return (

    <div className="container">
         
    <div className="form-box">
    <h2>Login</h2>
    {error && <p className="error">{error}</p>}
    
    <form onSubmit={submitHandler}>
        <input type="email"name="email"placeholder="Email"value={form.email} onChange={changeHandler}/>
        <input type="password" name="password"placeholder="Password"value={form.password}onChange={changeHandler}/>
        <button>Login</button>
    </form>
    <p>Don't have an account?
        <Link to="/registeradmin"> Register</Link>
    </p>
    </div>
</div>

);

}

export default LoginAdmin;