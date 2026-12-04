function TaskInput({ taskText, setTaskText }) {
  return (
    <input
      type="text"
      placeholder="Add a new task..."
      value={taskText}
      onChange={(event) => setTaskText(event.target.value)}
    />
  )
}

export default TaskInput