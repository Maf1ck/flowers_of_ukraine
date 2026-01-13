document.addEventListener('DOMContentLoaded', () => {
    // Create the accessibility widget
    const widget = document.createElement('div');
    widget.className = 'acc-widget';
    widget.innerHTML = `
        <div class="acc-btn" id="accToggle">♿</div>
        <div class="acc-menu" id="accMenu">
            <h3>Доступність</h3>
            <div class="acc-item" id="contrastToggle">
                <span>Високий контраст (Ч/Б)</span>
                <span class="acc-icon">🌓</span>
            </div>
            <div class="acc-item" id="fontIncrease">
                <span>Збільшити шрифт</span>
                <span class="acc-icon">A+</span>
            </div>
            <div class="acc-item" id="fontDecrease">
                <span>Зменшити шрифт</span>
                <span class="acc-icon">A-</span>
            </div>
            <div class="acc-item" id="fontReset">
                <span>Скинути налаштування</span>
                <span class="acc-icon">↺</span>
            </div>
        </div>
    `;
    document.body.appendChild(widget);

    const toggle = document.getElementById('accToggle');
    const menu = document.getElementById('accMenu');
    const body = document.body;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
    });

    // Contrast Toggle
    document.getElementById('contrastToggle').addEventListener('click', () => {
        body.classList.toggle('high-contrast');
    });

    // Font Sizing
    let fontLevel = 0; // 0: normal, 1: large, 2: extra-large
    const fontClasses = ['', 'large-font', 'extra-large-font'];

    document.getElementById('fontIncrease').addEventListener('click', () => {
        if (fontLevel < 2) {
            body.classList.remove(fontClasses[fontLevel]);
            fontLevel++;
            body.classList.add(fontClasses[fontLevel]);
        }
    });

    document.getElementById('fontDecrease').addEventListener('click', () => {
        if (fontLevel > 0) {
            body.classList.remove(fontClasses[fontLevel]);
            fontLevel--;
            if (fontLevel > 0) body.classList.add(fontClasses[fontLevel]);
        }
    });

    document.getElementById('fontReset').addEventListener('click', () => {
        body.classList.remove('high-contrast', 'large-font', 'extra-large-font');
        fontLevel = 0;
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!widget.contains(e.target)) {
            menu.classList.remove('active');
        }
    });
});
