const API = "http://localhost:3000/api";
let carrinho = [];
let total = 0;

window.onload = carregarTudo;

async function carregarTudo() {
  await carregarGeneros();
  await listarFilmes();
  await listarSessoes();
}

// 🎬 GÊNEROS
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
  listarFilmes();
}

async function listarFilmes() {
  const res = await fetch(`${API}/filmes`);
  const filmes = await res.json();

  const container = document.getElementById("filmes");
  container.innerHTML = "";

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

  const container = document.getElementById("sessoes");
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