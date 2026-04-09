import { NextResponse } from "next/server";
import { Task } from "../../../models/task";
import { connectDB } from "../../../helper/db";
import { getResponseMessage } from "../../../helper/resposnceMessage";
import jwt from "jsonwebtoken";

export async function GET(request) {
    await connectDB()
    try {
        const tasks = await Task.find()
        return NextResponse.json(tasks)
    } catch (error) {
        console.log(error)
        return getResponseMessage("error in getting data",404,false)        
    }
    
}
export async function POST(request) {
    await connectDB()
    const {title ,content,userid}=await request.json();
      
            
     const authToken = request.cookies.get("authToken")?.value;
    //  console.log(authToken);
            
     const data = jwt.verify(authToken, process.env.JWT_KEY);
     console.log(data._id);

    try {
        const task=new Task({
            title,
            content,
            userid:data._id
        });
       const createdTask= await task.save()
       return NextResponse.json({
        status:201
       })
    } catch (error) {
        console.log(error)
        return NextResponse.json({
            message:"faild to create tasks",

            success:false
        })
        
    }
    
}
export async function PUT(params) {
    
}
export async function DELETE(params) {
    
}