import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/v1";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all bookings for admin
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/booking/all`);
        setBookings(data.bookings || []);
      } catch (err) {
        console.error(err);
        setError("Error fetching bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  // Approve / Reject booking
  const handleStatus = async (id, status) => {
    try {
      const { data } = await axios.patch(`${API_BASE_URL}/booking/${id}`, { status });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: data.booking.status } : b))
      );
    } catch (err) {
      console.error(err);
      alert("Error updating booking status");
    }
  };

  // Delete booking
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/booking/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting booking");
    }
  };

  if (loading) return <div className="text-center mt-5">Loading bookings...</div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="container my-5">
      <h2 className="mb-4">Admin Bookings</h2>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>User</th>
            <th>Room</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No bookings found
              </td>
            </tr>
          )}
          {bookings.map((b) => (
            <tr key={b._id}>
              <td>{b.userId}</td>
              <td>{b.roomId}</td>
              <td>
                {b.status === "pending" && (
                  <span className="badge bg-warning text-dark">{b.status}</span>
                )}
                {b.status === "approved" && (
                  <span className="badge bg-success">{b.status}</span>
                )}
                {b.status === "rejected" && (
                  <span className="badge bg-danger">{b.status}</span>
                )}
              </td>
              <td>
                {b.status === "pending" ? (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleStatus(b._id, "approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => handleStatus(b._id, "rejected")}
                    >
                      Reject
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(b._id)}
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-muted me-2">No Action</span>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(b._id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBookings;
