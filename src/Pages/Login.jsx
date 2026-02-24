import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const checklogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("All fields are mandatory");
      return;
    }

    try {
      // ✅ get user by email
      const res = await axios.get(
        `http://localhost:8090/users?email=${form.email}`
      );

      if (res.data.length === 0) {
        alert("User doesn't exist");
        return;
      }

      // ✅ check password of SAME user
      const user = res.data[0];
      if (user.password !== form.password) {
        alert("Password is invalid");
        return;
      }

      localStorage.setItem("user",JSON.stringify(user));
      navigate("/");
      setTimeout(() => {
        window.location.reload();
      }, 100);
       alert("Login successful");
    } catch (err) {
      console.error(err);

      alert("Something went wrong");
    }
  };

  console.log("login cred", form);

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>E-Commerce Login</h2>
        <p className="subtitle">Welcome back! Please login to your account</p>

        <form onSubmit={checklogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={change}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={change}
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

          <p className="extra">
            Don’t have an account? <span>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
