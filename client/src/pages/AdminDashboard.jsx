import { useEffect, useState } from "react";
import axios from "axios";


import { toast } from "react-toastify";

export default function AdminDashboard() {
  const [data, setData] = useState([]);
  const [viewData, setViewData] = useState(null);
  const [editData, setEditData] = useState(null);
  const [editText, setEditText] = useState("");


  const fetchData = () => {
    axios
      .get("http://localhost:5000/api/feedback")
      .then((res) => setData(res.data))
      .catch(() => toast.error("Failed to fetch data ❌"));
  };

  useEffect(() => {
    fetchData();
  }, []);


  const del = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/feedback/${id}`);
      toast.success("Feedback deleted 🗑️");
      setData(data.filter((i) => i._id !== id));
    } catch {
      toast.error("Delete failed ❌");
    }
  };


  const openEdit = (item) => {
    setEditData(item);
    setEditText(item.feedback);
  };

 
  const update = async () => {
    if (!editText.trim()) {
      return toast.warning("Feedback cannot be empty ⚠️");
    }

    try {
      await axios.put(
        `http://localhost:5000/api/feedback/${editData._id}`,
        { feedback: editText }
      );

      toast.success("Feedback updated ✏️");
      setEditData(null);
      fetchData();
    } catch {
      toast.error("Update failed ❌");
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-card">
        <h2>Admin Dashboard 📊</h2>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Feedback</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((f, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{f.feedback}</td>
                  <td>{new Date(f.date).toLocaleDateString()}</td>
                  <td className="actions">
                    <button onClick={() => setViewData(f)}>View</button>
                    <button onClick={() => openEdit(f)}>Edit</button>
                    <button onClick={() => del(f._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

   
      {viewData && (
        <div className="modal">
          <div className="modal-content">
            <h3>👁 View Feedback</h3>
            <p>{viewData.feedback}</p>

            <div className="modal-buttons">
              <button
                className="close-btn"
                onClick={() => setViewData(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {editData && (
        <div className="modal">
          <div className="modal-content">
            <h3>✏️ Edit Feedback</h3>

            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />

            <div className="modal-buttons">
              <button className="update-btn" onClick={update}>
                Update
              </button>

              <button
                className="close-btn"
                onClick={() => setEditData(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}