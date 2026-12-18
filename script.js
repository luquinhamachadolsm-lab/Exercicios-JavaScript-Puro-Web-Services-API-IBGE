const elementoLargura = document.getElementById("largura");
const elementoAltura = document.getElementById("altura");

function atualizarDimensoes() {
  elementoLargura.textContent = window.innerWidth;
  elementoAltura.textContent = window.innerHeight;
}

atualizarDimensoes();
window.addEventListener("resize", atualizarDimensoes);

const elementoNome = document.getElementById("nome");

const timeoutNome = setTimeout(() => {
  elementoNome.textContent = "Lucas";
}, 3000);

const elementoLista = document.getElementById("lista-itens");
const elementoTotal = document.getElementById("total-itens");
let contador = 0;

const intervaloLista = setInterval(() => {
  contador++;

  const item = document.createElement("li");
  item.textContent = `${contador} - Lucas`;
  elementoLista.appendChild(item);

  elementoTotal.textContent = contador;
}, 2000);

const elementoStatus = document.getElementById("status-estados");
const elementoEstados = document.getElementById("lista-estados");

async function buscarEstados() {
  try {
    const resposta = await fetch(
      "https://servicodados.ibge.gov.br/api/v1/localidades/estados"
    );

    if (!resposta.ok) {
      throw new Error("Erro ao buscar os estados");
    }

    const estados = await resposta.json();
    estados.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

    elementoStatus.textContent = "";

    estados.forEach((estado) => {
      const item = document.createElement("li");
      item.textContent = `${estado.nome} (${estado.sigla})`;
      elementoEstados.appendChild(item);
    });
  } catch (erro) {
    elementoStatus.textContent = `Erro: ${erro.message}`;
  }
}

buscarEstados();
