export function initGrid() {
    const grid = document.getElementById('grid');

    if (!grid) return;

    const icons = ['🎓', '🔍', '∑', '📖', '🔄', '🎨', '🗒️', '⏱️', '🧭', '📊', '✉️', '🧩'];

    const items = [
        { title: 'Khan Academy', desc: 'Aprenda conceitos no seu ritmo.' },
        { title: 'Google Scholar', desc: 'Encontre pesquisas acadêmicas.' },
        { title: 'Wolfram Alpha', desc: 'Resolva e calcule.' },
        { title: 'Project Gutenberg', desc: 'Milhares de livros clássicos grátis.' },
        { title: 'Quizlet', desc: 'Flashcards e revisão.' },
        { title: 'Canva', desc: 'Crie apresentações.' },
        { title: 'Google Keep', desc: 'Notas rápidas, sempre à mão.' },
        { title: 'Pomofocus', desc: 'Sessões simples de foco Pomodoro.' }
    ];

    function makeCard({ title, desc }) {
        const card = document.createElement('article');
        card.className = 'card';

        const icon = icons[Math.floor(Math.random() * icons.length)];

        card.innerHTML = `
            <div class="card-top">
                <div class="icon">${icon}</div>
                <div class="dots" aria-hidden="true">•••</div>
            </div>
            <div>
                <div class="card-title">${title}</div>
                <div class="card-desc">${desc}</div>
            </div>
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