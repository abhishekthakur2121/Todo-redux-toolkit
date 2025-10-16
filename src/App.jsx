import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  const todos = useSelector((state) => state.todo.todos);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Todo App</h1>
        <AddTodo />
        <Todos />
      </div>
    </div>
  );
}

export default App;
