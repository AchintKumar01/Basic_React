import { createSlice, nanoid } from "@reduxjs/toolkit";
// nanoid generates unique ids

const initialState = {
  todos: [
    {
      id: nanoid(),
      text: "Hello World"
    }
  ],
};

export const todoSlice = createSlice({
  name: "todo", 
  // name, initialState, reducers are must to make a slice

  initialState,

  reducers: {

    // ✅ whenever we use addTodo we get access to state and action
    // state → current data
    // action → value sent from dispatch

    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),          // ⭐ id is created ONLY ONCE
        text: action.payload,  // ✅ payload is the value we pass from dispatch
      };

      // ⭐ Redux Toolkit allows mutation (because of Immer)
      state.todos.push(todo);
    },

    // ✅ we pass id from component
    // action.payload = id

    removeTodo: (state, action) => {
      // ⭐ filter returns only todos that do NOT match the id
      state.todos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
    },

    // ✅ edit todo without changing id
    updateTodo: (state, action) => {

      // ⭐ payload contains id + updated text
      const { id, text } = action.payload;

      // ✅ find the todo whose id matches
      const todo = state.todos.find(
        (todo) => todo.id === id
      );

      // ⭐ only text is updated — id remains same
      if (todo) {
        todo.text = text;
      }
    },
  },
});

// ✅ exporting actions
export const { addTodo, removeTodo, updateTodo } =
  todoSlice.actions;

// ✅ exporting reducer for store
export default todoSlice.reducer;

// ⭐ in redux-toolkit we write function definition and logic together
// ⭐ unlike context api where logic and declaration are separated
