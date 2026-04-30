const express = require("express");
const router = express.Router()
const Controller = require("../controllers/userController.js")
const auth = require("../middlewares/auth.js")

router.post("/login", Controller.login)
router.post("/register", Controller.register)
router.get("/profile", auth, (req,res) =>{
res.send(req.user)
})