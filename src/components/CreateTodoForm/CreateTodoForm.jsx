import { Field, Form, Formik } from 'formik'
import { useDispatch } from 'react-redux'
import { addTodo } from '../../store/todoSlice'
import { nanoid } from '@reduxjs/toolkit'

const CreateTodoForm = () => {
  const dispatch = useDispatch()

  const handleCreateTodo = (values, actions) => {
    const newTodo = {
      id: nanoid(),
      todo: values.todo,
      completed: false,
    }
    dispatch(addTodo(newTodo))
    actions.resetForm()
  }

  return (
    <Formik initialValues={{ todo: '' }} onSubmit={handleCreateTodo}>
      <Form>
        <label>
          Todo name:
          <Field name='todo' placeholder='input here...' />
        </label>
      </Form>
    </Formik>
  )
}

export default CreateTodoForm
