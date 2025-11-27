const mangas = [
    { id: 1, title: 'One Piece', cover: 'assets/images/manga1.jpg', synopsis: 'Uma aventura épica no mar...', author: 'Eiichiro Oda', genre: 'Acao', status: 'Em lançamento', chapters: ['Cap 1', 'Cap 2', 'Cap 3'], pages: ['page1.jpg', 'page2.jpg', 'page3.jpg'] },
    { id: 2, title: 'Naruto', cover: 'assets/images/manga2.jpg', synopsis: 'Um ninja em busca de paz...', author: 'Masashi Kishimoto', genre: 'Acao', status: 'Completo', chapters: ['Cap 1', 'Cap 2'], pages: ['page1.jpg', 'page2.jpg'] },
    { id: 3, title: 'My Hero Academia', cover: 'assets/images/manga3.jpg', synopsis: 'Super-heróis em treinamento...', author: 'Kohei Horikoshi', genre: 'Acao', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 4, title: 'Demon Slayer', cover: 'assets/images/manga4.jpg', synopsis: 'Após sua família ser assassinada por demônios...', author: 'Koyoharu Gotouge', genre: 'Acao', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 5, title: 'Dragon Ball', cover: 'assets/images/manga5.jpg', synopsis: 'Dragon Ball é uma série de mangá shōnen japonesa...', author: 'toriyama_akira', genre: 'Acao', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },

    { id: 6, title: 'Attack on Titan', cover: 'assets/images/manga6.jpg', synopsis: 'Humanidade contra titãs...', author: 'Hajime Isayama', genre: 'shoujo', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 7, title: 'Bleach', cover: 'assets/images/manga7.jpg', synopsis: 'Shinigamis e batalhas épicas...', author: 'Tite Kubo', genre: 'comedia', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 8, title: 'Death Note', cover: 'assets/images/manga8.jpg', synopsis: 'Um caderno capaz de matar...', author: 'Tsugumi Ohba', genre: 'Seinen', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 9, title: 'Fullmetal Alchemist', cover: 'assets/images/manga9.jpg', synopsis: 'Dois irmãos em busca da pedra filosofal...', author: 'Hiromu Arakawa', genre: 'comedia', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 10, title: 'Tokyo Ghoul', cover: 'assets/images/manga10.jpg', synopsis: 'Ghouls e humanos em conflito...', author: 'Sui Ishida', genre: 'Shoujo', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },

    { id: 11, title: 'Black Clover', cover: 'assets/images/manga11.jpg', synopsis: 'A jornada de Asta para ser o Rei Mago...', author: 'Yūki Tabata', genre: 'acao', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 12, title: 'Jujutsu Kaisen', cover: 'assets/images/manga12.jpg', synopsis: 'Confrontos com maldições...', author: 'Gege Akutami', genre: 'romance', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 13, title: 'Chainsaw Man', cover: 'assets/images/manga13.jpg', synopsis: 'Denji e demônios sinistros...', author: 'Tatsuki Fujimoto', genre: 'Acao', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 14, title: 'Fairy Tail', cover: 'assets/images/manga14.jpg', synopsis: 'Guildas de magos em aventuras...', author: 'Hiro Mashima', genre: 'seinen', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 15, title: 'Hunter x Hunter', cover: 'assets/images/manga15.jpg', synopsis: 'A jornada de Gon para encontrar seu pai...', author: 'Yoshihiro Togashi', genre: 'Acao', status: 'Hiato', chapters: ['Cap 1'], pages: ['page1.jpg'] },

    { id: 16, title: 'Berserk', cover: 'assets/images/manga16.jpg', synopsis: 'Uma das histórias mais sombrias do mangá...', author: 'Kentaro Miura', genre: 'shoujo', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 17, title: 'Vinland Saga', cover: 'assets/images/manga17.jpg', synopsis: 'Vikings e batalhas históricas...', author: 'Makoto Yukimura', genre: 'acao', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 18, title: 'One Punch Man', cover: 'assets/images/manga18.jpg', synopsis: 'Um herói que derrota todos com um soco...', author: 'ONE', genre: 'Acao', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 19, title: 'Mob Psycho 100', cover: 'assets/images/manga19.jpg', synopsis: 'Um garoto com poderes psíquicos...', author: 'ONE', genre: 'shoujo', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 20, title: 'Haikyuu!!', cover: 'assets/images/manga20.jpg', synopsis: 'Vôlei escolar em alto nível...', author: 'Haruichi Furudate', genre: 'seinen', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },

    { id: 21, title: 'Kuroko no Basket', cover: 'assets/images/manga21.jpg', synopsis: 'Basquete e rivalidades intensas...', author: 'Tadatoshi Fujimaki', genre: 'seinen', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 22, title: 'Sword Art Online', cover: 'assets/images/manga22.jpg', synopsis: 'Jogadores presos em um MMORPG mortal...', author: 'Reki Kawahara', genre: 'shoujo', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 23, title: 'The Seven Deadly Sins', cover: 'assets/images/manga23.jpg', synopsis: 'Os pecados capitais e suas aventuras...', author: 'Nakaba Suzuki', genre: 'acao', status: 'Completo', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 24, title: 'Spy x Family', cover: 'assets/images/manga24.jpg', synopsis: 'Um espião, uma assassina e uma telepata...', author: 'Tatsuya Endo', genre: 'romance', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] },
    { id: 25, title: 'Blue Lock', cover: 'assets/images/manga25.jpg', synopsis: 'O projeto para criar o maior atacante do Japão...', author: 'Muneyuki Kaneshiro', genre: 'Comedia', status: 'Em lançamento', chapters: ['Cap 1'], pages: ['page1.jpg'] }
];

// Dados mockados de usuários (simulação de banco)
let users = JSON.parse(localStorage.getItem('users')) || [];

// Função para salvar usuários no localStorage
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

// Função para renderizar um card de mangá
function renderMangaCard(manga) {
    return `
        <div class="manga-card" onclick="window.location.href='manga.html?id=${manga.id}'">
            <img src="${manga.cover}" alt="${manga.title}">
            <h3>${manga.title}</h3>
        </div>
    `;
}

// Função para filtrar mangás por categoria
function filterMangasByCategory(category) {
    return mangas.filter(manga => manga.genre.toLowerCase() === category.toLowerCase());
}

// Função para buscar mangás por título
function searchMangas(query) {
    return mangas.filter(manga => manga.title.toLowerCase().includes(query.toLowerCase()));
}

// Função para obter mangá por ID
function getMangaById(id) {
    return mangas.find(manga => manga.id == id);
}

// Função para verificar se usuário está logado
function isLoggedIn() {
    return localStorage.getItem('loggedInUser') !== null;
}

// Função para logout
function logout() {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
}