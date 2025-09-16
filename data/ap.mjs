let alunos = [
  { nome: 'Lara', ra: 206, idade: 19, sexo: "F", media: 7.8, resultado: "Aprovado" },
  { nome: "Gabriela", ra: 224, idade: 20, sexo: "F", media: 9.0, resultado: "Aprovado" },
  { nome: "Caio", ra: 298, idade: 20, sexo: "M", media: 5.8, resultado: "Reprovado" },
  { nome: "Mariana", ra: 315, idade: 21, sexo: "F", media: 8.2, resultado: "Aprovado" },
  { nome: "Rafael", ra: 322, idade: 22, sexo: "M", media: 4.9, resultado: "Reprovado" },
  { nome: "Isabela", ra: 335, idade: 19, sexo: "F", media: 9.5, resultado: "Aprovado" },
  { nome: "Thiago", ra: 341, idade: 20, sexo: "M", media: 7.0, resultado: "Aprovado" },
  { nome: "Gabriel", ra: 356, idade: 21, sexo: "M", media: 5.4, resultado: "Reprovado" },
  { nome: "Pedro", ra: 367, idade: 23, sexo: "M", media: 8.8, resultado: "Aprovado" },
  { nome: "Amanda", ra: 372, idade: 20, sexo: "F", media: 6.0, resultado: "Aprovado" },
  { nome: "Bruno", ra: 385, idade: 19, sexo: "M", media: 4.5, resultado: "Reprovado" },
  { nome: "Maria Rita", ra: 391, idade: 19, sexo: "F", media: 9.2, resultado: "Aprovado" },
  { nome: "Diego", ra: 404, idade: 21, sexo: "M", media: 7.5, resultado: "Aprovado" },
  { nome: "Fernanda", ra: 120, idade: 23, sexo: "F", media: 4.5, resultado: "Reprovado" },
  { nome: "Eduardo", ra: 108, idade: 20, sexo: "M", media: 8.3, resultado: "Aprovado" },
  { nome: "Juliana", ra: 103, idade: 18, sexo: "F", media: 7.0, resultado: "Aprovado" },
  { nome: "Marcos", ra: 118, idade: 24, sexo: "M", media: 5.0, resultado: "Reprovado" },
  { nome: "Patrícia", ra: 111, idade: 22, sexo: "F", media: 9.5, resultado: "Aprovado" },
  { nome: "Lucas", ra: 115, idade: 19, sexo: "M", media: 6.0, resultado: "Aprovado" },
  { nome: "Sofia", ra: 107, idade: 21, sexo: "F", media: 3.8, resultado: "Reprovado" },
  { nome: "Rafael", ra: 119, idade: 20, sexo: "M", media: 8.7, resultado: "Aprovado" },
  { nome: "Tiago", ra: 104, idade: 23, sexo: "M", media: 6.9, resultado: "Aprovado" },
  { nome: "Beatriz", ra: 117, idade: 18, sexo: "F", media: 5.2, resultado: "Reprovado" },
  { nome: "Gabriely", ra: 112, idade: 21, sexo: "F", media: 7.4, resultado: "Aprovado" },
  { nome: "Larissa", ra: 109, idade: 20, sexo: "F", media: 9.1, resultado: "Aprovado" },
  { nome: "Ricardo", ra: 106, idade: 22, sexo: "M", media: 4.9, resultado: "Reprovado" },
  { nome: "Mariana", ra: 114, idade: 19, sexo: "F", media: 8.0, resultado: "Aprovado" },
  { nome: "Felipe", ra: 116, idade: 23, sexo: "M", media: 5.7, resultado: "Reprovado" },
  { nome: "Camila", ra: 113, idade: 20, sexo: "F", media: 6.3, resultado: "Aprovado" }
];


let ordenacaoAtual = { campo: null, direcao: 'asc' };
let alunosFiltrados = [...alunos];


document.addEventListener('DOMContentLoaded', function() {
    atualizarTabela(alunos);
    
    document.getElementById('formAluno').addEventListener('submit', function(e) {
        e.preventDefault();
        cadastrarAluno();
    });
});

// Função para cadastrar novo aluno
function cadastrarAluno() {
    const nome = document.getElementById('nome').value;
    const ra = parseInt(document.getElementById('ra').value);
    const idade = parseInt(document.getElementById('idade').value);
    const sexo = document.getElementById('sexo').value;
    const media = parseFloat(document.getElementById('media').value);
    
    
    if (alunos.some(aluno => aluno.ra === ra)) {
        alert('Já existe um aluno cadastrado com este RA!');
        return;
    }
    
    
    if (!nome || !ra || !idade || !sexo || !media) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    if (media < 0 || media > 10) {
        alert('A média deve estar entre 0 e 10!');
        return;
    }
    
    
    const resultado = media >= 6 ? 'Aprovado' : 'Reprovado';
    
    // Adicionar o novo aluno
    const novoAluno = { nome, ra, idade, sexo, media, resultado };
    alunos.push(novoAluno);
    alunosFiltrados.push(novoAluno);
    
    // Atualiza a tabela
    atualizarTabela(alunosFiltrados);
    
    // Limpa o formulário
    document.getElementById('formAluno').reset();
    
    // Mostra mensagem de sucesso
    mostrarNotificacao('Aluno cadastrado com sucesso!', 'success');
}


function mostrarNotificacao(mensagem, tipo) {
   
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao ${tipo}`;
    notificacao.textContent = mensagem;
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 4px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
    `;
    
    if (tipo === 'success') {
        notificacao.style.background = 'linear-gradient(90deg, #5c7e10, #8bc34a)';
    } else {
        notificacao.style.background = 'linear-gradient(90deg, #e74c3c, #c0392b)';
    }
    
    document.body.appendChild(notificacao);
    
   
    setTimeout(() => {
        notificacao.style.opacity = '1';
        notificacao.style.transform = 'translateX(0)';
    }, 10);
    
    
    setTimeout(() => {
        notificacao.style.opacity = '0';
        notificacao.style.transform = 'translateX(100px)';
        setTimeout(() => {
            document.body.removeChild(notificacao);
        }, 300);
    }, 3000);
}


function atualizarTabela(listaAlunos) {
    const corpoTabela = document.getElementById('corpoTabela');
    corpoTabela.innerHTML = '';
    
    
    document.querySelectorAll('th').forEach(th => {
        th.classList.remove('sorted-asc', 'sorted-desc');
    });
    
 
    if (ordenacaoAtual.campo) {
        const header = Array.from(document.querySelectorAll('th')).find(th => {
            return th.textContent.includes(ordenacaoAtual.campo.charAt(0).toUpperCase() + ordenacaoAtual.campo.slice(1)) || 
                   (ordenacaoAtual.campo === 'ra' && th.textContent.includes('RA'));
        });
        
        if (header) {
            header.classList.add(ordenacaoAtual.direcao === 'asc' ? 'sorted-asc' : 'sorted-desc');
        }
    }
    
    if (listaAlunos.length === 0) {
        const linha = document.createElement('tr');
        linha.innerHTML = `<td colspan="7" style="text-align: center; padding: 20px;">Nenhum aluno encontrado</td>`;
        corpoTabela.appendChild(linha);
        return;
    }
    
    listaAlunos.forEach(aluno => {
        const linha = document.createElement('tr');
        
        linha.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.ra}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.sexo === 'M' ? 'Masculino' : 'Feminino'}</td>
            <td>${aluno.media.toFixed(1)}</td>
            <td class="${aluno.resultado === 'Aprovado' ? 'status-aprovado' : 'status-reprovado'}">${aluno.resultado}</td>
            <td>
                <button class="action-btn" onclick="removerAluno(${aluno.ra})" title="Remover aluno">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </td>
        `;
        
        corpoTabela.appendChild(linha);
    });
}

// Função para remover aluno
function removerAluno(ra) {
    if (confirm('Tem certeza que deseja remover este aluno?')) {
        alunos = alunos.filter(aluno => aluno.ra !== ra);
        alunosFiltrados = alunosFiltrados.filter(aluno => aluno.ra !== ra);
        atualizarTabela(alunosFiltrados);
        mostrarNotificacao('Aluno removido com sucesso!', 'success');
    }
}

function bubbleSort(vetor, fnComp) {

    let trocou

    do {
        
        trocou = false

        // Percurso for tradicional até a PENÚLTIMA posição do vetor
        for(let i = 0; i < vetor.length - 1; i++) {
            // if(vetor[i] > vetor[i + 1]) {
            if(fnComp(vetor[i], vetor[i + 1])) {
                // Efetua a troca entre os elementos por desestruturação
                [ vetor[i], vetor[i + 1] ] = [ vetor[i + 1], vetor[i] ]
                trocou = true
            }
        }

    } while(trocou)
}
// Funções de relatório
function relatorioNomeCrescente() {
    alunosFiltrados = [...alunos]
    bubbleSort(alunosFiltrados, (a, b) => a.nome.toLowerCase() > b.nome.toLowerCase())
    atualizarTabela(alunosFiltrados)
}

function relatorioRADecrescente() {
    ordenarPor('ra', 'desc');
}

function relatorioAprovadoporNome() {
    alunosFiltrados = alunos.filter(aluno => aluno.resultado === 'Aprovado');
    ordenarPor('nome', 'asc');
}

function relatorioReprovados() {
    alunosFiltrados = alunos.filter(aluno => aluno.resultado === 'Reprovado');
    atualizarTabela(alunosFiltrados);
}

function relatorioTodos() {
    alunosFiltrados = [...alunos];
    atualizarTabela(alunosFiltrados);
}

// Função de ordenação genérica
function ordenarPor(campo, direcao) {
   
    if (!direcao) {
        if (ordenacaoAtual.campo === campo) {
            direcao = ordenacaoAtual.direcao === 'asc' ? 'desc' : 'asc';
        } else {
            direcao = 'asc';
        }
    }
    
   
    ordenacaoAtual = { campo, direcao };
    
    alunosFiltrados.sort((a, b) => {
        let valorA = a[campo];
        let valorB = b[campo];
        
    
        if (typeof valorA === 'string') {
            valorA = valorA.toUpperCase();
            valorB = valorB.toUpperCase();
        }
        
        if (valorA < valorB) {
            return direcao === 'asc' ? -1 : 1;
        }
        if (valorA > valorB) {
            return direcao === 'asc' ? 1 : -1;
        }
        return 0;
    });
    
    // Atualizar a tabela
    atualizarTabela(alunosFiltrados);
}



function filtrarPorNome() {
    const termo = document.getElementById('buscarNome').value.toLowerCase();
    aplicarFiltros();
}

function filtrarPorSexo() {
    aplicarFiltros();
}

function filtrarPorResultado() {
    aplicarFiltros();
}


function aplicarFiltros() {
    const termoNome = document.getElementById('buscarNome').value.toLowerCase();
    const sexo = document.getElementById('filtrarSexo').value;
    const resultado = document.getElementById('filtrarResultado').value;
    
    alunosFiltrados = alunos.filter(aluno => {
        const atendeNome = aluno.nome.toLowerCase().includes(termoNome);
        const atendeSexo = !sexo || aluno.sexo === sexo;
        const atendeResultado = !resultado || aluno.resultado === resultado;
        
        return atendeNome && atendeSexo && atendeResultado;
    });
    
    
    if (ordenacaoAtual.campo) {
        ordenarPor(ordenacaoAtual.campo, ordenacaoAtual.direcao);
    } else {
        atualizarTabela(alunosFiltrados);
    }
}

// Estatísticas
function mostrarEstatisticas() {
    const total = alunos.length;
    const aprovados = alunos.filter(a => a.resultado === 'Aprovado').length;
    const reprovados = total - aprovados;
    const percentualAprovacao = total > 0 ? ((aprovados / total) * 100).toFixed(1) : 0;
    
    alert(`Estatísticas:\n\nTotal de alunos: ${total}\nAprovados: ${aprovados}\nReprovados: ${reprovados}\nTaxa de aprovação: ${percentualAprovacao}%`);
}


document.addEventListener('dblclick', function(e) {
    if (e.target.tagName === 'TD') {
        const linha = e.target.parentElement;
        const ra = parseInt(linha.cells[1].textContent);
        const aluno = alunos.find(a => a.ra === ra);
        
        if (aluno) {
            document.getElementById('nome').value = aluno.nome;
            document.getElementById('ra').value = aluno.ra;
            document.getElementById('idade').value = aluno.idade;
            document.getElementById('sexo').value = aluno.sexo;
            document.getElementById('media').value = aluno.media;
            
            
            alunos = alunos.filter(a => a.ra !== ra);
            alunosFiltrados = alunosFiltrados.filter(a => a.ra !== ra);
            
           
            document.getElementById('cadastro').scrollIntoView({ behavior: 'smooth' });
            
            mostrarNotificacao('Aluno carregado para edição. Atualize os dados e clique em Cadastrar.', 'success');
        }
    }
});

atualizarTabela(alunos);
