fetch("dados/dados-escola.json")

.then(resposta => resposta.json())

.then(turmas => {

    const turmaAluno =
        localStorage.getItem("turma");

    const pontosAluno =
        Number(
            localStorage.getItem("pontos")
        ) || 0;

    if (turmaAluno) {

        const turmaExistente =
            turmas.find(
                t => t.turma === turmaAluno
            );

        if (turmaExistente) {

            turmaExistente.pontos += pontosAluno;

        } else {

            turmas.push({
                turma: turmaAluno,
                pontos: pontosAluno
            });

        }

    }

    turmas.sort(
        (a, b) =>
            b.pontos - a.pontos
    );

    document.getElementById(
        "turmaCampea"
    ).innerText =
        turmas[0].turma;

    document.getElementById(
        "pontosCampeao"
    ).innerText =
        turmas[0].pontos +
        " pontos";

    const lista =
        document.getElementById(
            "listaRanking"
        );

    turmas.forEach(
        (turma, index) => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "ranking-card";

            let medalha = "🏅";

            if(index === 0)
                medalha = "🥇";

            else if(index === 1)
                medalha = "🥈";

            else if(index === 2)
                medalha = "🥉";

            card.innerHTML =

                `
                <h3>
                    ${medalha}
                    ${turma.turma}
                </h3>

                <p>
                    ${turma.pontos}
                    pontos
                </p>
                `;

            lista.appendChild(card);

        }

    );

});