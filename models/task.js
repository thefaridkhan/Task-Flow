import mongoose, { now } from "mongoose";

const TaskSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    addedDate:{
        type:Date,
        required:true,
        default:Date.now

    },
    status:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    },
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    

})  
export const Task=
        mongoose.models.task||mongoose.model("task",TaskSchema)