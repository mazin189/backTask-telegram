const mongoose = require("mongoose")
const validator = require("validator")
const bcryptjs = require("bcryptjs")



const UserSchema = new mongoose.Schema({
name : {
type : String,
required : true,
trim : true
},
email : {
type : String,
required : true,
unique : true,
trim : true,
validate(value){
    if(!validator.isEmail(value)){
        throw new Error("Please enter a valid email address.")
    }
}
},
tokens : [
    {
    type : String,
    required : true
}],
password : {
type : String,
required : true,
trim: true,
validate(value){
            const password = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])");
            if(!password.test(value)){
                throw new Error("Password must contain uppercase, lowercase, numbers, and symbols.")
            }
        }
}
})

UserSchema.pre("save" , async function(next) {
    if(this.isModified("password")){
    this.password = await bcryptjs.hash(this.password, 8)
    }
    next()
})


const User =  mongoose.model("User" , UserSchema )


module.exports = User