    import React, { useState } from 'react';
    import { useDispatch } from 'react-redux';
    import { addTodo} from '../features/toodoSlice';

    function AddTodo() {
    const [input, setInput] = useState('');
    const[priority,setPriority]=useState('High'); 
    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
    dispatch(addTodo({ text: input.trim(), priority }));
    setInput('');
    setPriority('High');
  }
};

    return (
        <form onSubmit={addTodoHandler} className="flex gap-2 mb-6">
        <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border rounded px-2 py-2 focus:ring-2 focus:ring-blue-500"
          >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer"
        >
            Add
        </button>
        </form>
    );
    }

    export default AddTodo;
