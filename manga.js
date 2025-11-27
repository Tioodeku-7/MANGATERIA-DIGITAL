document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const mangaId = urlParams.get('id');
    console.log('Manga ID da URL:', mangaId); // Debug: Verifique ID

    const manga = getMangaById(mangaId);
    console.log('Mangá encontrado:', manga); // Debug: Verifique se existe

    if (!manga) {
        console.error('Erro: Mangá não encontrado para ID', mangaId);
        document.getElementById('mangaDetails').innerHTML = '<p>Erro: Mangá não encontrado. Verifique o ID ou adicione em shared.js.</p>';
        return;
    }

    // Renderizar detalhes sem animações (para testar)
    const detailsContainer = document.getElementById('mangaDetails');
    detailsContainer.innerHTML = `
        <img src="${manga.cover || 'assets/images/placeholder.jpg'}" alt="${manga.title}" onerror="console.log('Imagem não carregou'); this.src='assets/images/placeholder.jpg'">
        <div class="info">
            <h1>${manga.title || 'Título indisponível'}</h1>
            <p><strong>Sinopse:</strong> ${manga.synopsis || 'Sinopse indisponível'}</p>
            <p><strong>Autor:</strong> ${manga.author || 'Autor indisponível'}</p>
            <p><strong>Gênero:</strong> ${manga.genre || 'Gênero indisponível'}</p>
            <p><strong>Status:</strong> ${manga.status || 'Status indisponível'}</p>
            <a href="leitura.html?id=${manga.id}&chapter=0" class="button">Continuar Leitura</a>
        </div>
    `;
    console.log('Detalhes renderizados com sucesso'); // Debug: Confirma renderização

    // Renderizar capítulos
    const chaptersContainer = document.getElementById('chaptersList');
    if (manga.chapters && manga.chapters.length > 0) {
        chaptersContainer.innerHTML = `
            <h2>Capítulos</h2>
            <ul class="chapter-list">
                ${manga.chapters.map((chapter, index) => `
                    <li class="chapter-item">
                        <a href="leitura.html?id=${manga.id}&chapter=${index}">${chapter}</a>
                    </li>
                `).join('')}
            </ul>
        `;
    } else {
        chaptersContainer.innerHTML = '<p>Nenhum capítulo disponível.</p>';
    }
    console.log('Capítulos renderizados com sucesso'); // Debug: Confirma capítulos

    // Animações removidas temporariamente para evitar desaparecimento
    // Se funcionar sem elas, reative com cuidado
    /*
    gsap.from('.manga-details', { opacity: 0, y: 20, duration: 0.5 });
    gsap.from('.chapter-list', { opacity: 0, y: 20, duration: 0.5, delay: 0.2 });
    */
});