import { createSlice } from '@reduxjs/toolkit'

const homeSlice = createSlice({
  name: 'home',
  initialState: {
    a: 100,
    b: 10,
  },
})

export const homeReducer = homeSlice.reducer

export const selectA = (state) => state.home.a
export const selectB = (state) => state.home.b

export const selectTotal = (state) => {
  const a = selectA(state)
  const b = selectB(state)
  return a + b
}
