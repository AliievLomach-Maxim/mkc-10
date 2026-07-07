import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getSingleTaskThunk } from '../../store/task/taskOps'

const TaskDetailsPage = () => {
  const isError = useSelector((state) => state.tasks.isError)
  const errorMess = useSelector((state) => state.tasks.errorMess)
  const { id } = useParams()
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getSingleTaskThunk(id))
  }, [dispatch, id])

  return (
    <div>
      TaskDetailsPage
      <br />
      {isError && <h1>{errorMess}</h1>}
    </div>
  )
}

export default TaskDetailsPage
