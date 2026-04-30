const express = require("express")
const app = express()
require("./db/mongoose.js")
const userRouter = require("./routes/user.js")

const url = "mongodb://localhost:27017"
const port = process.env.PORT || 3000



app.use(express.json())
app.use(userRouter)

app.listen(port , () => {
    console.log(`Server is running on port ${port}`)
})