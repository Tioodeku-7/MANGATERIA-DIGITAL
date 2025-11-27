document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');

    console.log('Página de login carregada');
    console.log('Usuários carregados:', users);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Formulário submetido');

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        const user = users.find(u => u.email === email && u.password === password);
        console.log('Usuário encontrado:', user);

        if (!user) {
            errorMsg.textContent = 'Email ou senha incorretos.';
            errorMsg.style.color = 'red';
            // Limpar campos em erro
            document.getElementById('email').value = '';
            document.getElementById('password').value = '';
            document.getElementById('remember').checked = false;
            console.error('Erro: Credenciais inválidas');
            return;
        }

        // Salvar sessão
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        if (remember) {
            localStorage.setItem('rememberUser', email);
        }
        console.log('Sessão salva');

        // Redirecionamento imediato
        console.log('Redirecionando para index.html');
        window.location.href = 'index.html';
    });

    // Preencher email lembrado
    const rememberedEmail = localStorage.getItem('rememberUser');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('remember').checked = true;
    }
});