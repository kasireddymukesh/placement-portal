import express from "express";

import {
    register,
    login,
    getStudent
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/student/:id", getStudent);

export default router;