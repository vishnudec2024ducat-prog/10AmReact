import React, { useState } from 'react'
import AppName from './AppName'
import AddTaskFrame from './AddTaskFrame'
import TaskContainer from './TaskContainer'

const NoteApp = () => {
    const [taskList, setTaskList] = useState([
      { work: "tere gHar Aunga", workDate: "12/12/2025" },
      { work: "ter gHar k samne tambu lgaunga", workDate: "12/12/2026" },
    ]);
     const [task, setTask] = useState({
       work: "",
       workDate: "",
     });
    const handleAdd = ()=>{
          setTaskList([...taskList,task])
          setTask({
            work: "",
            workDate: "",
          });
    }
    const handleDelete = (id)=>{
      const isDelete = confirm("are you sure to delete this..")
      if(isDelete){
        const afterDelete = taskList.filter((elm,ind)=>ind!=id)
            setTaskList(afterDelete)
      }
    }
  return (
    <div className="container">
      <div className="row border">
        <div className="col-10 mx-auto text-center">
          <AppName />
          <AddTaskFrame handleAdd={handleAdd} task={task} setTask={setTask} />
          <TaskContainer taskList={taskList} handleDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}

export default NoteApp