import { useState, type FormEvent } from 'react'

type Props = {
  onAdd: (text: string) => void
}

const TaskInput = ({ onAdd }: Props) => {
  const [text, setText] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="タスクを入力..."
      />
      <button type="submit" className="add-button" disabled={!text.trim()}>
        追加
      </button>
    </form>
  )
}

export default TaskInput
