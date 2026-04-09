import { NextResponse } from "next/server";
import { connectDB } from "@/helper/db";

export async function POST(request){
    await connectDB()
    const response = NextResponse.json({
        message:"Logout success",
        success:true
    })
    response.cookies.set("authToken", "", {
        expires: new Date(0),
        path:"/",
       
    });
    return response;

} 