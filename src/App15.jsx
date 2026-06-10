function Tarefas() {
    const tarefas = ["Estudar React", "Fazer exercicios", "Praticar código"]
    return(
        <ol>
            <li>{tarefas[0]}</li>
            <li>{tarefas[1]}</li>
            <li>{tarefas[2]}</li>
        </ol>
    )
}

export default Tarefas