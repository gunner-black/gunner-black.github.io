/* 
    Escalar esse código para puxar dados dos meus repositórios no github e criar cards. 

    Criar dentro de componente:
    <div class="name" id="name"></div>

    iniciação na página:
    import { initGrid } from '/src/assets/js/grid.js';
    initGrid();

*/

export function initGrid() {
    const grid = document.getElementById('grid');

    if (!grid) return;

    const icons = ['<i class="fa-solid fa-book"></i>', '<i class="fa-solid fa-compass-drafting"></i>', '<i class="fa-solid fa-gear"></i>'];

    const items = [
        { title: 'Khan Academy', desc: 'Aprenda conceitos no seu ritmo.', link: 'https://www.google.com/' },
        { title: 'Google Scholar', desc: 'Encontre pesquisas acadêmicas.', link: '#' },
        { title: 'Wolfram Alpha', desc: 'Resolva e calcule.', link: '#' },
        { title: 'Project Gutenberg', desc: 'Milhares de livros clássicos grátis.', link: '#' },
        { title: 'Quizlet', desc: 'Flashcards e revisão.', link: '#' },
        { title: 'Canva', desc: 'Crie apresentações.', link: '#' }
    ];

    function makeCard({ title, desc, link }) {
        const card = document.createElement('article');
        card.className = 'card';

        const icon = icons[Math.floor(Math.random() * icons.length)];

        card.innerHTML = `
            <a href="${link}">
                <div class="card-top">
                    <div class="icon">${icon}</div>
                    <div class="dots" aria-hidden="true">•••</div>
                </div>
                <div>
                    <div class="card-title">${title}</div>
                    <div class="card-desc">${desc}</div>
                </div>
            </a>
        `;

        return card;
    }

    if (!grid.children.length) {
        items.forEach(item => grid.appendChild(makeCard(item)));
    }

    function getColumnCount() {
        return getComputedStyle(grid)
            .gridTemplateColumns
            .split(' ')
            .length;
    }

    function rebalance() {
        const cards = Array.from(grid.children);

        cards.forEach(card => {
            card.classList.remove('span-2', 'span-3');
        });

        const columns = getColumnCount();

        if (columns <= 1 || cards.length === 0) return;

        const remainder = cards.length % columns;

        if (remainder === 0) return;

        let missing = columns - remainder;
        const lastRow = cards.slice(-remainder);

        for (let index = lastRow.length - 1; index >= 0 && missing > 0; index--) {
            const extra = Math.min(2, missing);

            lastRow[index].classList.add(
                extra === 2 ? 'span-3' : 'span-2'
            );

            missing -= extra;
        }
    }

    let resizeTimer;

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(rebalance, 120);
    });

    const observer = new MutationObserver(rebalance);
    observer.observe(grid, { childList: true });

    rebalance();
}