import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

const app = express();

app.use(express.json())
app.use(express.urlencoded({
    extended: true,
}));
app.use(cors(
    {
        origin: process.env.CORS_ORIGIN,
        credentials: true
    }
))
app.use(express.static("public"));

import userRouter from "./routes/user.routes.js";
app.use("/api/v1/user" , userRouter);


export { app }