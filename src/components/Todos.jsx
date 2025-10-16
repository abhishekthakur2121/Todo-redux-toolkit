import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, toggleTodo } from '../features/toodoSlice';

function Todos() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'uncompleted') return !todo.completed;
    return true;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div>
      
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded ${
            filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 cursor-pointer'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('uncompleted')}
          className={`px-3 py-1 rounded ${
            filter === 'uncompleted' ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700 cursor-pointer'
          }`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-3 py-1 rounded ${
            filter === 'completed' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 cursor-pointer'
          }`}
        >
          Completed
        </button>
      </div>


      <div className="space-y-2">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between p-3 border rounded ${
                todo.completed ? 'bg-gray-100' : 'bg-white'
              }`}
            >
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                  className="w-4 h-4"
                />
                <span
                  className={`${
                    todo.completed ? 'line-through ' : 'text-gray-800'
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">
            {filter === 'all' ? 'No todos yet' : 
             filter === 'completed' ? 'No completed todos' : 
             'No active todos'}
          </p>
        )}
      </div>
    </div>
  );
}

export default Todos;
