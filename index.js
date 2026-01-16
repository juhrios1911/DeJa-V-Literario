/* ===============================
   UTILITÁRIO DE SEGURANÇA
================================ */
function sanitize(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/* ===============================
   SALVAR LIVRO (SALVOS / COMPRADOS)
================================ */
function adicionarAoPerfil(titulo, preco, imagem, tipoLista) {

    // 1. Buscar lista existente ou criar vazia
    let lista = JSON.parse(localStorage.getItem(tipoLista)) || [];

    // 2. Evitar duplicatas
    const existe = lista.some(livro => livro.titulo === titulo);
    if (existe) {
        alert("Este livro já está na sua lista!");
        return;
    }

    // 3. Criar objeto livro
    const livro = {
        titulo: sanitize(titulo),
        preco: preco,
        imagem: imagem
    };

    // 4. Adicionar e salvar
    lista.push(livro);
    localStorage.setItem(tipoLista, JSON.stringify(lista));

    alert(`"${titulo}" foi adicionado aos ${tipoLista}!`);
}

/* ===============================
   CARREGAR PERFIL
================================ */
function carregarPerfil() {

    const tipos = ['salvos', 'comprados'];

    tipos.forEach(tipo => {

        const container = document.getElementById(`lista-${tipo}`);
        if (!container) return;

        const dados = JSON.parse(localStorage.getItem(tipo)) || [];

        // Se não houver livros
        if (dados.length === 0) {
            container.innerHTML = `<p class="empty-msg">Nenhum livro ${tipo} ainda.</p>`;
            return;
        }

        // Renderizar livros
        container.innerHTML = dados.map(livro => `
            <div class="item-salvo">
                <div class="info">
                    <span>${livro.titulo}</span>
                    <small>${livro.preco}</small>
                    <button onclick="removerItem('${tipo}', '${livro.titulo}')">
                        Remover
                    </button>
                </div>
            </div>
        `).join('');
    });
}

/* ===============================
   REMOVER LIVRO
================================ */
function removerItem(tipo, titulo) {

    let lista = JSON.parse(localStorage.getItem(tipo)) || [];

    lista = lista.filter(livro => livro.titulo !== titulo);

    localStorage.setItem(tipo, JSON.stringify(lista));

    carregarPerfil();
}
