const API = "http://localhost:3000/api";
let carrinho = [];
let total = 0;

window.onload = carregarTudo;

async function carregarTudo() {
  await carregarGeneros();
  await listarFilmes();
  await listarSessoes();
}


async function carregarGeneros() {
  const res = await fetch(`${API}/generos`);
  const generos = await res.json();

  const select = document.getElementById("generoSelect");
  select.innerHTML = "";

  generos.forEach(g => {
    const option = document.createElement("option");
    option.value = g.id;
    option.innerText = g.nome;
    select.appendChild(option);
  });
}

async function criarGenero() {
  const nome = document.getElementById("nomeGenero").value;

  await fetch(`${API}/generos`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ nome }),
  });

  alert("Gênero criado!");
  carregarGeneros();
}

async function criarFilme() {
  const titulo = document.getElementById("titulo").value;
  const duracao = parseInt(document.getElementById("duracao").value);
  const classificacaoEtaria = document.getElementById("classificacao").value;
  const generoId = parseInt(document.getElementById("generoSelect").value);

  if (!titulo || !duracao || !classificacaoEtaria || !generoId) {
    alert("Preencha todos os campos!");
    return;
  }

  await fetch(`${API}/filmes`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      titulo,
      duracao,
      classificacaoEtaria,
      generoId,
    }),
  });

  alert("Filme criado!");

  document.getElementById("titulo").value = "";
  document.getElementById("duracao").value = "";
  document.getElementById("classificacao").value = "";

  listarFilmes();
  listarFilmesAdmin();
}

async function listarFilmes() {
  const res = await fetch(`${API}/filmes`);
  const filmes = await res.json();

const container = document.getElementById("listaFilmes");  container.innerHTML = "";

  filmes.forEach(f => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${f.titulo}</strong><br>
      🎭 ${f.genero.nome}<br>
      ⏱️ ${f.duracao} min
    `;

    container.appendChild(div);
  });
}

async function listarSessoes() {
  const res = await fetch(`${API}/sessoes`);
  const sessoes = await res.json();

  const container = document.getElementById("sessoesLista");
  container.innerHTML = "";

  sessoes.forEach(s => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${s.filme.titulo}</strong><br>
      🏢 ${s.sala.identificacao}<br>
      🕒 ${new Date(s.dataInicio).toLocaleString()}<br>
      💰 R$ ${s.valorIngresso}<br>

      <button onclick="comprarIngresso(${s.id}, ${s.valorIngresso})">
        Comprar
      </button>
    `;

    container.appendChild(div);
  });
}

async function comprarIngresso(sessaoId, valor) {
  const tipo = prompt("Tipo (Inteira/Meia):");

  if (!tipo) return;

  const valorPago = tipo.toLowerCase() === "meia" ? valor / 2 : valor;

  const res = await fetch(`${API}/ingressos`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      tipo,
      valorPago,
      sessaoId,
    }),
  });

  if (!res.ok) {
    const erro = await res.json();
    alert(erro.message);
    return;
  }

  const ingresso = await res.json();

  carrinho.push(ingresso);
  total += ingresso.valorPago;

  atualizarCarrinho();

  alert("Adicionado ao carrinho!");
}

function atualizarCarrinho() {
  const lista = document.getElementById("carrinhoLista");
  lista.innerHTML = "";

  carrinho.forEach(i => {
    const li = document.createElement("li");
    li.innerText = `${i.tipo} - R$ ${i.valorPago}`;
    lista.appendChild(li);
  });

  document.getElementById("total").innerText = total.toFixed(2);
}

async function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  const ids = carrinho.map(i => i.id);

  const res = await fetch(`${API}/pedidos`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      ingressosIds: ids,
    }),
  });

  if (!res.ok) {
    alert("Erro ao finalizar pedido");
    return;
  }

  alert("Pedido realizado com sucesso!");

  carrinho = [];
  total = 0;
  atualizarCarrinho();
}

function trocarPagina(pagina) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pagina).classList.add("active");

  if (pagina === "compra") {
    listarSessoesCompra();
    listarCombos();
  }

  if (pagina === "admin") {
  listarFilmesAdmin();
  carregarFilmesESalas();
  listarSalas();
  listarSessoesAdmin();
  listarCombosAdmin();
}
}

async function criarSala() {
  await fetch(`${API}/salas`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      identificacao: document.getElementById("salaNome").value,
      capacidade: parseInt(document.getElementById("capacidade").value)
    }),
  });

  alert("Sala criada!");
}

async function criarSessao() {
  await fetch(`${API}/sessoes`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      dataInicio: new Date(document.getElementById("dataInicio").value),
      valorIngresso: parseFloat(document.getElementById("valorIngresso").value),
      filmeId: parseInt(document.getElementById("filmeSelectSessao").value),
      salaId: parseInt(document.getElementById("salaSelectSessao").value),
    }),
  });

  alert("Sessão criada!");
}

async function criarCombo() {
  await fetch(`${API}/lanches`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      nome: document.getElementById("comboNome").value,
      descricao: document.getElementById("comboDesc").value,
      preco: parseFloat(document.getElementById("comboPreco").value),
    }),
  });

  alert("Combo criado!");
  listarCombos();
}

async function listarSessoesCompra() {
  const res = await fetch(`${API}/sessoes`);
  const sessoes = await res.json();

  const container = document.getElementById("compraSessoes");
  container.innerHTML = "";

  sessoes.forEach(s => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${s.filme.titulo}</strong>
      <p>${new Date(s.dataInicio).toLocaleString()}</p>
      <button onclick="comprarIngresso(${s.id}, ${s.valorIngresso})">
        Comprar
      </button>
    `;

    container.appendChild(div);
  });
}

async function listarCombos() {
  const res = await fetch(`${API}/lanches`);
  const combos = await res.json();

  const container = document.getElementById("combos");
  container.innerHTML = "";

  combos.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${c.nome}</strong>
      <p>${c.descricao}</p>
      <p>R$ ${c.preco}</p>

      <button onclick="adicionarCombo(${c.id}, '${c.nome}', ${c.preco})">
        Adicionar ao carrinho
      </button>
    `;

    container.appendChild(div);
  });
}

function adicionarCombo(id, nome, preco) {
  carrinho.push({
    id: `combo-${id}`,
    tipo: nome,
    valorPago: preco,
  });

  total += preco;

  atualizarCarrinho();

  alert("Combo adicionado!");
}

async function listarFilmesAdmin() {
  const res = await fetch(`${API}/filmes`);
  const filmes = await res.json();

  const container = document.getElementById("adminFilmes");
  container.innerHTML = "";

  filmes.forEach(f => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${f.titulo}</strong>
      <p>🎭 ${f.genero.nome}</p>
      <p>⏱️ ${f.duracao} min</p>

      <button onclick="editarFilme(${f.id})">Editar</button>
      <button onclick="deletarFilme(${f.id})">Excluir</button>
    `;

    container.appendChild(div);
  });
}

async function editarFilme(id) {
  const novoTitulo = prompt("Novo título:");
  const novaDuracao = prompt("Nova duração:");
  const novaClassificacao = prompt("Nova classificação:");

  if (!novoTitulo) return;

  await fetch(`${API}/filmes/${id}`, {
    method: "PATCH",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      titulo: novoTitulo,
      duracao: parseInt(novaDuracao),
      classificacaoEtaria: novaClassificacao,
    }),
  });

  alert("Filme atualizado!");
  listarFilmesAdmin();
  listarFilmes();
}

async function deletarFilme(id) {
  const confirmar = confirm("Deseja excluir o filme?");

  if (!confirmar) return;

  await fetch(`${API}/filmes/${id}`, {
    method: "DELETE",
  });

  alert("Filme excluído!");
  listarFilmesAdmin();
  listarFilmes();
}

async function carregarFilmesESalas() {
  // FILMES
  const filmesRes = await fetch(`${API}/filmes`);
  const filmes = await filmesRes.json();

  const filmeSelect = document.getElementById("filmeSelectSessao");
  filmeSelect.innerHTML = "";

  filmes.forEach(f => {
    const option = document.createElement("option");
    option.value = f.id;
    option.innerText = f.titulo;
    filmeSelect.appendChild(option);
  });

  // SALAS
  const salasRes = await fetch(`${API}/salas`);
  const salas = await salasRes.json();

  const salaSelect = document.getElementById("salaSelectSessao");
  salaSelect.innerHTML = "";

  salas.forEach(s => {
    const option = document.createElement("option");
    option.value = s.id;
    option.innerText = s.identificacao;
    salaSelect.appendChild(option);
  });
}

async function listarSalas() {
  const res = await fetch(`${API}/salas`);
  const salas = await res.json();

  const container = document.getElementById("adminSalas");
  container.innerHTML = "";

  salas.forEach(s => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${s.identificacao}</strong>
      <p>Capacidade: ${s.capacidade}</p>

      <button onclick="editarSala(${s.id})">Editar</button>
      <button onclick="deletarSala(${s.id})">Excluir</button>
    `;

    container.appendChild(div);
  });
}

async function editarSala(id) {
  const nome = prompt("Nova identificação:");
  const capacidade = prompt("Nova capacidade:");

  if (!nome) return;

  await fetch(`${API}/salas/${id}`, {
    method: "PATCH",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      identificacao: nome,
      capacidade: parseInt(capacidade),
    }),
  });

  alert("Sala atualizada!");
  listarSalas();
}

async function deletarSala(id) {
  if (!confirm("Excluir sala?")) return;

  await fetch(`${API}/salas/${id}`, {
    method: "DELETE",
  });

  alert("Sala excluída!");
  listarSalas();
}

async function listarSessoesAdmin() {
  const res = await fetch(`${API}/sessoes`);
  const sessoes = await res.json();

  const container = document.getElementById("adminSessoes");
  container.innerHTML = "";

  sessoes.forEach(s => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${s.filme.titulo}</strong>
      <p>${new Date(s.dataInicio).toLocaleString()}</p>
      <p>Sala: ${s.sala.identificacao}</p>

      <button onclick="editarSessao(${s.id})">Editar</button>
      <button onclick="deletarSessao(${s.id})">Excluir</button>
    `;

    container.appendChild(div);
  });
}

async function editarSessao(id) {
  const data = prompt("Nova data (YYYY-MM-DDTHH:mm):");
  const valor = prompt("Novo valor:");

  if (!data) return;

  await fetch(`${API}/sessoes/${id}`, {
    method: "PATCH",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      dataInicio: new Date(data),
      valorIngresso: parseFloat(valor),
    }),
  });

  alert("Sessão atualizada!");
  listarSessoesAdmin();
}

async function deletarSessao(id) {
  if (!confirm("Excluir sessão?")) return;

  await fetch(`${API}/sessoes/${id}`, {
    method: "DELETE",
  });

  alert("Sessão excluída!");
  listarSessoesAdmin();
}

async function listarCombosAdmin() {
  const res = await fetch(`${API}/lanches`);
  const combos = await res.json();

  const container = document.getElementById("adminCombos");
  container.innerHTML = "";

  combos.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <strong>${c.nome}</strong>
      <p>${c.descricao}</p>
      <p>R$ ${c.preco}</p>

      <button onclick="editarCombo(${c.id})">Editar</button>
      <button onclick="deletarCombo(${c.id})">Excluir</button>
    `;

    container.appendChild(div);
  });
}

async function editarCombo(id) {
  const nome = prompt("Novo nome:");
  const desc = prompt("Nova descrição:");
  const preco = prompt("Novo preço:");

  if (!nome) return;

  await fetch(`${API}/lanches/${id}`, {
    method: "PATCH",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      nome,
      descricao: desc,
      preco: parseFloat(preco),
    }),
  });

  alert("Combo atualizado!");
  listarCombosAdmin();
}

async function deletarCombo(id) {
  if (!confirm("Excluir combo?")) return;

  await fetch(`${API}/lanches/${id}`, {
    method: "DELETE",
  });

  alert("Combo excluído!");
  listarCombosAdmin();
}