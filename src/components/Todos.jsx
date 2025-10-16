import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, toggleTodo, editTodo } from '../features/toodoSlice';
import { setPriority } from '../features/toodoSlice';

function Todos() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const[sortByPriority,setSortByPriority]=useState('false');
  const priorityOrder = { High: 3, Medium: 2, Low: 1 };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'completed') return todo.completed;
     console.log("todo is cpmpleted",todo.completed)
    if (filter === 'uncompleted') return !todo.completed;
    return true;
  }).filter((todo) =>
   todo.text.toLowerCase().includes(searchTerm.toLowerCase()))

   let displayedTodos = [...filteredTodos];
      console.log(displayedTodos)
   if (sortByPriority) {
     displayedTodos.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
}

  return (
    <div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search ..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
       </div>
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
       <div className="flex justify-end mb-4">
       <button 
        onClick={() => setSortByPriority(!sortByPriority)}
        className={`px-3 py-1 rounded ${
        sortByPriority ? 'bg-blue-400 text-white' : 'bg-gray-200 text-gray-700 cursor-pointer'
    }`}
   >
   {sortByPriority ? 'Sorted' : 'SortBy'}
   </button>
   </div>


  
      <div className="space-y-2">
        {filteredTodos.length > 0 ? (
          displayedTodos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between p-3 border rounded ${
                todo.completed ? 'bg-gray-100' : 'bg-white'
              }`}
            >
              <div className="flex items-center space-x-2 flex-1">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                  className="w-4 h-4"
                />

                {editingId === todo.id ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (editText.trim() !== '') {
                        dispatch(editTodo({ id: todo.id, newText: editText }));
                        setEditingId(null);
                      }
                    }}
                    className="flex flex-1 gap-2"
                  >
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1 px-2 py-1 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="px-2 py-1 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <span>
                  
                   {todo.text}
                  </span>
                 
                  
                )}
               <span className="flex-1 text-right pr-4 italic text-gray-600">
                 {todo.priority}
               </span>
              </div>

              {editingId !== todo.id && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(todo.id);
                      setEditText(todo.text);
                    }}
                    className="text-blue-500 hover:text-blue-700 font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                  >
                    X
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">
            {filter === 'all'
              ? 'No todos available'
              : filter === 'completed'
              ? 'No completed todos'
              : 'No active todos'}
          </p>
        )}
      </div>
    </div>
  );
}

export default Todos;
