import express from "express";
import {
    addRoomController,
    getAllRoomsController,
    getByIdRoomController,
    updateRoomController,
    deleteRoomController,
    uploadRoomImage,
} from "../controllers/roomController.js";

import requireSignIn, { isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE ROOM
router.post(
    "/add",
    requireSignIn,
    isAdmin,
 uploadRoomImage.single("file"),
    addRoomController
);

// GET ALL ROOMS
router.get("/all", getAllRoomsController);

// GET ROOM BY ID
router.get("/:id", getByIdRoomController);

// UPDATE ROOM
router.put(
    "/:id",
    requireSignIn,
    isAdmin,
    uploadRoomImage.single("roomImage"),
    updateRoomController
);

// DELETE ROOM
router.delete(
    "/:id",
    requireSignIn,
    isAdmin,
    deleteRoomController
);

export default router;
