document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const mangaId = urlParams.get('id');
    const chapterIndex = parseInt(urlParams.get('chapter')) || 0;
    console.log('Leitura carregada - Manga ID:', mangaId, 'Capítulo:', chapterIndex);

    const manga = getMangaById(mangaId);
    console.log('Mangá encontrado:', manga);

    if (!manga) {
        console.error('Erro: Mangá não encontrado');
        document.getElementById('reader').innerHTML = '<p>Mangá não encontrado.</p>';
        return;
    }

    if (!manga.pages || manga.pages.length === 0) {
        console.error('Erro: Nenhuma página disponível');
        document.getElementById('reader').innerHTML = '<p>Nenhuma página disponível.</p>';
        return;
    }

    const pages = manga.pages;
    let currentPage = Math.min(chapterIndex, pages.length - 1); // Garante índice válido
    console.log('Páginas:', pages, 'Página atual:', currentPage);

    const reader = document.getElementById('reader');

    function renderPage() {
        const pageSrc = pages[currentPage];
        console.log('Tentando carregar imagem:', pageSrc);
        reader.innerHTML = `<img src="${pageSrc}" alt="Página ${currentPage + 1}" class="page" onload="console.log('Imagem carregada com sucesso')" onerror="console.error('Falha ao carregar imagem:', '${pageSrc}'); this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjY2NjIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZW0gbmFvw6NvIGRpc3BvbsOtdmVsPC90ZXh0Pjwvc3ZnPg=='">`;
        gsap.from('.page', { opacity: 0, scale: 0.9, duration: 0.3 });
    }
    renderPage();

    // Navegação
    document.getElementById('prevPage').addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            renderPage();
        }
    });

    document.getElementById('nextPage').addEventListener('click', () => {
        if (currentPage < pages.length - 1) {
            currentPage++;
            renderPage();
        }
    });

    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') document.getElementById('prevPage').click();
        if (e.key === 'ArrowRight') document.getElementById('nextPage').click();
    });

    // Modo claro/escuro
    const toggleBtn = document.getElementById('toggleMode');
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        toggleBtn.textContent = document.body.classList.contains('dark-mode') ? 'Modo Claro' : 'Modo Escuro';
    });
});