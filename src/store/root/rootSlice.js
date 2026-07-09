import { createSlice } from '@reduxjs/toolkit'

const rootSlice = createSlice({
  name: 'root',
  initialState: {
    isLoading: false,
    isError: false,
  },
  extraReducers: (builder) =>
    builder
      .addMatcher(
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
      ),
})

export const rootReducer = rootSlice.reducer
