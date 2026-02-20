import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = () => {
    signup(email);
    navigate("/");
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSignup}>Create Account</button>
      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default SignUp;