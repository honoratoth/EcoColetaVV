// Recupera o usuário que fez login
const emailAtual = localStorage.getItem("usuarioAtual");

// Recupera todos os alunos cadastrados
let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

// Procura o aluno logado
let aluno = alunos.find(a => a.email === emailAtual);

// Se não encontrar o aluno, volta para o login
if (!aluno) {

    alert("Faça o login novamente.");

    window.location.href = "login.html";

}

// ===============================
// MOSTRAR DADOS DO ALUNO
// ===============================

document.getElementById("nomeAluno").innerText = aluno.nome;

document.getElementById("turmaAluno").innerText = aluno.turma;

document.getElementById("emailAluno").innerText = aluno.email;

document.getElementById("pontos").innerText = aluno.pontos;

// ===============================
// MOSTRAR HISTÓRICO
// ===============================

carregarHistorico();

function carregarHistorico() {

    const lista =
        document.getElementById("historico");

    lista.innerHTML = "";

    aluno.historico.forEach(item => {

        const li =
            document.createElement("li");

        li.innerHTML =

            "<strong>" +

            item.residuo +

            "</strong> - " +

            item.quantidade +

            " kg";

        lista.appendChild(li);

    });

}

// ===============================
// REGISTRAR COLETA
// ===============================

function registrarColeta() {

    const residuo =
        document.getElementById("residuo").value;

    const quantidade =
        Number(
            document.getElementById("quantidade").value
        );

    if (quantidade <= 0) {

        alert("Digite uma quantidade válida.");

        return;

    }

    aluno.pontos += quantidade * 10;

    aluno.historico.push({

        residuo,

        quantidade

    });

    // Atualiza o aluno dentro da lista

    const indice =
        alunos.findIndex(
            a => a.email === aluno.email
        );

    alunos[indice] = aluno;

    localStorage.setItem(

        "alunos",

        JSON.stringify(alunos)

    );

    document.getElementById("pontos").innerText =
        aluno.pontos;

    document.getElementById("quantidade").value = "";

    carregarHistorico();

}

// ===============================
// SAIR
// ===============================

function sairSistema() {

    localStorage.removeItem("usuarioAtual");

    window.location.href = "login.html";

}