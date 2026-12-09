const {Schema,model} = require("mongoose")
const bcrypt = require("bcrypt")

const userSchema =  new Schema({
    fullname:{
        type:String,
        trim:true, 
        required:true,
        lowercase:true
    },

    mobile:{
        type:String,
        trim:true,
        required:true,
    },

    email:{
        type:String,
        trim:true,
        required:true,
        match:[
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            "Please enter a valid email"
        ]
    },

    password:{
        type:String,
        trim:true,
        required:true,
    }
},{timestamps:true})

userSchema.pre('save', async function(){
   const count = await model("User").countDocuments({mobile: this.mobile})

   // Check if the mobile number already exists in the database
    if (count > 0)
        throw new Error("Mobile number already exists")
})

userSchema.pre('save', async function(){
    const count = await model("User").countDocuments({email: this.email})

    if(count > 0)
        throw new Error("Email already exists")
}) 

// Encrypt the password before saving it to the database
userSchema.pre('save', async function(){
 const encryptedPassword = await bcrypt.hash(this.password.toString(),12)
 this.password = encryptedPassword
})
const UserModel = model("User",userSchema)

module.exports = UserModel