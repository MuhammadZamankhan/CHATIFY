// const express = require("express");

import express from "express";
import dotenv from "dotenv"
import authRouter from "./routes/auth.route.js";
import authmessages from "./routes/message.route.js";
dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000;

app.use("/api/auth", authRouter);
app.use("/api/messages", authmessages);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})
