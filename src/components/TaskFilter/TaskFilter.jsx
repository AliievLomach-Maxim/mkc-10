import { useDispatch, useSelector } from 'react-redux'
import { changeText, selectFilterText } from '../../store/filter/filterSlice'

const TaskFilter = () => {
  const filterText = useSelector(selectFilterText)
  const dispatch = useDispatch()
  return (
    <div>
      <label>
        Search by text:
        <input
          type='text'
          value={filterText}
          onChange={(e) => dispatch(changeText(e.target.value))}
        />
      </label>
    </div>
  )
}

export default TaskFilter
