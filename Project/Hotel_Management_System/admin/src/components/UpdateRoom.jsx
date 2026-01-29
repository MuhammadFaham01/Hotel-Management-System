import { useState, useEffect } from "react";
import axios from "axios";
import { Navigate, useParams } from "react-router-dom";

function UpdateRoom() {
    const { id } = useParams();

    // Form state
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [maxGuests, setMaxGuests] = useState(1);
    const [roomType, setRoomType] = useState("Double");
    const [oldImage, setOldImage] = useState(""); // Existing image path
    const [newImage, setNewImage] = useState(null); // New image file

    // UI state
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [redirectTo, setRedirectTo] = useState(null);
    const [loading, setLoading] = useState(true);

    const roomTypes = ["Single", "Double", "Suite", "Family", "Deluxe"];
    const API_BASE_URL = "http://localhost:5000/api/v1";

    // Fetch room data
    useEffect(() => {
        const fetchRoomData = async () => {
            try {
                const { data } = await axios.get(`${API_BASE_URL}/room/${id}`);
                const room = data.room;

                setTitle(room.title);
                setPrice(room.price);
                setDescription(room.description);
                setMaxGuests(room.maxGuests);
                setRoomType(room.roomType);
                setOldImage(room.file);
            } catch (err) {
                const msg = err.response?.data?.message || "Failed to load room data.";
                setError(msg);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchRoomData();
    }, [id]);

    // Update handler
    const updateRoomHandler = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!title || !price || !description) {
            setError("Please fill all required fields.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("description", description);
        formData.append("maxGuests", maxGuests);
        formData.append("roomType", roomType);

        if (newImage) {
            formData.append("roomImage", newImage); // Backend Multer key
        }

        const token = sessionStorage.getItem("token");

        try {
            await axios.put(`${API_BASE_URL}/room/${id}`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setSuccess("Room updated successfully! Redirecting...");
            setTimeout(() => setRedirectTo("/admin/rooms"), 1500);
        } catch (err) {
            const msg = err.response?.data?.message || "Update failed";
            setError(msg);
        }
    };

    if (redirectTo) return <Navigate to={redirectTo} />;

    if (loading)
        return (
            <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
                <h2 className="text-secondary">Loading room data...</h2>
            </div>
        );

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ padding: "40px 0" }}>
            <div className="col-md-8">
                <div className="card shadow-lg p-4">
                    <h1 className="card-title text-center mb-4 text-primary">✏️ Update Room Details</h1>
                    <form onSubmit={updateRoomHandler}>
                        {error && <div className="alert alert-danger">{error}</div>}
                        {success && <div className="alert alert-success">{success}</div>}

                        {/* Title & Price */}
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Room Title</label>
                                <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Price (Per Night)</label>
                                <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required />
                        </div>

                        {/* Guests & Type */}
                        <div className="row mb-4">
                            <div className="col-md-6">
                                <label className="form-label">Max Guests</label>
                                <input type="number" className="form-control" min="1" value={maxGuests} onChange={(e) => setMaxGuests(Number(e.target.value))} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Room Type</label>
                                <select className="form-select" value={roomType} onChange={(e) => setRoomType(e.target.value)} required>
                                    {roomTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="mb-4">
                            <label className="form-label">Current Image</label>
                            <div className="mb-2">
                                {oldImage && (
                                    <img src={`http://localhost:5000/${oldImage}`} alt="Current Room" className="img-thumbnail" style={{ width: "150px", height: "100px", objectFit: "cover" }} />
                                )}
                            </div>
                            <label className="form-label">Change Image (Optional)</label>
                            <input type="file" className="form-control" onChange={(e) => setNewImage(e.target.files[0])} />
                            <div className="form-text">Selecting a new image will replace the current one.</div>
                        </div>

                        <div className="d-grid gap-2 mt-4">
                            <button type="submit" className="btn btn-warning btn-lg">
                                Update Room Details
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default UpdateRoom;
