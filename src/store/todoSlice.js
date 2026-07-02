import { createSlice } from '@reduxjs/toolkit'
import dataJson from '../todos.json'

const todoSlice = createSlice({
  name: 'todo',
  initialState: { items: dataJson },
  reducers: {
    addTodo: (state, { payload }) => {
      state.items.push(payload)
    },
    changeStatus: (state, { payload }) => {
      state.items = state.items.map((el) =>
        el.id === payload ? { ...el, completed: !el.completed } : el,
      )
    },
    removeTodo: (state, { payload }) => {
      state.items = state.items.filter((el) => el.id !== payload)
    },
  },
})

export const todoReducer = todoSlice.reducer

export const { addTodo, changeStatus, removeTodo } = todoSlice.actions
