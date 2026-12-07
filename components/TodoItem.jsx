export default function TodoItem({ todo, onToggle, onDelete }) {
    return (
        <li className={todo.done ? 'todo done' : 'todo'}> 
            <label>
                <input 
                    type="checkbox"
                    checked={todo.done} 
                    onChange={() => onToggle(todo.id)} 
                />
                <span>{todo.text}</span> 
            </label>
            <button
                onClick={() => onDelete(todo.id)} 
                aria-label={`Delete ${todo.text}`}
            > 
                x
            </button>
        </li>
    )
}