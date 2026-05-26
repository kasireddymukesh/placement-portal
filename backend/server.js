import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";




const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", applicationRoutes);
app.get("/", (req, res) => {
    res.send("Server Running");
});

app.listen(5050, () => {
    console.log("Server running on port 5050");
});