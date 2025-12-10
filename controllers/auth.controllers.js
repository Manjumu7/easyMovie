import { User } from "../models/user.modules.js";
import bcrypt from "bcryptjs";


const registeruser= async(req,res )=>{
    try {
        const{fullName,username,role,email,password}=req.body;

        const hidePassword =await bcrypt.hash(password,10)

        const user=await User.create({
            fullName,
            username,
            email,
            password:hidePassword,
            role
        })
        
        return res.status(201).json({message: "user created successfully"})

    } catch (error) {
        console.log("fail to create to user",error)
        return res.status(500).json({message:"fail to create user"})

    }
}


    // to login the user
const loginUser=async (req,res)=>{
    try {
        const {username,password}=req.body;
        // cheak both details
        if(!username || !password){
            return res.status(400).json({message:"enter both details"})
        }

        const userData=await User.findOne({
            username:username   // to check if the user data is in database 
        })
        if(!userData){
            return res.status(404).json({message:"user not regiested please sign up"})
        }

        const correctPassword=await bcrypt.compare(password,userData.password)
        if(!correctPassword){
            return res.status(400).json({message:"password is wrong"})
        }

        return res.status(200).json({message:"user login succesfully"})
            
    } catch (error) {
        console.error("fail to login",error)
        return res.status(500).json({message:"fail to login"})
            
    }
}

export{
    registeruser,
    loginUser
}