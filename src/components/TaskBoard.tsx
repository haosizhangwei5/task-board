import type { Task } from '../types/task'
import useLocalStorage from '../hooks/useLocalStorage'
import TaskInput from './TaskInput'
import TaskItem from './TaskItem'

const TaskBoard = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [])

  const addTask = (text: string) => {
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, completed: false },
    ])
  }

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const remaining = tasks.filter((t) => !t.completed).length

  return (
    <div className="board">
      <h1 className="board-title">タスクボード</h1>
      <TaskInput onAdd={addTask} />
      {tasks.length > 0 && (
        <p className="task-count">
          残り {remaining} / {tasks.length} 件
        </p>
      )}
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
      </ul>
      {tasks.length === 0 && (
        <p className="empty-message">タスクがありません。追加してください。</p>
      )}
    </div>
  )
}

export default TaskBoard
