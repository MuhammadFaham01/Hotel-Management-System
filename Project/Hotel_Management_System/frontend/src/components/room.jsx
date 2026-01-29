import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/v1";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState("");
  const [userBookings, setUserBookings] = useState([]);

  const userId = "user123"; // Replace with logged-in user ID

  // Fetch rooms
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/room/all`);
        setRooms(data.rooms || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRooms();
  }, []);

  // Fetch user bookings periodically (every 5 seconds)
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/booking/user/${userId}`);
        setUserBookings(data.bookings || []);
      } catch (err) {
        console.error(err);
      }
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, []);

  const bookRoom = async (roomId) => {
    try {
      await axios.post(`${API_BASE_URL}/booking/create`, { userId, roomId });
      setMessage("Booking request sent! Waiting for admin approval.");
    } catch (err) {
      setMessage("Error booking room.");
    }
  };

  // Check if any booking got approved or rejected
  useEffect(() => {
    userBookings.forEach((booking) => {
      if (booking.status === "approved") {
        setMessage(`Booking for Room ${booking.roomId} confirmed!`);
      } else if (booking.status === "rejected") {
        setMessage(`Booking for Room ${booking.roomId} rejected. Room not available.`);
      }
    });
  }, [userBookings]);

  return (
    <div className="container my-5">
      {message && <div className="alert alert-info">{message}</div>}
      <div className="row g-4">
        {rooms.map((room) => (
          <div className="col-lg-4 col-md-6" key={room._id}>
            <div className="card shadow h-100">
              <img
                src={`http://localhost:5000/${room.file}`}
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h3>{room.title}</h3>
                <ul className="list-unstyled">
                  <li><strong>Room Type:</strong> {room.roomType}</li>
                  <li><strong>Max Guests:</strong> {room.maxGuests}</li>
                  <li><strong>Price:</strong> Rs. {room.price}</li>
                </ul>
                <button
                  className="btn btn-primary"
                  onClick={() => bookRoom(room._id)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
