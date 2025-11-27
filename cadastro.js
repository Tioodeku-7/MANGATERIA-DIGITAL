document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registerForm');
    const errorMsg = document.getElementById('errorMsg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Teste: Formulário submetido'); // Deve aparecer no Console

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        console.log('Dados:', { name, email }); // Deve mostrar os dados

        if (!name || !email || !password || !confirmPassword) {
            errorMsg.textContent = 'Preencha todos os campos.';
            return;
        }
        if (password !== confirmPassword) {
            errorMsg.textContent = 'Senhas não coincidem.';
            return;
        }

        // Simulação de cadastro
        console.log('Cadastro simulado com sucesso');
        errorMsg.textContent = 'Sucesso! (teste)';
        errorMsg.style.color = 'green';

        // Redirecionamento
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    });
});