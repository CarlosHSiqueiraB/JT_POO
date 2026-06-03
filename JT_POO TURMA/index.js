class Aluno {
  constructor(nome, nota) {
    this.nome = nome;
    this.nota = nota;
  }
  estaAprovado() {
    return this.nota >= 7;
  }
}

class Turma {
  constructor(listaAlunos = []) {
    this.alunos = listaAlunos;
  }

  gerarRelatorio() {
    return this.alunos.filter((aluno) => aluno.estaAprovado());
  }

  adicionarAluno(nome, nota) {
    this.alunos.push(new Aluno(nome, nota));
  }
  adicionarAlunosMassa(listaAlunos) {
    listaAlunos.forEach((aluno) => {
      this.adicionarAluno(aluno.nome, aluno.nota);
    });
  }
}

let listaAlunos = [
  { nome: "Victor Angolano Radical Perigoso", nota: 10 },
  { nome: "Antônio Emo Bombado", nota: 7 },
  { nome: "Lucas Macaco Velho das Montanhas", nota: 5 },
  { nome: "Guilherme Traveco Tailândes", nota: 4 },
  { nome: "João Anão Drogado sem Trabuco", nota: 0 },
];

let alunosInstancados = [];

listaAlunos.forEach((aluno) => {
  let newAluno = new Aluno(aluno.nome, aluno.nota);
  alunosInstancados.push(newAluno);
});

let newAluno = new Aluno("Pablo Peruano Radical Perigoso", 10);
const CajuHub = new Turma();
CajuHub.adicionarAluno(newAluno.nome, newAluno.nota);
CajuHub.adicionarAlunosMassa(alunosInstancados);
console.log(CajuHub);
console.log(CajuHub.gerarRelatorio());

// console.log(CajuHub.gerarRelatorio());
