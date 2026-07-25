import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function RegisterAdmin() {

    const navigate = useNavigate();
    const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
    });
    const [error, setError] = useState("");

    const changeHandler = (e) => {
        setForm({...form,[e.target.name]: e.target.value});
     };

    const submitHandler = async (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            return setError("All fields are required");
        }

        try {

            await API.post("/auth/registeradmin", form);
            alert("Registration Successful");
            navigate("/loginadmin");
        } catch (err) {
            setError(err.response?.data?.message || "Registration Failed");
        }

};

return (

    <div className="container">
    <div className="form-box">

    <h2>Register</h2>
    {error && <p className="error">{error}</p>}

    <form onSubmit={submitHandler}>
        <input type="text" name="name"placeholder="Name"value={form.name}onChange={changeHandler}/>
        <input type="email" name="email"placeholder="Email" value={form.email} onChange={changeHandler} />
        <input type="password"name="password"placeholder="Password"value={form.password}onChange={changeHandler}/>
        <button>Register</button>
    </form>
    <p>Already have an account?
    <Link to="/loginadmin"> Login</Link>
    </p>

    </div>

</div>

);

}

export default RegisterAdmin;