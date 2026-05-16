import type { Task } from '../types/task'

type Props = {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const TaskItem = ({ task, onToggle, onDelete }: Props) => (
  <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
    <input
      type="checkbox"
      className="task-checkbox"
      checked={task.completed}
      onChange={() => onToggle(task.id)}
    />
    <span className="task-text">{task.text}</span>
    <button
      className="delete-button"
      onClick={() => onDelete(task.id)}
      aria-label="タスクを削除"
    >
      削除
    </button>
  </li>
)

export default TaskItem
