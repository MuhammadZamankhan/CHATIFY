import express from "express";

const router = express.Router();

router.get("/signup", (req, res)=>{
    res.send("Signup Endpoint")
})

router.get("/login", (req, res)=>{
    res.send("Login EndPoint")
})

router.get("/logout", (res, req)=>{
    res.send("logout Endpoint")
})

export default router;

