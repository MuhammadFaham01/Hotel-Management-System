import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import ConnectDB from "./Config/db.js";
import authRoute from "./routes/authRoute.js";
import cors from "cors";
// import colors from "colors"; // Agar colors package use ho raha hai
import roomRoute from "./routes/roomRoute.js";
import bookingRoute from "./routes/bookings.js";
import contactRoute from "./routes/contactRoute.js";

// === ROOM ROUTES IMPORT ===
// ==========================

// configure .env
dotenv.config();

// database config
ConnectDB();

// rest object
const app = express();

// --- START: Updated CORS Configuration (FOR PORT 5174) ---
app.use(cors({
    origin: ['http://localhost:5174', 'http://localhost:5173', 'http://localhost:8080'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}));
// --- END: Updated CORS Configuration ---

// middleware
app.use(express.json()); // body parser
app.use(morgan("dev")); // logging

// routes
app.use("/api/v1/auth", authRoute);

// === ROOM ROUTES MIDDLEWARE (New Line) ===
// Room Management routes ko /api/v1/room path par use kiya
app.use("/api/v1/room", roomRoute);
 // <--- Room routes ko integrate kiya
 app.use("/api/v1/contact", contactRoute);

// =========================================
app.use("/api/v1/booking", bookingRoute);
app.use("/uploads", express.static("uploads")); // serve uploaded files

// rest api
app.get("/", (req, res) => {
    res.send({
        message: "Welcome My Hotel App",
    });
});

// PORT
const PORT = process.env.PORT || 5000;

// run listen
app.listen(PORT, () => {
    // Agar 'colors' package install nahi hai, toh simple console log use karein
    console.log(`Server is Running on ${process.env.DEV_MODE} mode on ${PORT}`);
    
    // Agar 'colors' package install hai toh pehle ki tarah use kar sakte hain:
    // console.log(`Server is Running on ${process.env.DEV_MODE} mode on ${PORT}`.bgMagenta.blue);
});