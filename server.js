import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import destinationRoutes from "./routes/destinationRoutes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/destinations",destinationRoutes);

app.get("/",(req,res)=>{

    res.send("Travel Bucket List API Running");

});

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{

    console.log(`Server running on port ${PORT}`);

});