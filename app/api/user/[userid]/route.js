import { NextResponse } from "next/server";
import { User } from "../../../../models/user";
import { connectDB } from "../../../../helper/db";

export async function GET(request, { params }) {
    try {
        await connectDB();
        const { userid } =await params;
        const user = await User.findById(userid).select("-password");
        if (!user) {
            return NextResponse.json({
                message: "User not found",
                success: false
            }, { status: 404 });
        }
        return NextResponse.json(user);
    } catch (error) {
        console.error("Error in GET request:", error);
        return NextResponse.json({
            message: "Internal Server Error",
            success: false
        }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        await connectDB();
        const { userid } = await params;
        const result = await User.deleteOne({ _id: userid });
        if (result.deletedCount === 0) {
            return NextResponse.json({
                message: "User not found",
                success: false
            }, { status: 404 });
        }
        return NextResponse.json({
            message: "User deleted successfully",
            success: true
        });
    } catch (error) {
        console.error("Error in DELETE request:", error);
        return NextResponse.json({
            message: "Error in deleting user",
            success: false
        }, { status: 500 });
    }
}

export async function PUT(request , {params}){
    
    await connectDB()
    const {userid}=await params;
    const {name,password,about}=await request.json()
    try {
        const user=await User.findById(userid)
        user.name=name;
        user.password=password;
        user.about=about;
        const updatedUsers=await user.save()
        return NextResponse.json(updatedUsers)



    } catch (error) {
        console.log(error);
        return NextResponse.json({
            massage:"faild to update user",
            success:false
        })
        
    }
    console.log("ID:", userid);

const user = await User.findById(userid);

console.log("USER FOUND:", user);

}
