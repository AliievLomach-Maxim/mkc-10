import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
axios.defaults.baseURL = 'https://64689aefe99f0ba0a8286f54.mockapi.io/'

export const getAllTasksThunk = createAsyncThunk('task/getAll', async () => {
  const { data } = await axios.get('/tasks')
  return data
})

// isError > true/false >>> || default mess from http >>> like 404,500,401 etc... >>>
export const getSingleTaskThunk = createAsyncThunk('task/getSingle', async (id) => {
  const { data } = await axios.get(`/tasks/${id}`)
  return data
})
// error mess from API
// export const getSingleTaskThunk = createAsyncThunk('task/getSingle', async (id, thunkAPI) => {
//   try {
//     const { data } = await axios.get(`/tasks/${id}`)
//     return data
//   } catch (error) {
//     return thunkAPI.rejectWithValue(error)
//   }
// })
