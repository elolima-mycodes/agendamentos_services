
let listaDeAgendamentos = JSON.parse(localStorage.getItem('bd_agendamentos')) || [];

const inputUpload = document.getElementById('uploadJson');
const urLista = document.getElementById('listaAgendamentos');

const telaPrincipal = document.getElementById('telaPrincipal');
const telaEdicao = document.getElementById('telaEdicao');
const formEdicao = document.getElementById('formEdicao');

function salvarNoBancoLocal() {
    localStorage.setItem('bd_agendamentos', JSON.stringify(listaDeAgendamentos));
}

inputUpload.addEventListener('change', function(event) {
    const arquivo = event.target.files[0];

    if (arquivo) {
        const leitor = new FileReader();
        leitor.onload = function(e) {
            try {
                const novoAgendamento = JSON.parse(e.target.result);
                novoAgendamento.id = Date.now();
                listaDeAgendamentos.push(novoAgendamento);
                salvarNoBancoLocal();
                renderizarLista();
                inputUpload.value = '';
                alert("Agendamento importado com sucesso!");
            } catch (erro) {
                alert("Erro ao ler o arquivo JSON.");
            }
        };
        leitor.readAsText(arquivo);
    }
});

function renderizarLista() {
    urLista.innerHTML = '';
    if (listaDeAgendamentos.length ===0) {
        urLista.innerHTML = '<li style="color: #616161ff;">Nenhum agendamento carregado.</li>';
        return;
    }
    listaDeAgendamentos.forEach(agendamento => {
        const dataFormatada = agendamento.data.split('-').reverse().join('/');
        const li = document.createElement('li');
        li.style.background = "#bbbbbbff";
        li.style.margin = "10px 0";
        li.style.padding = "15px";
        li.style.borderRadius = "8px";
        li.style.borderLeft = "4px solid #151515ff";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.innerHTML = `
            <div>
                <strong>${agendamento.nome}</strong>
                <span style="color: #616161ff; font-size: 0.9em;">
                (${agendamento.servicotexto})</span><br>
                <small style="color: #3b3b3bff;"> ${dataFormatada} ${agendamento.hora}</small> </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-editar" style="cursor:pointer; background: #e5d529ff; border: none;
                    <padding: 5px 10px; border-radius: 4px;">Editar</button>
                    <button class="btn-deletar" style="cursor:pointer; background: #e52929ff; color: #ffffffff; border: none;
                    padding: 5px 10px; border-radius: 4px;">Deletar</button>
                </div>
        `;
        const btnEditar = li.querySelector('.btn-editar');
        const btnDeletar = li.querySelector('.btn-deletar');
        btnEditar.addEventListener('click', () => abrirEdicao(agendamento.id));
        btnDeletar.addEventListener('click', () => deletarAgendamento(agendamento.id));
        urLista.appendChild(li);
    });
}
function deletarAgendamento(id) {
    if(confirm("Tem certeza que deseja apagar esse agendamento?")) {
        listaDeAgendamentos = listaDeAgendamentos.filter(item => item.id !== id);
        salvarNoBancoLocal();
        renderizarLista();
    }
}

function abrirEdicao(id) {
    const agendamento = listaDeAgendamentos.find(item => item.id === id);

    if(agendamento) {
        document.getElementById('editId').value = agendamento.id;
        document.getElementById('editNome').value = agendamento.nome;
        document.getElementById('editData').value = agendamento.data;
        document.getElementById('editHora').value = agendamento.hora;

        telaPrincipal.style.display = 'none';
        telaEdicao.style.display = 'block';
    }
}

formEdicao.addEventListener('submit', function(event) {
    event.preventDefault();

    const idEditado = Number(document.getElementById('editId').value);

    listaDeAgendamentos = listaDeAgendamentos.map(item => {
        if (item.id === idEditado) {
            return {
                ...item,
                nome: document.getElementById('editNome').value,
                data: document.getElementById('editData').value,
                hora: document.getElementById('editHora').value
            };
        }
        return item;
    });

    salvarNoBancoLocal();
    renderizarLista();

    telaEdicao.style.display = 'none';
    telaPrincipal.style.display = 'block';
});

document.getElementById('btnCancelarEdicao').addEventListener('click', () => {
    telaEdicao.style.display = 'none';
    telaPrincipal.style.display = 'block';
});

renderizarLista();