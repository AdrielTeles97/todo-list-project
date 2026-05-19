import { useState } from 'react';
import './App.css'
import Todo from './components/Todo';
import TodoForm from './components/TodoForm';
import todo from "./data/todo";
import Search from './components/Search';
import Filter from './components/Filter';

function App() {
    const [todos, setTodos] = useState(todo);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [sort, setSort] = useState("Asc");

    const addTodo = (title, category) => {
        const newTodo = [
            ...todos,
            {
                id: todos.length + 1,
                title,
                category,
                isCompleted: false
            },
        ];
        setTodos(newTodo);
    }

    const removeTodo = (id) => {
        const newTodos = [...todos];
        const filteredTodos = newTodos.filter(todo => todo.id !== id ? todo : null);
        setTodos(filteredTodos);
    }

    const completedTodo = (id) => {
        const newTodos = [...todos];
        newTodos.map((todo) => todo.id === id ? todo.isCompleted = !todo.isCompleted : todo);
        setTodos(newTodos);
    }

  return (
    <div className='todo-container'>
        <div className='todo-app'>
            <h1>Lista de tarefas</h1>
            <Search search={search} setSearch={setSearch} />
            <Filter filter={filter} setFilter={setFilter} setSort={setSort} />
            <Todo todo={todos} removeTodo={removeTodo} completedTodo={completedTodo} search={search} filter={filter} sort={sort} />    
            <TodoForm addTodo={addTodo} />
        </div>      
    </div>
  )
}

export default App
