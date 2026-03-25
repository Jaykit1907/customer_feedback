import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// 🔥 Toast import
import { toast } from "react-toastify";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    cpassword: ""
  });

  const nav = useNavigate();

  const handleRegister = async () => {
    const { username, email, password, cpassword } = form;

    // ✅ Validation: empty fields
    if (!username || !email || !password || !cpassword) {
      return toast.warning("Please fill all fields ⚠️");
    }

    // ✅ Password match check
    if (password !== cpassword) {
      return toast.error("Passwords do not match ❌");
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        username,
        email,
        password
      });

      // ✅ Success
      toast.success("Registered Successfully 🎉");

      // redirect after short delay
      setTimeout(() => {
        nav("/");
      }, 1500);

    } catch (err) {
      toast.error("Registration failed ❌");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Account 🚀</h2>

        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={form.cpassword}
          onChange={(e) =>
            setForm({ ...form, cpassword: e.target.value })
          }
        />

        <button onClick={handleRegister}>Sign Up</button>

        <div className="link">
          Already have an account?{" "}
          <span onClick={() => nav("/")}>Log In</span>
        </div>
      </div>
    </div>
  );
}