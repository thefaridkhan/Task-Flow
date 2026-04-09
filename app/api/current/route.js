import jwt from "jsonwebtoken";
import { User } from "../../../models/user";
import { NextResponse } from "next/server";
import { connectDB } from "../../../helper/db"; 

export async function GET(request) {
    try {
        await connectDB(); 
        
        const authToken = request.cookies.get("authToken")?.value;
        console.log(authToken);
        
        const data = jwt.verify(authToken, process.env.JWT_KEY);
        console.log(data);
        
        const user = await User.findById(data._id).select("-password");
        
        return NextResponse.json(user);
        
    } catch (error) { 
        console.log(error);
        return NextResponse.json({
            message: "Failed to get current user!",
            error: error.message
        }, { status: 401 });  
    }
}
