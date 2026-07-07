import { createSlice } from '@reduxjs/toolkit'
import { getAllTasksThunk, getSingleTaskThunk } from './taskOps'

const taskSlice = createSlice({
  name: 'task',
  initialState: {
    items: [],
    isLoading: false,
    isError: false,
    errorMess: '',
  },
  reducers: {
    someAction: () => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllTasksThunk.pending, (state) => {
        state.isLoading = true
        state.isError = false
      })
      .addCase(getAllTasksThunk.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.items = payload
      })
      .addCase(getAllTasksThunk.rejected, (state) => {
        state.isLoading = false
        state.isError = true
      })
      .addCase(getSingleTaskThunk.pending, (state) => {
        state.isLoading = true
        state.isError = false
        state.errorMess = ''
      })
      .addCase(getSingleTaskThunk.fulfilled, (state) => {
        state.isLoading = false
      })
      // isError > true/false >>>
      .addCase(getSingleTaskThunk.rejected, (state) => {
        state.isLoading = false
        state.isError = true
      })
    // error mess from API >>>
    // .addCase(getSingleTaskThunk.rejected, (state, { payload }) => {
    //   state.isLoading = false
    //   state.isError = true
    //   state.errorMess = payload.response.data
    //   // state.errorMess = payload.response.data.......>>>>
    // })
    // default mess from http >>> like 404,500,401 etc... >>>
    // .addCase(getSingleTaskThunk.rejected, (state, { error }) => {
    //   state.isLoading = false
    //   state.isError = true
    //   state.errorMess = error.message
    // })
  },
})

export const taskReducer = taskSlice.reducer
// export const {someAction} = taskSlice.actions
