import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AdminRoomsList() {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const API_BASE_URL = "http://localhost:5000/api/v1";

    // Fetch all rooms
    const fetchRooms = async () => {
        setLoading(true);
        setError("");
        try {
            const { data } = await axios.get(`${API_BASE_URL}/room/all`);
            setRooms(data.rooms);
        } catch (err) {
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Error fetching rooms.";
            setError(`Failed to load rooms: ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    // Delete a room
    const handleDelete = async (roomId) => {
        if (!window.confirm("Are you sure you want to delete this room? This action cannot be undone.")) return;

        const token = sessionStorage.getItem("token");
        if (!token) {
            setError("You must be logged in as admin to delete rooms.");
            return;
        }

        try {
            await axios.delete(`${API_BASE_URL}/room/${roomId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setMessage(`Room "${roomId}" deleted successfully!`);
            fetchRooms(); // Refresh list
        } catch (err) {
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Network Error";
            setError(`Deletion failed: ${errorMessage}`);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    return (
        <div className="container" style={{ padding: "40px 0" }}>
            <div className="card shadow-lg p-4">
                <h1 className="card-title mb-4 text-primary">📋 All Rooms Management</h1>

                {/* Add Room Button */}
                <div className="d-flex justify-content-end mb-3">
                    <Link to="/admin/room/add" className="btn btn-primary">
                        + Add New Room
                    </Link>
                </div>

                {/* Messages */}
                {error && <div className="alert alert-danger">{error}</div>}
                {message && <div className="alert alert-success">{message}</div>}

                {loading ? (
                    <div className="text-center text-secondary">Loading rooms...</div>
                ) : rooms.length === 0 ? (
                    <div className="alert alert-info text-center">No rooms found. Please add a new room.</div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover table-bordered">
                            <thead className="table-dark">
                                <tr>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Type</th>
                                    <th>Price (Rs)</th>
                                    <th>Guests</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rooms.map((room) => (
                                    <tr key={room._id}>
                                        <td>
                                            <img
                                                src={`http://localhost:5000/${room.file}`} // backend file path
                                                alt={room.title}
                                                style={{ width: "80px", height: "50px", objectFit: "cover" }}
                                                className="img-thumbnail"
                                            />
                                        </td>
                                        <td>{room.title}</td>
                                        <td>{room.roomType}</td>
                                        <td>{room.price}</td>
                                        <td>{room.maxGuests}</td>
                                        <td>
                                            <Link
                                                to={`/admin/room/update/${room._id}`}
                                                className="btn btn-warning btn-sm me-2"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(room._id)}
                                                className="btn btn-danger btn-sm"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminRoomsList;
