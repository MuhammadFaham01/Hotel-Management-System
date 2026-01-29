import express from "express";
import {
  registerController,
  loginController,
  testController,
} from "../controllers/authController.js";

// import {
//   addCategoryController,
//   getAllCategoryController,
// } from "../controllers/categoryController.js";

// import {
//   addProductController,
//   getAllProductsController,
//   upload,
// } from "../controllers/productController.js";

import requireSignIn, { isAdmin } from "../middleware/authMiddleware.js";

// route object
const router = express.Router();

// ==========================
// AUTH ROUTES
// ==========================

// Register || POST Method
router.post("/register", registerController);

// Login || POST Method
router.post("/login", loginController);

// Test route
router.get("/test", requireSignIn, isAdmin, testController);

// ==========================
// CATEGORY ROUTES
// ==========================

// Add Category || POST
// router.post("/addCategory", addCategoryController);

// // Get All Categories || GET
// router.get("/getCategory", getAllCategoryController);

// ==========================
// PRODUCT ROUTES
// ==========================

// Add Product || POST
// router.post("/addProduct", upload.single("file"), addProductController);

// // Get All Products || GET
// router.get("/getProduct", getAllProductsController);

// ==========================
// EXPORT ROUTER
// ==========================
export default router;
