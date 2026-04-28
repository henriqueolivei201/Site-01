    const cardPositivo = document.querySelector('.pos')
    const cardNegativo = document.querySelector('.neg')
    const cardExp = document.querySelector('.exp')

    cardPositivo.addEventListener('mouseenter', () => {
        cardPositivo.style.backgroundColor = '#84CC16';
    })
    cardPositivo.addEventListener('mouseleave', () => {
        cardPositivo.style.backgroundColor = ''
    })
    cardNegativo.addEventListener('mouseenter', () => {
        cardNegativo.style.backgroundColor = '#f52323'
    })
    cardNegativo.addEventListener('mouseleave', () => {
        
        cardNegativo.style.backgroundColor = '';
    })
    cardExp.addEventListener('mouseenter', () => {
        cardExp.style.backgroundColor ='#06B6D4'
    } )
    cardExp.addEventListener('mouseleave', () => {
        cardExp.style.backgroundColor = ''
    })

const btn = document.getElementById("tema");
const currentTheme = localStorage.getItem("theme");

// Verifica se o usuário já tinha escolhido o modo escuro antes
if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
}

btn.addEventListener("click", function() {
    // Alterna o atributo data-theme
    let theme = document.documentElement.getAttribute("data-theme");
    
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light"); // Salva a preferência
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark"); // Salva a preferência
    }
});
// Save dos campos editados pelo usuário
const camposEditaveis = document.querySelectorAll('.input-item, .input-nome, .input-ocupacao');

camposEditaveis.forEach((campo, index) => {
    
    const salvo = localStorage.getItem(`conteudo-site-${index}`);
    
    if (salvo) {
        campo.value = salvo;
        
        // Ajuste de altura do texto
        if (campo.tagName === 'TEXTAREA') {
            campo.style.height = 'auto';
            campo.style.height = campo.scrollHeight + 'px';
        }
    }

    // 3. Salva automaticamente ao digitar
    campo.addEventListener('input', () => {
        localStorage.setItem(`conteudo-site-${index}`, campo.value);
        
        // Se for textarea, ajusta a altura dinamicamente
        if (campo.tagName === 'TEXTAREA') {
            campo.style.height = 'auto';
            campo.style.height = campo.scrollHeight + 'px';
        }
    });
});

// Aguarda o usuário escolher um arquivo
const inputFoto = document.getElementById('input-foto');

if (inputFoto) { // Só roda se encontrar o botão de input
    inputFoto.addEventListener('change', function() {
        const arquivo = this.files[0];
        const imgPerfil = document.getElementById('foto-perfil'); 

        if (arquivo && imgPerfil) {
            const leitor = new FileReader();

            leitor.onload = function(e) {
                const resultadoImagem = e.target.result;
                
                imgPerfil.src = resultadoImagem;
                localStorage.setItem('foto-usuario', resultadoImagem);
            };

            leitor.readAsDataURL(arquivo);
        }
    });
}

// Carrega a foto ao abrir a página
window.addEventListener('load', () => {
    const imgPerfil = document.getElementById('foto-perfil');
    const fotoSalva = localStorage.getItem('foto-usuario');
    
    if (imgPerfil && fotoSalva) {
        imgPerfil.src = fotoSalva;
    }
});