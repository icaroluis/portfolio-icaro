// script.js
// Alterna o tema e salva no localStorage
function trocarTema() {
  document.body.classList.toggle('tema-claro');
  const modo = document.body.classList.contains('tema-claro') ? 'claro' : 'escuro';
  try { localStorage.setItem('tema', modo); } catch(e) {}
  atualizarIconeTema();
}

// Aplica tema salvo ao carregar
function aplicarTemaInicial() {
  try {
    const salvo = localStorage.getItem('tema');
    if (salvo === 'claro') document.body.classList.add('tema-claro');
  } catch(e) {}
  atualizarIconeTema();
}

// Atualiza ícone do botão
function atualizarIconeTema() {
  const icon = document.getElementById('themeIcon');
  if (!icon) return;
  const claro = document.body.classList.contains('tema-claro');
  icon.textContent = claro ? '☀️' : '🌙';
}

// Atualiza data/hora no rodapé
function atualizarDataHora() {
  const alvo = document.getElementById('dataHora');
  if (alvo) alvo.textContent = new Date().toLocaleString('pt-BR');
}

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
  aplicarTemaInicial();
  atualizarDataHora();
  setInterval(atualizarDataHora, 1000);
});
