import { useState } from 'react'
import './App.css'
import InputTodo from './components/InputTodo'
import TodoList from './components/TodoList'

function App() {
  const [editText, setEditText] = useState('');
  const [editTextId, setEditTextId] = useState('');
  
  const addInput = (task, id)=>{
    setEditText(task);
    setEditTextId(id)
  }

  return (
    <div className=" text-white flex flex-col items-center py-10">
      <h1 className="text-5xl font-bold uppercase mb-8 tracking-widest">Todo app</h1>
      <InputTodo setText ={editText} setId = {editTextId}/>
      <TodoList addon={addInput}/>
    </div>
  )
}

export default App
