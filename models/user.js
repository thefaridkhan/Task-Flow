import mongoose, { Schema } from "mongoose";
// import { unique } from "next/dist/build/utils";
// import { profile } from "node:console";
// import { type } from "node:os";
const userschema=new Schema({
    name:String,
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    about:String,
    // address:{
    //     city:String,
    //     state:String,
    //     country:String,

    // }

});
// export const User= 
//     mongoose.models.user ||mongoose.modelel("User",userschema)
export const User =
  mongoose.models.User || mongoose.model("User", userschema);