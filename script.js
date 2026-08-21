// logica do dark mode
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

// checa se eu ja salvei a preferencia no localstorage do navegador antes
const temaSalvo = localStorage.getItem('theme');
if (temaSalvo) {
    body.setAttribute('data-theme', temaSalvo);
    themeBtn.textContent = temaSalvo === 'dark' ? '☀️' : '🌙';
}

// faz a troca ao clicar no botao do sol/lua
themeBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeBtn.textContent = '🌙'; 
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeBtn.textContent = '☀️'; 
    }
});

// fazer o menu de hamburguer funcionar no celular
const menuBtn = document.getElementById('mobile-menu-btn');
const listaLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    // joga a classe active que eu fiz no CSS pra mostrar o menu
    listaLinks.classList.toggle('active');
    
    // muda o icone pra um X quando ta aberto
    if (listaLinks.classList.contains('active')) {
        menuBtn.textContent = '✕';
    } else {
        menuBtn.textContent = '☰';
    }
});

// fecha o menu automaticamente se a pessoa clica em algum link
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    link.addEventListener('click', () => {
        listaLinks.classList.remove('active');
        menuBtn.textContent = '☰';
    });
});

// trava o form e faz umas validacoes antes de "enviar" o contato
const form = document.getElementById('form-contato');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // impede a pagina de recarregar do nada

    // pega os textos digitados e tira os espacos em branco perdidos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('mensagem').value.trim();

    // validacao simples pra ver se nao tem campo vazio
    if (nome === '' || email === '' || msg === '') {
        alert('Opa, preenche todos os campos aí antes de enviar.');
        return;
    }

    // verifica se o email faz sentido (testa o formato)
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        alert('Esse e-mail aí tá meio estranho. Coloca um e-mail válido.');
        return;
    }

    // se passou em tudo, solta o alerta de sucesso e limpa o form
    alert(`Valeu pelo contato, ${nome}! Mensagem enviada com sucesso.`);
    form.reset();
});