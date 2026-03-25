import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Feedback() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("add");
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const nav = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 If not logged in → redirect
  useEffect(() => {
    if (!user) {
      toast.warning("Please login first ⚠️");
      nav("/");
    }
  }, []);

  // 🔥 Fetch ONLY user feedback
  const fetchData = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/feedback/user/${user._id}`
      );
      setData(res.data);
    } catch {
      toast.error("Failed to fetch feedback ❌");
    }
  };

  useEffect(() => {
    if (mode === "edit") fetchData();
  }, [mode]);

  // ✅ Add feedback
  const submit = async () => {
    if (!text.trim()) {
      return toast.warning("Feedback cannot be empty ⚠️");
    }

    try {
      await axios.post("http://localhost:5000/api/feedback", {
        userId: user._id,
        feedback: text
      });

      toast.success("Feedback Submitted ✅");
      setText("");
    } catch {
      toast.error("Error submitting ❌");
    }
  };

  // ✅ Update feedback
  const update = async () => {
    if (!text.trim()) {
      return toast.warning("Feedback cannot be empty ⚠️");
    }

    try {
      await axios.put(
        `http://localhost:5000/api/feedback/${editId}`,
        { feedback: text }
      );

      toast.success("Feedback Updated ✏️");
      setText("");
      setEditId(null);
      fetchData();
    } catch {
      toast.error("Update failed ❌");
    }
  };

  // ✅ Delete feedback
  const del = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/feedback/${id}`
      );

      toast.success("Deleted successfully 🗑️");
      fetchData();
    } catch {
      toast.error("Delete failed ❌");
    }
  };

  // ✅ Edit click
  const handleEdit = (item) => {
    setText(item.feedback);
    setEditId(item._id);
    toast.info("Editing feedback ✏️");
  };

  // 🔥 Logout
  const logout = () => {
    localStorage.removeItem("user");
    toast.success("Logged out successfully 👋");

    setTimeout(() => {
      nav("/");
    }, 1000);
  };

  return (
    <div className="container">
      <div className="card" style={{ width: "500px" }}>

        {/* HEADER */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h2>Your Feedback 💬</h2>

          <button
            onClick={logout}
            style={{
              width: "auto",
              padding: "6px 12px",
              background: "#ef4444",
              color: "white",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>

        {/* MODE BUTTONS */}
        <div className="btn-group">
          <button onClick={() => setMode("add")}>Add Feedback</button>
          <button onClick={() => setMode("edit")}>Edit Feedback</button>
        </div>

        {/* ADD MODE */}
        {mode === "add" && (
          <>
            <textarea
              placeholder="Write your feedback..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button onClick={submit}>Submit</button>
          </>
        )}

        {/* EDIT MODE */}
        {mode === "edit" && (
          <>
            <textarea
              placeholder="Edit your feedback..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button onClick={update}>Update</button>

            <div style={{ marginTop: "20px" }}>
              {data.length === 0 ? (
                <p>No feedback found</p>
              ) : (
                data.map((item) => (
                  <div
                    key={item._id}
                    style={{
                      border: "1px solid #ddd",
                      padding: "12px",
                      marginTop: "10px",
                      borderRadius: "8px",
                      background: "#fafafa"
                    }}
                  >
                    <p>{item.feedback}</p>

                    <button onClick={() => handleEdit(item)}>
                      Edit
                    </button>

                    <button onClick={() => del(item._id)}>
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}