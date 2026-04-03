document.addEventListener('DOMContentLoaded', function () {

    const categoriesContainer = document.getElementById('dynamic-categories');
    const menuGrid = document.getElementById('dynamic-menu');
    const seeMoreBtn = document.querySelector('.btn-outline');

    if (!categoriesContainer || !menuGrid || typeof menuData === 'undefined') return;

    const PAGE_SIZE = 6; // 👈 IMPORTANT (tumhare design me 4 cards load ho rahe the)
    const SKELETON_COUNT = 6;

    let activeCategory = menuData.categories[0].id;
    let visibleCount = PAGE_SIZE;

    // ── Skeleton ─────────────────────────────────────────
    function renderSkeletons(count) {
        menuGrid.innerHTML = Array.from({ length: count }).map(() => `
            <article class="menu-card skeleton-card">
                <div class="skeleton skeleton-image"></div>
                <div class="card-content">
                    <div class="skeleton skeleton-title"></div>
                    <div class="skeleton skeleton-line"></div>
                    <div class="skeleton skeleton-line short"></div>
                    <div class="skeleton skeleton-price"></div>
                </div>
            </article>
        `).join('');
    }

    // ── Card ────────────────────────────────────────────
    function renderCard(item) {
        const imageBlock = item.image
            ? `<div class="card-image"><img src="${item.image}" alt="${item.name}"></div>`
            : `<div class="card-image no-image"></div>`;

        return `
            <article class="menu-card" data-category="${item.categoryId}">
                ${imageBlock}
                <div class="card-content">
                    <h3>${item.name}</h3>
                    ${item.description ? `<p class="item-desc">${item.description}</p>` : ''}
                    <div class="item-price">${item.price}</div>
                </div>
            </article>
        `;
    }

    // ── Render Menu ─────────────────────────────────────
    function renderMenu(categoryId) {
        renderSkeletons(SKELETON_COUNT);

        setTimeout(() => {
            const filtered = menuData.items.filter(item => item.categoryId === categoryId);
            const visible = filtered.slice(0, visibleCount);

            menuGrid.innerHTML = visible.map(renderCard).join('');

            // ✅ FIX: always control button here
            if (seeMoreBtn) {
                if (filtered.length > visibleCount) {
                    seeMoreBtn.style.display = 'inline-block';
                } else {
                    seeMoreBtn.style.display = 'none';
                }
            }

        }, 400);
    }

    // ── Categories ──────────────────────────────────────
    function renderCategories() {
        categoriesContainer.innerHTML = menuData.categories.map(cat => `
            <button class="pill ${cat.id === activeCategory ? 'active' : ''}" data-id="${cat.id}">
                ${cat.name}
            </button>
        `).join('');

        categoriesContainer.querySelectorAll('.pill').forEach(btn => {
            btn.addEventListener('click', function () {
                activeCategory = this.dataset.id;
                visibleCount = PAGE_SIZE;

                categoriesContainer.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
                this.classList.add('active');

                renderMenu(activeCategory);
            });
        });
    }

    // ── See More ────────────────────────────────────────
    if (seeMoreBtn) {
        seeMoreBtn.addEventListener('click', function () {
            visibleCount += PAGE_SIZE;
            renderMenu(activeCategory);
        });
    }

    // ── Init ────────────────────────────────────────────
    renderCategories();
    renderMenu(activeCategory);

});