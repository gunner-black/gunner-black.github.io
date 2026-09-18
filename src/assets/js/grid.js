function grid() {
    const grid = document.getElementById('grid');
    
    const icons = [''];

    const items = [
        { title: 'name', desc: 'description' }
    ];

    function makeCard({title, desc}) {
        const el = document.createElement('div');
        el.className = 'card';
        const icon = icons[Math.floor(Math.random()*icons.length)];
        el.innerHTML = `
            <div class="card-top">
                <div class="icon">${icon}</div>
                <div class="dots">•••</div>
            </div>
            <div>
                <div class="card-title">${title}</div>
                <div class="card-desc">${desc}</div>
            </div>
        `;
        return el;
    }

    items.forEach(it => grid.appendChild(makeCard(it)));

    function getColumnCount() {
        const style = window.getComputedStyle(grid);
        return style.gridTemplateColumns.split(' ').length;
    }

    function rebalance() {
        const cards = Array.from(grid.children);
        cards.forEach(c => c.classList.remove('span-2', 'span-3'));

        const cols = getColumnCount();
        if (cols <= 1 || cards.length === 0) return;

        const remainder = cards.length % cols;
        if (remainder === 0) return; 

        const missing = cols - remainder;
        const lastRow = cards.slice(-remainder);

        let toFill = missing;
        let i = lastRow.length - 1;

        while (toFill > 0 && i >= 0){
            const extra = Math.min(2, toFill);
            lastRow[i].classList.add(extra === 2 ? 'span-3' : 'span-2');
            toFill -= extra;
            i--;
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