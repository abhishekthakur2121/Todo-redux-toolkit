import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  const todos = useSelector((state) => state.todo.todos);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div
      className={`relative ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      } min-h-screen p-4 transition-colors duration-300`}
    >
 
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-4 left-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="max-w-2xl mx-auto">
        <h1
          className={`text-3xl font-bold text-center mb-8 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          Todo App
        </h1>

        <div className="bg-white p-4 rounded-lg shadow text-black">
          <AddTodo />
          <Todos />
        </div>
      </div>
    </div>
  );
}

export default App;
