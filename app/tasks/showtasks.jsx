"use client"
import React, { useEffect, useState, useContext } from 'react'
import { getTasksofusers } from '../../services/taskservices'
import UserContext from '../api/context/userContext'
import TaskCard from './Tasks'
import { deleteTask } from '../../services/taskservices'
import { toast } from 'react-toastify'

const Showtasks = () => {
    const [tasks, settasks] = useState([])
    const context = useContext(UserContext)
    const [isLoading, setIsLoading] = useState(true)

    async function loadtasks(userid) {
        setIsLoading(true)
        try {
            const fetchedTasks = await getTasksofusers(userid)
            settasks(fetchedTasks || []) 
            console.log(fetchedTasks)
        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if(context?.user?._id) {
            loadtasks(context.user._id)
        } else {
            setIsLoading(false)
        }
    }, [context?.user])
    async function deletetaskParent(taskId){
        try {
            const result=await deleteTask(taskId)
            console.log(result)
           const newtask=  tasks.filter((task)=>task._id!==taskId)
           settasks(newtask)
            toast.success("Task deleted successfully",{
                position:"top-center"
            })
            
        } catch (error) {
            console.log(error)
            toast.error("Error deleting task",{
                position:"top-center"
            })
            
        }

        
    }

    return (
        <div className='container mx-auto p-4 max-w-5xl mt-10 min-h-screen'>
            {/* Header Section */}
            <div className='mb-8 border-b border-gray-800 pb-6'>
                <h1 className='text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2'>
                    Your Tasks
                </h1>
                <p className="text-gray-400 text-lg">
                    Manage and organize your daily work. You have <span className="text-white font-bold">{tasks.filter(t => t.status !== 'completed').length}</span> tasks pending.
                </p>
            </div>
            
            {/* Tasks Section */}
            {isLoading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
            ) : tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-gray-900/40 rounded-2xl border border-gray-800 border-dashed">
                    <svg  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 mb-4 text-gray-500 animate-pulse">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                    </svg>
                    <p className="text-xl font-medium tracking-wide">No tasks found</p>
                    <p className="text-sm mt-2 text-gray-500">Create a task to get started and boost your productivity!</p>
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {tasks.map((task) => (
                        <TaskCard task={task} key={task._id} 
                        deletetaskParent={deletetaskParent} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Showtasks