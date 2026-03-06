import { useDispatch } from "react-redux"
import { addTodo, editTodo } from "../features/todo/todoSlice"
import { useEffect, useState } from "react"

function InputTodo({ setText, setId }) {
    const [todo, setTodo] = useState("");
    const [todoId, setTodoId] = useState("");

    const dispatch = useDispatch()

    useEffect(()=>{
        setTodo(setText);
        setTodoId(setId);
    }, [setText, setId])

    const submitTodo = ()=>{
        if(todo.length > 1){
            dispatch(addTodo(todo));
            setTodo("");
        }
    }
    
    const handelEdit = ()=>{
        dispatch(editTodo({ id: todoId, text: todo }));
        setTodo("");
        setTodoId("");
    }

  return (
    <div className="bg-gray-800 w-full max-w-2xl p-4 rounded-xl shadow-lg flex gap-3">
        <input
        value={todo}
        type="text" 
        placeholder='Enter your work'
        className="flex-1 p-3 bg-white rounded-lg text-gray-700 overflow-hidden"
        onChange={(e)=> setTodo(e.target.value)}
        />
        <button
        className="bg-green-600 px-5 py-3 rounded-lg hover:bg-green-500 hover:cursor-pointer transition disabled:opacity-50 "
        onClick={submitTodo}
        disabled={todoId ? true : false}
        >Add todo</button>
        {todoId && (<button
        className="bg-blue-600 px-5 py-3 rounded-lg hover:cursor-pointer hover:bg-blue-500 transition"
        onClick={handelEdit}
        >Submit</button>)}
    </div>
  )
}

export default InputTodo