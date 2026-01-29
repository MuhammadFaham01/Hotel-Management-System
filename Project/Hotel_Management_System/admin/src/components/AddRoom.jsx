import { useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

function AddRoom() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [maxGuests, setMaxGuests] = useState(1);
    const [roomType, setRoomType] = useState("Double");
    const [roomImage, setRoomImage] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [redirectTo, setRedirectTo] = useState(null);

    const roomTypes = ["Single", "Double", "Suite", "Family", "Deluxe"];

    const API_BASE_URL = "http://localhost:5000/api/v1";

    const addRoomHandler = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!title || !price || !description || !roomImage) {
            setError("Please fill all fields and select an image");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("description", description);
        formData.append("maxGuests", maxGuests);
        formData.append("roomType", roomType);

        // ⬇️ Backend field name "file" hai
        formData.append("file", roomImage);

        const token = sessionStorage.getItem("token");

        try {
            await axios.post(`${API_BASE_URL}/room/add`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`,
                },
            });

            setSuccess("Room added successfully!");
            setTimeout(() => setRedirectTo("/admin/rooms"), 1500);

        } catch (err) {
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Network Error";

            if (err.response?.status === 403) {
                setError("Authorization failed. Please login again.");
            } else {
                setError(`Room creation failed: ${errorMessage}`);
            }

            console.error("ADD ROOM FAILED:", err.response?.data || err);
        }
    };

    if (redirectTo) {
        return <Navigate to={redirectTo} />;
    }

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ padding: "40px 0" }}>
            <div className="col-md-8">
                <div className="card shadow-lg p-4">
                    <h1 className="card-title text-center mb-4 text-primary">➕ Add New Room</h1>

                    <form onSubmit={addRoomHandler}>
                        {error && <div className="alert alert-danger">{error}</div>}
                        {success && <div className="alert alert-success">{success}</div>}

                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Room Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Price (Per Night)</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                                className="form-control"
                                rows="3"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            ></textarea>
                        </div>

                        <div className="row mb-4">
                            <div className="col-md-6">
                                <label className="form-label">Max Guests</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="form-control"
                                    value={maxGuests}
                                    onChange={(e) => setMaxGuests(Number(e.target.value))}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Room Type</label>
                                <select
                                    className="form-select"
                                    value={roomType}
                                    onChange={(e) => setRoomType(e.target.value)}
                                >
                                    {roomTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Room Image</label>
                            <input
                                type="file"
                                className="form-control"
                                onChange={(e) => setRoomImage(e.target.files[0])}
                                required
                            />
                        </div>

                        <button className="btn btn-primary btn-lg w-100">Create Room</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddRoom;
