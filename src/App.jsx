import { useState } from 'react' 
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import Filters from '../components/Filters'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
    const [todos, setTodos] = useLocalStorage('todos', []) 
    const [filter, setFilter] = useState('all') 

    function addTodo(text) {
        setTodos((prev) => [...prev, { id: crypto.randomUUID(), text, done: false }]) 
    }

    function toggleTodo(id) {
        setTodos((prev) => 
            prev.map((t) => (t.id === id ? {...t, done: !t.done } : t)) 
        )
    }

    function deleteTodo(id) { 
        setTodos((prev) => prev.filter((t) => t.id !== id)) 
    }

    function clearDone() {
        setTodos((prev) => prev.filter((t) => !t.done)) 
    }

    // derived on every render
    const visible = todos.filter((t) => {
        if (filter === 'active') return !t.done 
        if (filter === 'done') return t.done 
        return true
    })
    const remaining = todos.filter((t) => !t.done).length 
    
    return (
        <main className="app">
            <h1>To-do</h1> 
            <TodoForm onAdd={addTodo} />
            <Filters current={filter} onChange={setFilter} />  
            <TodoList todos={visible} onToggle={toggleTodo} onDelete={deleteTodo} /> 
            <footer> 
                <span>{remaining} left</span> 
                <button onClick={clearDone}>Clear completed</button>
            </footer>
        </main>
    )
}