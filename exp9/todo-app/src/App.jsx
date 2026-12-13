import { useState } from 'react'
import './App.css'

export default function App() {
  const [tasks, setTasks]=useState([
    {id:1, text:'Learn CSS', completed: true},
    {id:2, text:'Learn React', completed: false}
  ]);

  const [input, setInput]=useState('')

  const addTask = (e) =>{
    e.preventDefault();
    if(!input.trim()) return;
    setTasks([...tasks,{id:Date.now(), text:input.trim(), completed:false}]);
    setInput('');
  };

  const toggleTask = (id) =>{
    setTasks(tasks.map(task=>task.id===id?{...task, completed:!task.completed}:task));
  };
  const deleteTask = (id) =>{
    setTasks(tasks.filter(task=>task.id!==id))
  };
  return(
    <div className='container'>
      <h1>My To Do List</h1>
      <form onSubmit = {addTask}>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Enter new task"/>
        <button>Add</button>
      </form>
      
      {tasks.length===0 && <p>No tasks yet</p>}

      <ul>
        {tasks.map(task=>(
          <li key={task.id}>
            <input type="checkbox" checked={task.completed} onChange={()=>toggleTask(task.id)}/>
            <span style={{textDecoration: task.completed ? 'line-through' : 'none'}} className={task.completed ? 'completed' : ''}>{task.text}</span>
            <button onClick={()=>deleteTask(task.id)}>Delete</button>
          </li>
        )

        )}
      </ul>

    </div>
  )
}