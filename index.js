// 1.  dotenv require \ 
const dotenv = require('dotenv')
dotenv.config() // Load environment variables from .env file / read .env file

// 2. database require 
const mongoose = require('mongoose')
mongoose.connect(process.env.DB)
.then(()=>console.log("connected"))

// 3. express require
const express = require('express')
const {v4: uniqueid} = require('uuid')
const cors = require("cors")
 
const multer = require('multer')
const storage = multer.diskStorage({
    destination: (req, file, next) =>{
        next(null, 'files/')
    },
    filename: (req,file,next) =>{
        const nameArr = file.originalname.split(".")
        const ext = nameArr.pop()
        console.log(nameArr)
       const name = `${uniqueid()}.${ext}`
       next(null, name)
    } 
})
const upload = multer({storage: storage})

const { signup, login } = require('./controller/user.controller')
const { createFile, fetchFiles, deleteFile, downloadFile } = require('./controller/file.controller')
const { fetchDashboard } = require('./controller/dashboard.controller')
const { verifyToken } = require('./controller/token.controller')
const app = express() 
app.listen(process.env.PORT || 8080)

app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
app.use(express.static("view"))
app.use(cors({
    origin: 'http://127.0.0.1:5500'
})) 

app.post("/signup",signup)
app.post("/login",login)
app.post("/file", upload.single('file'), createFile)
app.get("/file",fetchFiles)
app.delete("/file/:id", deleteFile)
app.get("/file/download/:id", downloadFile)
app.get("/dashboard", fetchDashboard)
app.post('/token/verify', verifyToken)