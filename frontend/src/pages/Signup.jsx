import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { handleError, handleSuccess } from "../utils";
const Signup = () => {
  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    const copySignupInfor = { ...signupInfo };
    copySignupInfor[name] = value;
    setSignupInfo(copySignupInfor);
  };

  const navigate = useNavigate();
  const submittionHandler = async (e) => {
    e.preventDefault();
    const { name, email, password } = signupInfo;
    if (!name || !email || !password) {
      return handleError("All fields are required !");
    }

    try {
      const url = "http://localhost:3000/auth/signup";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupInfo),
      });

      const result = await response.json();

      const { success, message, error } = result;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else if (error) {
        const details = error?.details[0].message;
        handleError(details);
      } else if (!success) {
        handleError(message);
      }

      console.log();
    } catch (error) {
      handleError(error);
    }
  };
  return (
    <div className="container">
      <h1>Signup</h1>

      <form onSubmit={submittionHandler}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            onChange={changeHandler}
            type="text"
            name="name"
            autoFocus
           
            value={signupInfo.name}
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            onChange={changeHandler}
            type="email"
            name="email"
          
            value={signupInfo.email}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            onChange={changeHandler}
            type="password"
            name="password"
            
            value={signupInfo.password}
          />
        </div>
        <button>Signup</button>
        <span>
          Already have an account ? <Link to="/login">Login</Link>
        </span>
      </form>
      <ToastContainer />
    </div>
  );
};

export default Signup;
