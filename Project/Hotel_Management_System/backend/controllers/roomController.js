import roomModel from "../models/roomModel.js";
import multer from "multer";
import path from "path";
import fs from "fs";

// =================== MULTER SETUP ===================
const uploadDir = path.join("uploads", "rooms");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

export const uploadRoomImage = multer({ storage });

// =================== 1. ADD ROOM ===================
export const addRoomController = async (req, res) => {
    try {
        const { title, price, description, maxGuests, roomType } = req.body;
        const file = req.file ? req.file.path : null;

        if (!title || !price || !description || !file) {
            return res.status(400).send({
                error: "Room Title, Price, Description, and Image are required",
            });
        }

        const room = new roomModel({
            title,
            price,
            description,
            file,
            maxGuests,
            roomType,
        });

        await room.save();

        res.status(201).send({
            success: true,
            message: "Room added successfully",
            room,
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Room insertion failed",
            error: error.message,
        });
    }
};

// =================== 2. GET ALL ROOMS ===================
export const getAllRoomsController = async (req, res) => {
    try {
        const rooms = await roomModel.find({});
        res.status(200).send({
            success: true,
            message: "All rooms fetched successfully",
            count: rooms.length,
            rooms,
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error fetching rooms",
            error: error.message,
        });
    }
};

// =================== 3. GET ROOM BY ID ===================
export const getByIdRoomController = async (req, res) => {
    try {
        const room = await roomModel.findById(req.params.id);

        if (!room) {
            return res.status(404).send({
                success: false,
                message: "Room not found",
            });
        }

        res.status(200).send({
            success: true,
            message: "Room fetched successfully",
            room,
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error fetching room",
            error: error.message,
        });
    }
};

// =================== 4. UPDATE ROOM ===================
export const updateRoomController = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, price, description, maxGuests, roomType } = req.body;

        let updateData = {
            ...(title && { title }),
            ...(price && { price }),
            ...(description && { description }),
            ...(maxGuests && { maxGuests }),
            ...(roomType && { roomType }),
        };

        if (req.file) {
            const newFilePath = req.file.path;

            const oldRoom = await roomModel.findById(id);
            if (oldRoom && oldRoom.file && fs.existsSync(oldRoom.file)) {
                fs.unlinkSync(oldRoom.file);
            }

            updateData.file = newFilePath;
        }

        const updatedRoom = await roomModel.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });

        if (!updatedRoom) {
            if (req.file) fs.unlinkSync(req.file.path);
            return res.status(404).send({
                success: false,
                message: "Room not found for update",
            });
        }

        res.status(200).send({
            success: true,
            message: "Room updated successfully",
            room: updatedRoom,
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error updating room",
            error: error.message,
        });
    }
};

// =================== 5. DELETE ROOM ===================
export const deleteRoomController = async (req, res) => {
    try {
        const { id } = req.params;

        const room = await roomModel.findById(id);
        if (!room) {
            return res.status(404).send({
                success: false,
                message: "Room not found",
            });
        }

        if (room.file && fs.existsSync(room.file)) {
            fs.unlinkSync(room.file);
        }

        await roomModel.findByIdAndDelete(id);

        res.status(200).send({
            success: true,
            message: "Room deleted successfully",
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error deleting room",
            error: error.message,
        });
    }
};
