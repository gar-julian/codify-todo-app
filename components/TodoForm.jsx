import { useState } from 'react' 

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState('') 

    function handleSubmit(e) { 
        e.preventDefault() // prevent full-page form submit 
        const trimmed = text.trim() 
        if (!trimmed) return // ignore empty or whitespace-only tasks
        onAdd(trimmed)
        setText('')
    }

    return (
        <form onSubmit={handleSubmit} className="todo-form"> 
            <label htmlFor='new-todo' className='visually-hidden'>New task</label> 
            <input 
                id="new-todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder='Enter a task'
            />
            <button type="submit">Add</button> 
        </form>
    )
}