import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess, loginFailure } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import Image from "../../assets/KustomLogo.png";
import LoginImg from "../../assets/login.jpeg";
import "./Login.scss";
import { loginUser } from "../../services/api";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [identifierError, setIdentifierError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^\d{10}$/.test(phone);

  const validateForm = () => {
    let isValid = true;
    setIdentifierError("");
    setPasswordError("");

    if (!identifier.trim()) {
      setIdentifierError("Email or phone number is required.");
      isValid = false;
    } else if (!validateEmail(identifier) && !validatePhoneNumber(identifier)) {
      setIdentifierError("Please enter a valid Email or 10-digit phone number.");
      isValid = false;
    }

   if (!password.trim()) {
      setPasswordError("Password is required.");
      isValid = false;
    } else if (password.trim().length < 6) {
      setPasswordError("Password must be at least 6 characters or numbers.");
      isValid = false;
    }

    return isValid;
  };


const handleLogin = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;
  setLoginError("");

  try {
    const response = await loginUser(identifier, password);
    const userData = response.data;
    console.log("User data", userData);

     if (!userData.activeStatus) {
      setLoginError("Access Denied : User is Inactive");
      dispatch(loginFailure("User is inactive"));
      return;
    }

   if (userData.roleId === 1 || userData.roleId === 2) {
      dispatch(loginSuccess(userData));
      navigate("/main");
    } else {
      setLoginError("You do not have permission to access this application.");
      dispatch(loginFailure("Unauthorized role"));
    }
  } catch (error) {
    console.error("Login error:", error);
    setLoginError("Invalid email or password. Please try again.");
    dispatch(loginFailure(error.message));
  }
};

  return (
    <div className="LoginContainer">
    
      <div className="login-form">
        <div className="login-form-img">
          <img src={Image} alt="Logo" />
        </div>
        <h2>Welcome</h2>
        <form onSubmit={handleLogin}>
          <div className="login-input">
            <label>Email or Phone:</label>
            <input
              type="text"
              placeholder="Enter email or phone"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                setIdentifierError("");
                setLoginError("");
              }}
              className={identifierError ? "input-error" : ""}
              
            />
            {identifierError && <p className="error-message">{identifierError}</p>}
          </div>
          <div className="login-input">
            <label>Password:</label>
            <div className="password-container">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                  setLoginError("");
                }}
                className={passwordError ? "input-error" : ""}
                maxLength={20}
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            {passwordError && <p className="error-message">{passwordError}</p>}
          </div>
          {loginError && <p className="error-message login-error">{loginError}</p>}
          <a href="/forgot-password" className="forgot-password">
            Forgot Password?
          </a>
          <button type="submit" className="btn-signin">Sign in</button>
          <button type="button" className="btn-google">Login with Google</button>
        </form>
        
        <p className="signup-prompt">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>

      <div className="image-side">
        <img src={Image} alt="Logo" />
        <img src={LoginImg} alt="Background" />
      </div>
    </div>
  );
};

export default Login;
