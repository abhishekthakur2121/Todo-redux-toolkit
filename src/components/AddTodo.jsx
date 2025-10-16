    import React, { useState } from 'react';
    import { useDispatch } from 'react-redux';
    import { addTodo } from '../features/toodoSlice';

    function AddTodo() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const addTodoHandler = (e) => {
        e.preventDefault();
        if (input.trim() !== '') {
        dispatch(addTodo(input));
        setInput('');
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
