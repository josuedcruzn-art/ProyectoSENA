

        const toggle = document.getElementById('menu-toggle');
        const menu = document.getElementById('nav-menu');

        toggle.addEventListener('click', () => {
            menu.classList.toggle('open');
        });

        // Filtros de proyectos
        const filtros = document.querySelectorAll('.filtro-btn');
        const tarjetas = document.querySelectorAll('.proyecto-card');

        filtros.forEach(btn => {
            btn.addEventListener('click', () => {
                filtros.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filtro = btn.dataset.filtro;

                tarjetas.forEach(card => {
                    if (filtro === 'todos' || card.dataset.categoria === filtro) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    