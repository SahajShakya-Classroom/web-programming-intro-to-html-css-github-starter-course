import { useState } from 'react'
import './App.css'

const PRIORITIES = ['low', 'medium', 'high']

function App() {
  const [tasks, setTasks] = useState([])
  const [inputText, setInputText] = useState('')
  const [inputPriority, setInputPriority] = useState('medium')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  function addTask(e) {
    e.preventDefault()
    if (inputText.trim() === '') return
    setTasks([
      ...tasks,
      { id: Date.now(), text: inputText.trim(), priority: inputPriority, done: false },
    ])
    setInputText('')
    setInputPriority('medium')
  }

  function toggleDone(id) {
    setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id))
  }

  function startEdit(task) {
    setEditId(task.id)
    setEditText(task.text)
  }

  function saveEdit(id) {
    if (editText.trim() === '') return
    setTasks(tasks.map(t => (t.id === id ? { ...t, text: editText.trim() } : t)))
    setEditId(null)
    setEditText('')
  }

  function cancelEdit() {
    setEditId(null)
    setEditText('')
  }

  const todo = tasks.filter(t => !t.done)
  const done = tasks.filter(t => t.done)

  return (
    <div className="page">
      <header className="header">
        <h1>Task Board</h1>
        <p className="subtitle">Lab 4 &mdash; CRUD with React useState</p>
      </header>

      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          className="text-input"
          placeholder="What needs to be done?"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
        />
        <div className="priority-group">
          {PRIORITIES.map(p => (
            <label key={p} className={`priority-label priority-${p} ${inputPriority === p ? 'selected' : ''}`}>
              <input
                type="radio"
                name="priority"
                value={p}
                checked={inputPriority === p}
                onChange={() => setInputPriority(p)}
              />
              {p}
            </label>
          ))}
        </div>
        <button type="submit" className="add-btn">+ Add Task</button>
      </form>

      <div className="board">
        <div className="column">
          <div className="col-header todo-header">
            <span>TO DO</span>
            <span className="badge">{todo.length}</span>
          </div>
          {todo.length === 0 && <p className="empty">No tasks yet!</p>}
          {todo.map(task => (
            <div key={task.id} className="card">
              <span className={`tag tag-${task.priority}`}>{task.priority}</span>
              {editId === task.id ? (
                <div className="edit-row">
                  <input
                    className="edit-input"
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') saveEdit(task.id)
                      if (e.key === 'Escape') cancelEdit()
                    }}
                    autoFocus
                  />
                  <button className="icon-btn save-btn" onClick={() => saveEdit(task.id)} title="Save">&#10003;</button>
                  <button className="icon-btn cancel-btn" onClick={cancelEdit} title="Cancel">&#10005;</button>
                </div>
              ) : (
                <span className="task-text">{task.text}</span>
              )}
              <div className="card-actions">
                <button className="icon-btn done-btn" onClick={() => toggleDone(task.id)} title="Mark done">&#10003;</button>
                {editId !== task.id && (
                  <button className="icon-btn edit-btn" onClick={() => startEdit(task)} title="Edit">&#9998;</button>
                )}
                <button className="icon-btn del-btn" onClick={() => deleteTask(task.id)} title="Delete">&#128465;</button>
              </div>
            </div>
          ))}
        </div>

        <div className="column">
          <div className="col-header done-header">
            <span>DONE</span>
            <span className="badge">{done.length}</span>
          </div>
          {done.length === 0 && <p className="empty">Nothing done yet.</p>}
          {done.map(task => (
            <div key={task.id} className="card card-done">
              <span className={`tag tag-${task.priority}`}>{task.priority}</span>
              <span className="task-text">{task.text}</span>
              <div className="card-actions">
                <button className="icon-btn undo-btn" onClick={() => toggleDone(task.id)} title="Move back">&#8630;</button>
                <button className="icon-btn del-btn" onClick={() => deleteTask(task.id)} title="Delete">&#128465;</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
