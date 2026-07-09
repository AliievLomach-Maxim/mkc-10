import { createSelector, createSlice } from '@reduxjs/toolkit'
import { getAllTasksThunk, getSingleTaskThunk } from './taskOps'
import { selectFilterText } from '../filter/filterSlice'

const taskSlice = createSlice({
  name: 'task',
  initialState: {
    items: [],
    isLoading: false,
    isError: false,
    errorMess: '',
    a: '',
    b: '',
  },
  reducers: {
    someAction: () => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllTasksThunk.fulfilled, (state, { payload }) => {
        // state.isLoading = false
        state.items = payload
      })
      .addCase(getSingleTaskThunk.fulfilled, (state) => {
        // state.isLoading = false
        state.items = []
      })
      .addMatcher(
        // ({ type }) => {
        //   console.log('type', type)
        //   if (type.endsWith('pending')) {
        //     return true
        //   }
        //   return false
        // },
        ({ type }) => type.endsWith('pending'),
        (state) => {
          state.isLoading = true
          state.isError = false
        },
      )
      .addMatcher(
        ({ type }) => type.endsWith('rejected'),
        (state) => {
          state.isLoading = false
          state.isError = true
        },
      )
      .addMatcher(
        ({ type }) => type.endsWith('fulfilled'),
        (state) => {
          state.isLoading = false
        },
      )
      .addMatcher((action) => {
        console.log('action', action)
      })
  },
})
// const taskSlice = createSlice({
//   name: 'task',
//   initialState: {
//     items: [],
//     isLoading: false,
//     isError: false,
//     errorMess: '',
//     a: '',
//     b: '',
//   },
//   reducers: {
//     someAction: () => {},
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(getAllTasksThunk.pending, (state) => {
//         state.isLoading = true
//         state.isError = false
//       })
//       .addCase(getAllTasksThunk.fulfilled, (state, { payload }) => {
//         state.isLoading = false
//         state.items = payload
//       })
//       .addCase(getAllTasksThunk.rejected, (state) => {
//         state.isLoading = false
//         state.isError = true
//       })
//       .addCase(getSingleTaskThunk.pending, (state) => {
//         state.isLoading = true
//         state.isError = false
//       })
//       .addCase(getSingleTaskThunk.fulfilled, (state) => {
//         state.isLoading = false
//       })
//       // isError > true/false >>>
//       .addCase(getSingleTaskThunk.rejected, (state) => {
//         state.isLoading = false
//         state.isError = true
//       })

//     // error mess from API >>>
//     // .addCase(getSingleTaskThunk.rejected, (state, { payload }) => {
//     //   state.isLoading = false
//     //   state.isError = true
//     //   state.errorMess = payload.response.data
//     //   // state.errorMess = payload.response.data.......>>>>
//     // })
//     // default mess from http >>> like 404,500,401 etc... >>>
//     // .addCase(getSingleTaskThunk.rejected, (state, { error }) => {
//     //   state.isLoading = false
//     //   state.isError = true
//     //   state.errorMess = error.message
//     // })
//   },
// })

export const taskReducer = taskSlice.reducer
// export const {someAction} = taskSlice.actions

export const selectTasks = (state) => state.tasks.items
export const selectIsLoadingTasks = (state) => state.tasks.isLoading
export const selectIsErrorTasks = (state) => state.tasks.isError

// export const selectFilteredTasks = (state) => {
//   console.log('selectFilteredTasks')
//   const tasks = selectTasks(state)
//   const filterText = selectFilterText(state)
//   const filteredTasks = tasks.filter((el) =>
//     el.text.toLowerCase().includes(filterText.toLowerCase()),
//   )
//   return filteredTasks
// }

export const selectFilteredTasks = createSelector(
  [selectTasks, selectFilterText],
  (tasks, filterText) => {
    console.log('selectFilteredTasks')
    const filteredTasks = tasks.filter((el) =>
      el.text.toLowerCase().includes(filterText.toLowerCase()),
    )
    return filteredTasks
  },
)
