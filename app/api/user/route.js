import { NextResponse } from "next/server";
import { connectDB } from "../../../helper/db";
import bcrypt from "bcrypt";
// import { request } from "node:http";
import { User } from "../../../models/user";
export async function GET(request){
    await connectDB()
    let users=[];
    try {
        users= await User.find()
        return NextResponse.json(users)
        
    } catch (error) {
        console.log(error)
        return NextResponse.json({
            massage:"faild to get users",

            success:false
        })
        
    }}
   
export  async function POST(request){
    await connectDB()


    //fetch user details from request 
    // const {name,email,password,about} =await request.json()
    const body =await request.json()
    const {name,email,password,about}=body;

    const user=new User({
        name, 
        email,
        password,
        about

    })
   try {
    user.password= await bcrypt.hash(user.password,10)
     const createdUser=await user.save()
     const response = NextResponse.json(createdUser,{
        status:201,
    })
    return response;

   } catch (error) {
    console.log("something went wrong!!!")
    console.log(error)
    return NextResponse.json({
        massage:"faild to crate user !!!",
        status:false
        
    })
    
   }

}
