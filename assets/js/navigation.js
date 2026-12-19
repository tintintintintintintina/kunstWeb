
document.addEventListener('DOMContentLoaded', function () {

    const toggle = document.querySelector('.shop-menu-toggle');
    const submenu = document.getElementById('shop-submenu');

    if (!toggle || !submenu) return;

    toggle.addEventListener('click', function () {

        const isOpen =
            toggle.getAttribute('aria-expanded') === 'true';

        toggle.setAttribute('aria-expanded', String(!isOpen));

        submenu.hidden = isOpen;

    });

});
