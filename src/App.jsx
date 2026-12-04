import { useState } from 'react'
import Header from './components/Header'
import TaskInput from './components/TaskInput'

function App() {
  const [taskText, setTaskText] = useState('')

  return (
    <div>
      <Header />
      <TaskInput taskText={taskText} setTaskText={setTaskText} />
    </div>
  )
}

export default App