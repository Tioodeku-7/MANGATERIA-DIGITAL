document.addEventListener('DOMContentLoaded', () => {
    // Carrossel automático
    const carousel = document.querySelector('.carousel-container');
    const images = carousel.querySelectorAll('img');
    let currentIndex = 0;

    function showNextImage() {
        gsap.to(images[currentIndex], { opacity: 0, duration: 0.5 });
        currentIndex = (currentIndex + 1) % images.length;
        gsap.to(images[currentIndex], { opacity: 1, duration: 0.5 });
    }
    setInterval(showNextImage, 5000); 

    // Renderizar destaques e recomendações
    const highlightsGrid = document.getElementById('mangaGrid');
    const recommendationsGrid = document.getElementById('recommendationsGrid');
    highlightsGrid.innerHTML = mangas.slice(0, 9).map(renderMangaCard).join(''); // Destaques: primeiros 6
    recommendationsGrid.innerHTML = mangas.slice(9, 25).map(renderMangaCard).join(''); // Recomendações: próximos 6

    // Busca
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
        const query = searchInput.value;
        const filtered = searchMangas(query);
        highlightsGrid.innerHTML = filtered.map(renderMangaCard).join('');
    });

    // Filtros por categoria
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            const filtered = filterMangasByCategory(category);
            highlightsGrid.innerHTML = filtered.map(renderMangaCard).join('');
        });
    });

    // Verificar login e mostrar navbar apropriada
    if (isLoggedIn()) {
        // Adicionar botão de logout se necessário
    }
});