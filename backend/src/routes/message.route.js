import express from "express";


const router = express.Router();
router.get("/send", (req, res)=>{
    res.send("Send Messages EndPoint")
})

export default router;

