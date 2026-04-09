// import { connectDB } from "../helper/db";
import { httpAxios } from "../helper/httpHelper";

 export  async function addtask(task){
   //  await connectDB()
    const result=await httpAxios
    .post("/api/tasks",task)
    .then((response)=>response.data)
    return result;
 }
 export async function getTasksofusers(userId){
    const result=await httpAxios
    .get(`/api/user/${userId}/tasks`)
    .then((response)=>response.data)
    return result;
 }  
 export async function deleteTask(taskId){
    const result=await httpAxios
    .delete(`/api/tasks/${taskId}`)
    .then((response)=>response.data)
    return result;
 }  