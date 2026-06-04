const lista = document.getElementById("listaTarefas");
const contador = document.getElementById("contador");

carregarTarefas();

function adicionarTarefa(){

    const input = document.getElementById("novaTarefa");

    if(input.value.trim() === "") return;

    const tarefa = {
        texto: input.value,
        concluida: false
    };

    criarElemento(tarefa);

    salvar();

    input.value = "";
}

function criarElemento(tarefa){

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${tarefa.texto}</span>
        <div>
            <button onclick="concluir(this)">✓</button>
            <button onclick="remover(this)">X</button>
        </div>
    `;

    if(tarefa.concluida){
        li.querySelector("span").classList.add("concluida");
    }

    lista.appendChild(li);

    atualizar();
}

function remover(btn){
    btn.closest("li").remove();
    salvar();
    atualizar();
}

function concluir(btn){

    const texto = btn.closest("li").querySelector("span");

    texto.classList.toggle("concluida");

    salvar();
    atualizar();
}

function atualizar(){

    const tarefas = document.querySelectorAll("#listaTarefas li");
    const concluidas = document.querySelectorAll(".concluida");

    contador.innerText =
        tarefas.length + " tarefas";

    let porcentagem = 0;

    if(tarefas.length > 0){
        porcentagem =
        (concluidas.length / tarefas.length) * 100;
    }

    document.getElementById("barra").style.width =
        porcentagem + "%";

    document.getElementById("status").innerText =
        porcentagem.toFixed(0) + "% concluído";
}

function salvar(){

    const tarefas = [];

    document.querySelectorAll("#listaTarefas li")
    .forEach(item => {

        tarefas.push({
            texto: item.querySelector("span").innerText,
            concluida: item.querySelector("span")
                        .classList.contains("concluida")
        });

    });

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

function carregarTarefas(){

    const tarefas =
        JSON.parse(localStorage.getItem("tarefas")) || [];

    tarefas.forEach(tarefa => {
        criarElemento(tarefa);
    });

    atualizar();
}

function filtrarTarefas(){

    const filtro =
        document.getElementById("filtro").value;

    document.querySelectorAll("#listaTarefas li")
    .forEach(item => {

        const concluida =
        item.querySelector("span")
        .classList.contains("concluida");

        if(filtro === "todas"){
            item.style.display = "flex";
        }

        else if(filtro === "pendentes"){
            item.style.display =
            !concluida ? "flex" : "none";
        }

        else{
            item.style.display =
            concluida ? "flex" : "none";
        }

    });
}

function atualizarRelogio(){

    const agora = new Date();

    document.getElementById("relogio")
    .innerText =
    agora.toLocaleString("pt-BR");
}

setInterval(atualizarRelogio,1000);
atualizarRelogio();