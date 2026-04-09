import React from 'react'
// import { deleteTask } from '../../services/taskservices'

const Task = ({ task ,deletetaskParent}) => {
  const deletetask=(taskId)=>{
    deletetaskParent(taskId)
  }
  return (
    <div className={`shadow-lg rounded-xl p-6 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-2xl ${task?.status === 'completed' ? 'bg-green-900/40 border-green-700/50' : 'bg-gray-800/60 border-gray-700'} border text-white flex flex-col justify-between h-full`}>
      <div className='flex justify-between items-start mb-4'>
          <div className='flex-1'>
            <h1 className='text-xl font-bold mb-2 tracking-wide'>
                {task?.title}
            </h1>
            <p className='text-gray-300 mb-4 whitespace-pre-wrap leading-relaxed text-sm'>
                {task?.content}
            </p>
          </div>
          <div className='flex gap-2 ml-4'>
            <button onClick={()=>{
              deletetask(task._id)
            }} className='bg-red-500/20 hover:bg-red-500/40 text-red-400 p-2 rounded-full transition-colors' title="Delete">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
            </button>
          </div>
      </div>
      <div className='flex items-center mt-auto'>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${task?.status === 'completed' ? 'bg-green-600 text-green-100' : 'bg-blue-600/30 text-blue-300 border border-blue-500/30'}`}>
          {task?.status || 'pending'}
        </span>
      </div>
    </div>
  )
}

export default Task
