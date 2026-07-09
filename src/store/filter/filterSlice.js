import { createSlice } from '@reduxjs/toolkit'

const filterSlice = createSlice({
  name: 'filter',
  initialState: {
    text: '',
  },
  reducers: {
    changeText: (state, { payload }) => {
      state.text = payload
    },
  },
})

export const filterReducer = filterSlice.reducer
export const { changeText } = filterSlice.actions

export const selectFilterText = (state) => state.filter.text
