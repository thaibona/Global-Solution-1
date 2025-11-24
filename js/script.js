document.addEventListener('DOMContentLoaded', () => {
    // Menu toggle
    let menuToggle = document.querySelector('.menu-toggle');
    let nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }

    // Label do slider de humor (dashboard)
    let humorInput = document.getElementById('humor');
    let humorLabel = document.getElementById('label-humor');

    function retornaHumor(value) {
        let n = Number(value);

        if (n <= 1) return 'Muito baixo (1/5)';
        if (n === 2) return 'Baixo (2/5)';
        if (n === 3) return 'Neutro (3/5)';
        if (n === 4) return 'Bom (4/5)';
        return 'Muito bom (5/5)';
    }

    if (humorInput && humorLabel) {
        humorLabel.textContent = retornaHumor(humorInput.value);
        humorInput.addEventListener('input', () => {
            humorLabel.textContent = retornaHumor(humorInput.value);
        });
    }

    // Formulário de registro (dashboard)
    let formHumor = document.getElementById('form-humor');
    let listaHistorico = document.getElementById('historico-humor');
    let historicoBarras = document.getElementById('historico-barras');
    let feedback = document.getElementById('feedback');

    function corBarra(v) {
        let n = Number(v);

        if (n <= 2) return '#e57373';
        if (n === 3) return '#f5c26b';
        if (n === 4) return '#4da5a8';
    }

    if (formHumor && listaHistorico && historicoBarras) {
        formHumor.addEventListener('submit', (e) => {
            e.preventDefault();

            let humor = humorInput.value;
            let estresse = document.getElementById('estresse').value;
            let energia = document.getElementById('energia').value;
            let observacao = document.getElementById('obs').value.trim();

            let hora = new Date().toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });

            // Item de histórico textual
            let li = document.createElement('li');

            li.innerHTML = `
                <span><strong>Humor: ${humor}/5</strong> • Estresse: ${estresse} • Energia: ${energia}</span>
                <span>${hora}</span}
            `;
            listaHistorico.appendChild(li);

            // Barra do gráfico
            let barra = document.createElement('div');
            barra.className = 'barra';
            barra.style.height = `${30 + humor * 10}px`;
            barra.style.background = corBarra(humor);
            barra.setAttribute('data-label', humor);
            historicoBarras.appendChild(barra);

            // Feedback e limpeza parcial
            feedback.textContent = 'Registro realizado (dados apenas nesta sessão).';
            feedback.style.color = '#2e7d69';

            if (observacao) {
                document.getElementById('obs').value = '';
            }
        });
    }

    // Exercício de respiração guiada
    let exerRespiraBtn = document.getElementById('exer-respira');
    let visualRespira = document.getElementById('visual-respira');
    let instrucaoRespirar = document.getElementById('instrucao-respirar');
    let intervaloRespira = null;
    let passosRespira = [
        'Inspire pelo nariz contando até 4.',
        'Segure o ar contando até 4.',
        'Expire lentamente pela boca contando até 4.'
    ];

    if (exerRespiraBtn && visualRespira && instrucaoRespirar) {
        exerRespiraBtn.addEventListener('click', () => {
            // se estiver rodando, parar
            if (intervaloRespira) {
                clearInterval(intervaloRespira);
                intervaloRespira = null;
                visualRespira.classList.remove('active');
                instrucaoRespirar.textContent = 'Exercício pausado. Clique para recomeçar.';
                exerRespiraBtn.textContent = 'Iniciar exercício';
                return;
            }

            let indexPasso = 0;
            visualRespira.classList.add('active');
            instrucaoRespirar.textContent = passosRespira[indexPasso];
            exerRespiraBtn.textContent = 'Pausar exercício';

            intervaloRespira = setInterval(() => {
                indexPasso = (indexPasso + 1) % passosRespira.length;
                instrucaoRespirar.textContent = passosRespira[indexPasso];
            }, 4000); // troca a cada 4s
        });
    }

    // Gerador de dicas (recursos)
    let dicaBtn = document.getElementById('gerar-dica');
    let textoDica = document.getElementById('dica-diaria');
    let dicas = [
        'Defina um limite claro para o fim do expediente.',
        'Faça uma pausa de 2 minutos longe da tela.',
        'Envie uma mensagem de agradecimento a alguém da equipe.',
        'Organiza rapidamente sua área de trabalho por 3 minutos',
        'Respire fundo 5 vezes antes de responder um e-mail difícil',
        'Faça um alongamento de ombros e pescoço.'
    ];

    if (dicaBtn && textoDica) {
        dicaBtn.addEventListener('click', () => {
            let dicaLista = dicas[Math.floor(Math.random() * dicas.length)];
            textoDica.textContent = dicaLista;
        });
    }
});