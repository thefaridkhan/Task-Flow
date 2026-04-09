
import React from 'react'
import { addtask } from '../../services/taskservices'
import AddTask from './AddTask'
export const metadata = {
  title: "Add Task: Work Manager",
};

const Addtask = () => {
  return (
   <AddTask/>
  )
}

export default Addtask