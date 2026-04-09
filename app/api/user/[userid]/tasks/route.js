import { NextResponse } from "next/server"
import { connectDB } from "../../../../../helper/db"
import { Task } from "../../../../../models/task"
import { getResponseMessage } from "../../../../../helper/resposnceMessage"

export async function GET(request, {params}){
    await connectDB()
    const {userid}=await params
    try {
        const tasks=await Task.find({
            userid:userid
            
        })
        return NextResponse.json(tasks)

        
    } catch (error) {
        console.log(error);
        return getResponseMessage("faild to det task",404,false)
        
    }

}