import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// 🔥 IMPORT TOAST
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));

      // ✅ SUCCESS TOAST
      toast.success("Login Successful 🎉");

      if (res.data.user.role === "admin") nav("/admin");
      else nav("/feedback");

    } catch (err) {
      // ❌ ERROR TOAST
      toast.error("Invalid username or password ❌");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login 👋</h2>

        <input
          placeholder="Username"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button onClick={handleLogin}>Log In</button>

        <div className="link">
          Don't have an account?{" "}
          <span onClick={() => nav("/register")}>Sign Up</span>
        </div>
      </div>
    </div>
  );
}