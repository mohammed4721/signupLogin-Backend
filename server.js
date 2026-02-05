const express = require('express');
const app = express();
const mongoose = require("mongoose");
const router = require("./routes/user.routes")

app.use(express.json())

app.use("/api/v1", router)


app.listen(5000, ()=>{
    console.log("Server is running on port 5000")})


require("dotenv").config();

mongoose.connect(process.env.DATABASE_URL)
.then(()=>console.log("DB connection Succesfull"))
.catch((err)=>console.log(err.message))
