"use client"

// import { json } from "node:stream/consumers";
import { useState } from "react";
import { addtask } from "../../services/taskservices";
import { toast } from 'react-toastify';
import { posix } from "node:path";




const Addtask = () => {

  const [task, settask] = useState({
    title:"",
    content:"",
    status:"",
    userid:""
    })

    const  handleaddtask=async(event)=>{
      event.preventDefault()
      console.log(task)
      try {
        const result= await addtask(task)
        console.log(result)
        toast.success("Your task is  added",{
          position:"top-center"
      });
      settask({
        title:"",
        content:"",
        status:"none"
      })
        
        
      } catch (error) {
        console.log(error)  
        toast.error("Your task is not added",{
          position:"top-center"
        })      
      }



    }

  return (
    <div className="grid grid-cols-12">
      
      
      <div className="col-span-6 col-start-4 p-6 shadow-lg shadow-amber-200 rounded-2xl bg-gray-900">

        {/* Heading (Highlighted) */}
        <h1 className="text-3xl font-extrabold text-white text-center">
          Add Your Task
        </h1>

        <form action="#!" onSubmit={handleaddtask}>

          {/* Task Title */}
          <div className="mt-6">
            <label
              htmlFor="tasktitle"
              className="block text-sm font-medium mb-2 text-gray-300"
            >
              Title
            </label>

            <input
              type="text"
              id="tasktitle"
              placeholder="Enter task title..."
              className="w-full p-3 rounded-2xl bg-gray-800 text-white text-lg font-semibold
              placeholder:text-gray-400
              border border-gray-600
              focus:outline-none focus:ring-2 focus:ring-amber-400
              focus:border-transparent transition"
              name="tasktitle"
              onChange={(event)=>{
                settask({
                  ...task,
                  title:event.target.value,

                })

              }}
              value={task.title}
            />
          </div>

          {/* Content */}
          <div className="mt-4">
            <label
              htmlFor="taskcontent"
              className="block text-sm font-medium mb-2 text-gray-300"
            >
              Content
            </label>

            <textarea
              id="taskcontent"
              rows={5}
              placeholder="Write your task here..."
              className="w-full p-4 rounded-2xl bg-gray-800 text-white text-lg text-center 
              placeholder:text-gray-400 border border-gray-600 
              focus:outline-none focus:ring-2 focus:ring-amber-400 
              focus:border-transparent resize-none"
               name="taskcontent"
              onChange={(event)=>{
                settask({
                  ...task,
                  content:event.target.value,

                })

              }}
              value={task.content}
              
            />
          </div>

          {/* Task Status */}
          <div className="mt-4">
            <label
              htmlFor="taskstatus"
              className="block text-sm font-medium mb-2 text-gray-300"
            >
              Status
            </label>

            <select
              id="taskstatus"
              className="w-full p-3 rounded-2xl bg-gray-800 text-white text-base 
              border border-gray-600 
              focus:outline-none focus:ring-2 focus:ring-amber-400 
              focus:border-transparent cursor-pointer"
               name="taskstatus"
              onChange={(event)=>{
                settask({
                  ...task,
                  status:event.target.value,

                })

              }}
              value={task.status}
            >
              <option value="" disabled>
                --- Select Status ---
              </option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Button */}
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="px-6 py-2 rounded-full bg-amber-400 text-black font-semibold hover:bg-amber-300 transition"
            >
              Add Task
            </button>
          </div>
          

        </form>
      </div>
    </div>
  );
};

export default Addtask;