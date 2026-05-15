
// Menu Hamburguer - Funcionalidade
$(document).ready(function() {
    // Abrir menu ao clicar no ícone hambúrguer
    $('#icone-menu li#menu').click(function() {
        $('#menu-principal').addClass('ativo');
        $('#icone-menu').addClass('aberto');
        $('header nav#nav-esq ul#menu-principal'). addClass ('animate__animated animate__fadeInRight animate__slow')
    });
    
     // Fechar menu ao clicar no X
    $('#icone-menu li#menux').click(function() {
        $('#menu-principal').removeClass('ativo');
        $('#icone-menu').removeClass('aberto');
        $('header nav#nav-esq ul#menu-principal'). addClass ('animate__animated animate__fadeInRight animate__slow')
    });
    });
    
    // Opcional: fechar menu ao clicar em um link
    $('#menu-principal li a').click(function() {
        $('#menu-principal').removeClass('ativo');
        $('#icone-menu').removeClass('aberto');
        

    });

document.addEventListener("click", function(event){

    const menu = document.querySelector("#menu-principal");
    const botao = document.querySelector("#icone-menu");

    if(
        !menu.contains(event.target) &&
        !botao.contains(event.target)
    ) {

        menu.classList.remove("ativo");
        botao.classList.remove("aberto");

    }

});










