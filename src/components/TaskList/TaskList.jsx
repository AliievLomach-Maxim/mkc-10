import { useSelector } from 'react-redux'
import { selectFilteredTasks, selectTasks } from '../../store/task/taskSlice'
import { Link } from 'react-router-dom'
import { selectFilterText } from '../../store/filter/filterSlice'
import { useMemo } from 'react'

const TaskList = () => {
  //   const tasks = useSelector(selectTasks)
  //   const filterText = useSelector(selectFilterText)

  //   const filteredTasks = tasks.filter((el) =>
  //     el.text.toLowerCase().includes(filterText.toLowerCase()),
  //   )

  //   const [task, setTask] = useState([])
  //   const [filter, setFilter] = useState([])
  //   const [a, setA] = useState([])

  //   const filteredTasks = useMemo(() => task.filter((el) => el.includes.filter), [task, filter])

  const tasks = useSelector(selectFilteredTasks)

  return (
    tasks.length > 0 && (
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link to={`/tasks/${task.id}`}>{task.text}</Link>
          </li>
        ))}
      </ul>
    )
  )
}

export default TaskList
