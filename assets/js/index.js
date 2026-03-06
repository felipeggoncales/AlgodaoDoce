// OPEN & CLOSE MENU
const openMenu = document.getElementById('open-menu');
const closeMenu = document.getElementById('close-menu');

// MENU E OVERLAY
const overlay = document.querySelector('.overlay');
const menu = document.querySelector('.menu');

// FUNÇÃO PADRÃO PARA ANIMATION END
function addAnimationEnd(container, display) {
    // ADICIONA EVENTO DE ANIMATION END
    container.addEventListener('animationend', () => {
        // DEFINE O ESTADO DO DIPSLAY
        container.style.display = display;
    })
}

// FUNCTION OPEN MENU

function onClickOpenMenu() {

    addAnimationEnd(overlay, 'flex');
    addAnimationEnd(menu, 'flex');

    overlay.style.display = 'flex';
    overlay.style.animation = 'showOverlay 0.8s';

    menu.style.display = 'flex';
    menu.style.animation = 'showMenu 0.8s';

}

// FUNCTION CLOSE MENU

function onClickCloseMenu() {

    addAnimationEnd(overlay, 'none');
    addAnimationEnd(menu, 'none');

    overlay.style.animation = 'hideOverlay 2s';

    menu.style.animation = 'hideMenu 2.5s';

}

// GARANTE QUE AO CARREGAR A PÁGINA IRÁ ADICIONAR OS EVENTOS
document.addEventListener('DOMContentLoaded', () => {
    
    // ADICIONA EVENTO DE CLICK PARA ABRIR MENU
    openMenu.addEventListener('click', onClickOpenMenu);

    // ADICIONA EVENTO CLICK PARA FECHAR MENU
    closeMenu.addEventListener('click', onClickCloseMenu);

})