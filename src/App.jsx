
import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Task from './Components/Task'
import { tasks } from './tasks'

function App() {
  
  const [allTasks,setAllTasks] = useState(tasks);

  function addNewTask(task) {
    setAllTasks([...allTasks,task])
  }

  function deleteTask(id) {
    let updatedTask = allTasks.filter(task => task.id !== id);
    setAllTasks(updatedTask);
  }

  return (
    <>
      <div className="app">
        <Header onAddTask={addNewTask}/>
        <div className="main">
          {
            allTasks.map(task => {
              return (
                <Task title={task.title} date={task.date} key={task.id} task={task} onDelete={deleteTask}/>
              );
            })
          }
        </div>
      </div>
    </>
  )
}

export default App
