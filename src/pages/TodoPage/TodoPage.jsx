import { useDispatch, useSelector } from 'react-redux'
import CreateTodoForm from '../../components/CreateTodoForm/CreateTodoForm'
import { changeStatus, removeTodo } from '../../store/todoSlice'

const TodoPage = () => {
  const todo = useSelector((state) => state.todo.items)

  const dispatch = useDispatch()

  const handleRemove = (id) => {
    dispatch(removeTodo(id))
  }

  const handleChangeStatus = (id) => {
    dispatch(changeStatus(id))
  }

  return (
    <div>
      <h1>TodoPage</h1>
      <br />
      <CreateTodoForm />
      <br />
      <ul>
        {todo.map((el) => (
          <li key={el.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <input
              type='checkbox'
              checked={el.completed}
              onChange={() => handleChangeStatus(el.id)}
            />
            <p>{el.todo}</p>
            <button onClick={() => handleRemove(el.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoPage
