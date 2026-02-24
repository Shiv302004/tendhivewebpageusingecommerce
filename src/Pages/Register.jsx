import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    let navigate=useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      alert("All fields are mandatory");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      // Check if email already exists
      const res = await axios.get(
        `http://localhost:8090/users?email=${form.email}`
      );

      if (res.data.length > 0) {
        alert("Email already registered");
        return;
      }

      // Register new user
      await axios.post("http://localhost:8090/users",form);
      alert("Registration successful 🎉");
      navigate("/login")
        } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };
  console.log(form);

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>
        <p className="subtitle">Join us and start shopping today</p>

        <form onSubmit={register}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={change}
            />
          </div>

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
              placeholder="Create password"
              onChange={change}
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              onChange={change}
            />
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>

          <p className="extra">
            Already have an account? <span>Login</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
