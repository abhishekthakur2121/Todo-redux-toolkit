import { createSlice } from "@reduxjs/toolkit";

const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
const initialState = {
  todos: savedTodos
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload.text,
        completed: false, 
        priority: action.payload.priority || "Medium",
      });
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed; 
    },
       editTodo: (state, action) => {
       const { id, newText } = action.payload;
       const todo = state.todos.find((t) => t.id === id);
       if (todo) {
       todo.text = newText;
    }
    },

    setPriority: (state, action) => {
      const { id, priority } = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) {
        todo.priority = priority;
      }
    }

  }
});

export const { addTodo, removeTodo, toggleTodo,editTodo,setPriority} = todoSlice.actions;
export default todoSlice.reducer;
