document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formAnuncio");
  const meusAnunciosContainer = document.getElementById("meusAnuncios");
  const listaAnunciosContainer = document.getElementById("listaAnuncios");

  function getAnuncios() {
    return JSON.parse(localStorage.getItem("anuncios")) || [];
  }

  function salvarAnuncios(anuncios) {
    localStorage.setItem("anuncios", JSON.stringify(anuncios));
  }

  // 🟦 Criação do anúncio (EMPREGADOR)
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const titulo = document.getElementById("titulo").value.trim();
      const descricao = document.getElementById("descricao").value.trim();
      const contato = document.getElementById("contato").value.trim();
      const valor = document.getElementById("valor").value.trim();

      if (!titulo || !descricao) return;

      const novoAnuncio = {
        id: Date.now(),
        titulo,
        descricao,
        contato,
        valor,
        ativo: true
      };

      const anuncios = getAnuncios();
      anuncios.push(novoAnuncio);
      salvarAnuncios(anuncios);

      form.reset();
      alert("Anúncio criado com sucesso!");
      exibirMeusAnuncios();
    });
  }

  // 🟦 Exibir anúncios do empregador (painel "Meus anúncios")
  function exibirMeusAnuncios() {
    if (!meusAnunciosContainer) return;

    meusAnunciosContainer.innerHTML = "";
    const anuncios = getAnuncios();

    if (anuncios.length === 0) {
      meusAnunciosContainer.innerHTML = "<p>Nenhum anúncio criado ainda.</p>";
      return;
    }

    anuncios.forEach(anuncio => {
      const div = document.createElement("div");
      div.className = "anuncio";
      div.innerHTML = `
        <h3>${anuncio.titulo}</h3>
        <p>${anuncio.descricao}</p>
        ${anuncio.contato ? `<p><strong>Contato:</strong> ${anuncio.contato}</p>` : ""}
        ${anuncio.valor ? `<p><strong>Valor:</strong> ${anuncio.valor}</p>` : ""}
        <p>Status: <strong>${anuncio.ativo ? "Ativo" : "Inativo"}</strong></p>
        <button onclick="toggleAtivo(${anuncio.id})">
          ${anuncio.ativo ? "Ocultar dos empregados" : "Ativar anúncio"}
        </button>
        <button class="excluir" onclick="excluirAnuncio(${anuncio.id})">
          Excluir anúncio
        </button>
      `;
      meusAnunciosContainer.appendChild(div);
    });
  }

  // 🟦 Exibir anúncios ativos (EMPREGADO)
  function exibirAnunciosAtivos() {
    if (!listaAnunciosContainer) return;

    // Evita duplicação
    listaAnunciosContainer.innerHTML = "";

    const anuncios = getAnuncios().filter(a => a.ativo);

    if (anuncios.length === 0) {
      listaAnunciosContainer.innerHTML = "<p>Nenhum anúncio disponível no momento.</p>";
      return;
    }

    anuncios.forEach(anuncio => {
      const div = document.createElement("div");
      div.className = "anuncio";
      div.innerHTML = `
        <h3>${anuncio.titulo}</h3>
        <p>${anuncio.descricao}</p>
        ${anuncio.valor ? `<p><strong>Valor:</strong> ${anuncio.valor}</p>` : ""}
        <a href="detalhes-anuncio.html?id=${anuncio.id}" style="color: #0f0fff; text-decoration: underline;">
          Ver detalhes
        </a>
      `;
      listaAnunciosContainer.appendChild(div);
    });
  }

  // 🟦 Lógica condicional para executar só nas páginas corretas
  if (meusAnunciosContainer) exibirMeusAnuncios();
  if (listaAnunciosContainer) exibirAnunciosAtivos();
});

// 🟦 Função global de ativar/desativar anúncio
window.toggleAtivo = function (id) {
  const anuncios = JSON.parse(localStorage.getItem("anuncios")) || [];
  const index = anuncios.findIndex(a => a.id === id);
  if (index !== -1) {
    anuncios[index].ativo = !anuncios[index].ativo;
    localStorage.setItem("anuncios", JSON.stringify(anuncios));
    location.reload(); // Atualiza a página para refletir a mudança
  }
};

// 🟦 Função global de excluir anúncio
window.excluirAnuncio = function (id) {
  const confirmacao = confirm("Tem certeza que deseja excluir este anúncio?");
  if (!confirmacao) return;

  let anuncios = JSON.parse(localStorage.getItem("anuncios")) || [];
  anuncios = anuncios.filter(a => a.id !== id);
  localStorage.setItem("anuncios", JSON.stringify(anuncios));
  location.reload(); // Atualiza a página para remover o anúncio
};

// 🟦 Máscara de CNPJ
function mascararCNPJ(campo) {
  let cnpj = campo.value.replace(/\D/g, "");

  if (cnpj.length > 14) cnpj = cnpj.slice(0, 14);

  cnpj = cnpj.replace(/^(\d{2})(\d)/, "$1.$2");
  cnpj = cnpj.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
  cnpj = cnpj.replace(/\.(\d{3})(\d)/, ".$1/$2");
  cnpj = cnpj.replace(/(\d{4})(\d)/, "$1-$2");

  campo.value = cnpj;
}
