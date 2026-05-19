const Todo = ({ todo, removeTodo, completedTodo, search, filter, sort }) => {
    return (
        <>
            {todo
            .filter((todo) => filter === "All" ? true : filter === "Completed" ? todo.isCompleted : !todo.isCompleted)
            .filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()))
            .sort((a, b) => sort === "Asc" ? a.title.localeCompare(b.text) : b.title.localeCompare(a.text))
            .map(tarefa => (
                <div className="todo" key={tarefa.id} style={{ textDecoration: tarefa.isCompleted ? "line-through" : "" }}>
                    <div className="todo-content">
                        <div>
                            <p>{tarefa.title}</p>
                            <p className="category">({tarefa.category})</p>
                        </div>
                        <div className="todo-action">
                            <button onClick={() => completedTodo(tarefa.id)}>Finalizado</button>
                            <button onClick={() => removeTodo(tarefa.id)} className="btn-delete">X</button>
                        </div>
                    </div>
                </div>
            ))}   
        </>
    );
};

export default Todo;
