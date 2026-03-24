import { useState } from 'react'

function TaskManager() {

  const [taskList, setTaskList] = useState<{text: string, done: boolean}[]>([])
  const [inputVal, setInputVal] = useState('')

  function addTask() {
    if (inputVal.trim() === '') return
    setTaskList([...taskList, { text: inputVal, done: false }])
    setInputVal('')
  }

  function toggleTask(i: number) {
    const updated = [...taskList]
    updated[i].done = !updated[i].done
    setTaskList(updated)
  }

  function removeTask(i: number) {
    const updated = [...taskList]
    updated.splice(i, 1)
    setTaskList(updated)
  }

  return (
    <div>
      <h2>Task Manager</h2>

      <div className="taskInputRow">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="add a task..."
          className="taskInput"
        />
        <button onClick={addTask} className="addBtn">Add</button>
      </div>

      {taskList.length === 0 && <p className="emptyMsg">no tasks yet</p>}

      {taskList.map((task, i) => (
        <div key={i} onClick={() => toggleTask(i)} className={task.done ? 'taskBox completed' : 'taskBox'}>
          <span className="taskTxt">{task.text}</span>
          <span className="taskStatus">{task.done ? 'Completed' : 'Pending'}</span>
          <button onClick={(e) => { e.stopPropagation(); removeTask(i) }} className="deleteBtn">✕</button>
        </div>
      ))}
    </div>
  )
}

export default TaskManager