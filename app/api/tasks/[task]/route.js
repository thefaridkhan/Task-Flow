// import { NextResponse } from "next/server";
import { NextResponse } from "next/server";
// import { NextResponse } from "next/server"; // 👈 add this
import { Task } from "../../../../models/task";
import { getResponseMessage } from "../../../../helper/resposnceMessage";
import { connectDB } from "../../../../helper/db";

export async function GET(request,{params}){
    await connectDB()
    const {task}= await params;
    try {
        const taskData= await Task.findById(task) 
        return NextResponse.json(taskData)
    } catch (error) {
        console.log(error);
        return getResponseMessage("error in getting task",404,false)

        
    }

}



export async function PUT(request, { params }) {
    await connectDB();

    try {
        const { task } = await params;

        const { title, content, status } = await request.json();

        let taskData = await Task.findById(task);

        if (!taskData) {
            return getResponseMessage("Task not found", 404, false);
        }

        taskData.title = title;
        taskData.content = content;
        taskData.status = status;

        const updatedtask = await taskData.save();

        return NextResponse.json(updatedtask);

    } catch (error) {
        console.log(error);
        return getResponseMessage("Error updating task", 500, false);
    }
}

export async function DELETE(request, { params }) {
    await connectDB();

    try {
        const { task } = await params;

        await Task.findByIdAndDelete(task);

        return getResponseMessage("task deleted successfully !!", 200, true);

    } catch (error) {
        console.log(error);
        return getResponseMessage("error in deleting task", 500, false);
    }
}