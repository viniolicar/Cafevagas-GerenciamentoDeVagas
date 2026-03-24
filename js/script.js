document.addEventListener("DOMContentLoaded", () => {
  const listaAnunciosContainer = document.getElementById("listaAnuncios");

  function getAnuncios() {
    return JSON.parse(localStorage.getItem("anuncios")) || [];
  }

  function exibirAnunciosAtivos() {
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
        <p><strong>Valor:</strong> ${anuncio.valor}</p>
        <a href="detalhes-anuncio.html?id=${anuncio.id}" style="color: #0f0fff; text-decoration: underline;">Ver detalhes</a>
      `;
      listaAnunciosContainer.appendChild(div);
    });
  }

  exibirAnunciosAtivos();
});
