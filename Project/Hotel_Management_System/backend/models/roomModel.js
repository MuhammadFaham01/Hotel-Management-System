import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    file: {
        type: String, // uploaded image ka path
        required: true,
    },
    maxGuests: {
        type: Number,
        required: true,
    },
    roomType: {
        type: String,
        enum: ["Single", "Double", "Suite", "Family", "Deluxe"],
        default: "Double",
    },
}, { timestamps: true });

const roomModel = mongoose.model("Room", roomSchema);
export default roomModel;
