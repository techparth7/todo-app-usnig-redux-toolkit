import { useSelector, useDispatch } from "react-redux";
import { removeTodo, done } from "../features/todo/todoSlice";

function TodoList({ addon }) {
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  return (
    <div className="bg-gray-900 w-full max-w-2xl p-4 rounded-xl shadow-lg gap-3">
      {todos &&
        todos.map((todo) => (
          <div
            key={todo.id}
            className="flex justify-between items-center bg-white p-4 my-3 rounded-lg shadow"
          >
            <div
              className={`text-gray-700 ${
                todo.completed ? "line-through text-gray-400" : ""
              } overflow-hidden`}
            >
              {todo.text}
            </div>
            <div className="flex gap-2">
              <button
                className="bg-red-600 px-3 py-2 rounded-lg text-white hover:cursor-pointer hover:bg-red-500 transition"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                remove
              </button>
              <button
                 className="bg-blue-600 px-3 py-2 rounded-lg text-white hover:cursor-pointer hover:bg-blue-500 transition"
                onClick={() => addon(todo.text, todo.id)}
              >
                Edit
              </button>
              <button
                className="bg-green-600 px-3 py-2 rounded-lg text-white hover:cursor-pointer hover:bg-green-500 transition"
                onClick={() => dispatch(done(todo.id))}
              >
                Done
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}

export default TodoList;
