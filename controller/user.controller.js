const UserModel = require("../model/user.model");
const bcrypt = require("bcrypt")

const signup = async(req,res) => {
    try{
       await UserModel.create(req.body)
      res.status(200).json({message:"User created successfully"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}

const login =async(req,res) =>{
    try{
        const {email, password} = req.body
        const user = await UserModel.findOne({email: email})
        // console.log(user)

        if(!user)
            return res.status(404).json({message:"User doesn't exist"})

        const isLogin = await bcrypt.compare(password, user.password)
        // console.log(isLogin)

        if(!isLogin)
            return res.status(401).json({message: "Incorrect password"})

        res.status(200).json({message:"Login successful"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}

module.exports = {
    signup,
    login
}
