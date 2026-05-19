import { useState } from "react"

const TodoForm = ({ addTodo }) => {
    const [tarefa, setTarefa] = useState("");
    const  [tipoTarefa, setTipoTarefa] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!tarefa || !tipoTarefa) return
        console.log(tarefa, tipoTarefa);  
        addTodo(tarefa, tipoTarefa);
        setTarefa("");
        setTipoTarefa("");
    }
  return (
    <div>
        <h2>Criar tarefa:</h2>
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Digite uma tarefa" 
                value={tarefa}
                onChange={({ target }) => setTarefa(target.value)}
            />
            <select value={tipoTarefa} onChange={({ target }) => setTipoTarefa(target.value)}>
                <option value="">Tipo de tarefa:</option>
                <option value="Pessoal">Pessoal</option>
                <option value="Trabalho">Trabalho</option>
            </select>
            <button type="submit">Criar tarefa</button>
        </form>
    </div>
  )
}

export default TodoForm