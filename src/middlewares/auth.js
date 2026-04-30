const jwt = require("jsonwebtoken")
const User = require("../models/user.js")

const auth = async (req,res,next) => {
    try{
     const token = req.header("Authorization").replace("Bearer ", "")
     const decoded = jwt.verify(token, "secret")

     const user = await User.findOne({_id : decoded.id, tokens: token})
      if(!user){
            throw new Error("not found")
        }
     req.token = token
     req.user = user
     next()
    }catch(e){
        res.status(401).send({message : "Please authenticate"})
    }
}
module.exports = auth