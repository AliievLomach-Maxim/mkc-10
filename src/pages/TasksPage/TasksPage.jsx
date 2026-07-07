import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllTasksThunk } from '../../store/task/taskOps'
import { Link } from 'react-router-dom'

const TasksPage = () => {
  const tasks = useSelector((state) => state.tasks.items)
  const isLoading = useSelector((state) => state.tasks.isLoading)
  const error = useSelector((state) => state.tasks.isError)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAllTasksThunk())
  }, [dispatch])

  return (
    <div>
      {isLoading && <h1>Loading..</h1>}
      {error && <h1>Oops..</h1>}

      {tasks.length > 0 && (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <Link to={`/tasks/${task.id}`}>{task.text}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TasksPage
