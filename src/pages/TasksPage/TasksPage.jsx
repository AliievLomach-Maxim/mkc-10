import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllTasksThunk } from '../../store/task/taskOps'
import { selectIsErrorTasks, selectIsLoadingTasks } from '../../store/task/taskSlice'
import TaskList from '../../components/TaskList/TaskList'
import TaskFilter from '../../components/TaskFilter/TaskFilter'

const TasksPage = () => {
  const isLoading = useSelector(selectIsLoadingTasks)
  const error = useSelector(selectIsErrorTasks)
  // const { isError: error, isLoading, tasks } = useSelector((state) => state.task)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAllTasksThunk())
  }, [dispatch])

  return (
    <div>
      {isLoading && <h1>Loading..</h1>}
      {error && <h1>Oops..</h1>}
      <TaskFilter />
      <TaskList />
    </div>
  )
}

export default TasksPage
