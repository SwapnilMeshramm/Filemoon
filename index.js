// 1.  dotenv require \ 
const dotenv = require('dotenv')
dotenv.config() // Load environment variables from .env file / read .env file

// 2. database require 
const mongoose = require('mongoose')
mongoose.connect(process.env.DB)
.then(()=>console.log("connected"))

// 3. express require
const express = require('express')
const app = express() 
app.listen(process.env.PORT || 8080)

app.use(express.static("view")) 