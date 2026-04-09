import { NextRequest, NextResponse } from "next/server"
import { User } from "../../../models/user"
// import { error } from "node:console"
import bcrypt from "bcrypt"
import { connectDB } from "../../../helper/db"
import jwt from 'jsonwebtoken';




export  async function POST(request){
    try {
        await connectDB() 
        const {email,password}=await request.json()
        const user= await User.findOne({
            email:email
        })
        if (user==null){
            throw new Error("user not found !!!")
        }
        const matched=await bcrypt.compare(password, user.password)
        if(!matched){
            throw new Error("password not matched")
        }
        const token= jwt.sign({
            _id:user._id,
            name:user.name
        },process.env.JWT_KEY)
         
        const response= NextResponse.json({
            message:"success !!!",
            success:true,
            user:user
        })
        response.cookies.set("authToken",token,{
            expires:new Date(Date.now()+2*24*60*60*1000),
            httpOnly:true,
            secure:true,
            path:"/"
        })
        
        console.log(user)
        return response
        
    } catch (error) {
        console.log(error)
        return NextResponse.json({
            message:error.message,
            success:false
        },{
            status:500
        })
        
    }

}