import { counterReducer } from './counterSlice'
import { langReducer } from './lngSlice'
import { configureStore } from '@reduxjs/toolkit'
import { todoReducer } from './todoSlice'
import { taskReducer } from './task/taskSlice'
import { homeReducer } from './home/homeSlice'
import { filterReducer } from './filter/filterSlice'
import { rootReducer } from './root/rootSlice'

const reducer = {
  counter: counterReducer,
  lng: langReducer,
  todo: todoReducer,
  tasks: taskReducer,
  home: homeReducer,
  filter: filterReducer,
  root: rootReducer,
}

/** for local storage >>> */
// const persistMiddleware = createListenerMiddleware()

// persistMiddleware.startListening({
//   predicate: () => true,
//   effect: (_, api) => {
//     localStorage.setItem('todo', JSON.stringify(api.getState().todo))
//   },
// })

// const localStorageTodos = localStorage.getItem('todo')
// const preloadedState = { ...rootReducer, todo: JSON.parse(localStorageTodos) }

/** <<< for local storage */

// export const store = configureStore({
//   reducer: rootReducer,
//   /** for local storage >>> */
//   middleware: (gdm) => gdm().prepend(persistMiddleware.middleware),
//   preloadedState: localStorageTodos ? preloadedState : undefined,
//   /** <<< for local storage */
// })

export const store = configureStore({
  reducer,
})
