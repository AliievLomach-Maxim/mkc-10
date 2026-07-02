import { createSlice } from '@reduxjs/toolkit'

// const initialStateCounter = {
//   value: 0,
//   value1: 0,
// }

// export const counterAction = (value) => ({
//   type: 'counter/value',
//   payload: value,
// })

// export const counterAction1 = (value) => ({
//   type: 'counter/value1',
//   payload: value,
// })

// export const counterReducer = (state = initialStateCounter, action) => {
//   switch (action.type) {
//     case 'counter/value':
//       //   return { ...state, counter: { ...state.counter, value: action.payload } }
//       return { ...state, value: action.payload }
//     case 'counter/value1':
//       return { ...state, value1: action.payload }
//     //   return { ...state, counter: { ...state.counter, value1: action.payload } }

//     default:
//       return state
//   }
// }

const counterSlice = createSlice({
  initialState: {
    value: 0,
    value1: 0,
  },
  name: 'counter',
  reducers: {
    counterAction: (state, action) => {
      // return { ...state, value: action.payload }
      // immer >>>
      state.value = action.payload
    },
    counterAction1: (state, action) => {
      // return { ...state, value1: action.payload }
      // immer >>>
      state.value1 = action.payload
    },
  },
})

// counterSlice.actions.counterAction(100)
// counterSlice.actions.counterAction1(1000)
export const counterReducer = counterSlice.reducer
export const { counterAction, counterAction1 } = counterSlice.actions
