const User = require("../models/user.js")
const bcryptjs = require("bcryptjs")
const jwt = require("jsonwebtoken")

const register = async (req,res) => {
    try{
    const {name,email,password} = req.body
    const user = new User(req.body)
    await user.save()
    res.status(201).send("User created")
    }catch(e){
        res.status(500).send({error : e.message})
    }
}


const login = async (req,res) => {
    try{
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user){
        return res.status(400).send({error: "User not found"});
    }
    const isMatch = await bcryptjs.compare(password , user.password)
    if(!isMatch){
        return res.status(400).send({error: "Wrong password"});
    }
    const token = jwt.sign({id : user._id.toString()}, "secret", {expiresIn : "1d"})
    res.send({token})
    }catch(e){
    res.status(500).send({error : e.message})
    }
}

module.exports = {
    login,
    register
}