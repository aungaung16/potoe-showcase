let currentIndex = 0;
let isAnimating = false;
let cart = [];

const formatMMK = (n) => n.toLocaleString('en-US') + ' MMK';

function renderBoxImage(f) {
    return `
        <img
            src="${f.image}"
            alt="${f.name} Potato Chips"
            class="original-box-img"
            draggable="false"
        />
    `;
}

function renderGarnishes(f) {
    const layer = document.getElementById('garnish-layer');
    layer.innerHTML = f.garnishes.map(g => {
        const posStyle = `
            top: ${g.top};
            ${g.left ? `left: ${g.left};` : ''}
            ${g.right ? `right: ${g.right};` : ''}
            font-size: ${g.size};
            --r: ${g.rot}deg;
            --d: ${g.dur};
            ${g.color ? `color: ${g.color};` : ''}
        `;
        return `
            <div class="garnish-item float-anim" data-depth="${g.depth}" style="${posStyle}">
                ${g.label}
            </div>
        `;
    }).join('');
}

function renderIntensity(count) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        html += `<span class="w-5 h-1.5 rounded-full transition-all ${i <= count ? 'bg-white' : 'bg-white/25'}"></span>`;
    }
    return html;
}

function renderRightList() {
    document.getElementById('flavor-list-desk').innerHTML = flavors.map((f, i) => `
        <button onclick="goToFlavor(${i})" class="group flex items-center gap-3 text-right transition-all ${
            i === currentIndex ? 'opacity-100 scale-105' : 'opacity-50 hover:opacity-85'
        }">
            <span class="text-xs font-bold tracking-wider uppercase">${f.name}</span>
            <span class="w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-extrabold transition-all ${
                i === currentIndex
                    ? 'bg-white text-[#111111] border-white'
                    : 'bg-transparent text-white border-white/40 group-hover:border-white'
            }">${f.no}</span>
        </button>
    `).join('');
}

function renderMobilePills() {
    const el = document.getElementById('flavor-pills-mob');
    if (!el) return;
    el.innerHTML = flavors.map((f, i) => `
        <button onclick="goToFlavor(${i})" class="shrink-0 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase transition-all ${
            i === currentIndex
                ? 'bg-white text-[#111111] shadow'
                : 'bg-white/12 text-white/80 border border-white/20'
        }">${f.no} ${f.name.split(' ')[0]}</button>
    `).join('');
}

function renderDots() {
    document.getElementById('nav-dots').innerHTML = flavors.map((_, i) => `
        <button onclick="goToFlavor(${i})" aria-label="Go to flavor ${i + 1}" class="h-1.5 rounded-full transition-all duration-300 ${
            i === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
        }"></button>
    `).join('');
}

function applyFlavor(index) {
    const f = flavors[index];
    document.getElementById('stage').style.background = f.stageBg;
    document.getElementById('bg-word').textContent = f.bgWord;
    document.getElementById('box-front-content').innerHTML = renderBoxImage(f);

    // Desktop info
    document.getElementById('flavor-no-desk').textContent = `${f.no} / 06`;
    document.getElementById('flavor-tag-desk').textContent = f.tag;
    document.getElementById('flavor-title-desk').textContent = f.name;
    document.getElementById('flavor-desc-desk').textContent = f.desc;
    document.getElementById('flavor-price-desk').textContent = formatMMK(f.price);
    document.getElementById('intensity-desk').innerHTML = renderIntensity(f.intensity);

    // Mobile info
    document.getElementById('flavor-no-mob').textContent = `${f.no} / 06`;
    document.getElementById('flavor-tag-mob').textContent = f.tag;
    document.getElementById('flavor-title-mob').textContent = f.name;
    document.getElementById('flavor-desc-mob').textContent = f.desc;
    document.getElementById('flavor-price-mob').textContent = formatMMK(f.price);

    // Retrigger info animation
    const infoDesk = document.getElementById('info-block-desktop');
    infoDesk.classList.remove('info-anim');
    void infoDesk.offsetWidth;
    infoDesk.classList.add('info-anim');

    renderGarnishes(f);
    renderRightList();
    renderMobilePills();
    renderDots();
}

window.goToFlavor = function(newIndex, dir = null) {
    if (isAnimating || newIndex === currentIndex) return;
    isAnimating = true;
    const direction = dir || (newIndex > currentIndex ? 'next' : 'prev');

    const pivot = document.getElementById('box-pivot');
    const bgWord = document.getElementById('bg-word');

    pivot.classList.add(direction === 'next' ? 'flip-out-next' : 'flip-out-prev');
    bgWord.classList.remove('word-enter');
    bgWord.classList.add(direction === 'next' ? 'word-exit-next' : 'word-exit-prev');

    setTimeout(() => {
        currentIndex = (newIndex + flavors.length) % flavors.length;
        applyFlavor(currentIndex);
        pivot.classList.remove('flip-out-next', 'flip-out-prev');
        bgWord.classList.remove('word-exit-next', 'word-exit-prev');
        bgWord.classList.add('word-enter');
        setTimeout(() => { isAnimating = false; }, 380);
    }, 340);
};

document.getElementById('next-btn').addEventListener('click', () => {
    goToFlavor((currentIndex + 1) % flavors.length, 'next');
});
document.getElementById('prev-btn').addEventListener('click', () => {
    goToFlavor((currentIndex - 1 + flavors.length) % flavors.length, 'prev');
});

// Keyboard Arrow Navigation
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToFlavor((currentIndex + 1) % flavors.length, 'next');
    if (e.key === 'ArrowLeft') goToFlavor((currentIndex - 1 + flavors.length) % flavors.length, 'prev');
});

// Touch Swipe Navigation
let touchStartX = 0;
const stageEl = document.getElementById('stage');
stageEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
stageEl.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 55) {
        if (diff < 0) goToFlavor((currentIndex + 1) % flavors.length, 'next');
        else goToFlavor((currentIndex - 1 + flavors.length) % flavors.length, 'prev');
    }
}, { passive: true });

// Smooth Mouse-Move Parallax for Original Box Image & Floating Garnishes
const boxCard = document.getElementById('box-card');
stageEl.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    boxCard.style.transform = `translate3d(${x * -18}px, ${y * -14}px, 0) rotate(${x * 5}deg) scale(1.02)`;

    document.querySelectorAll('.garnish-item').forEach(el => {
        const depth = parseFloat(el.dataset.depth || 20);
        el.style.marginLeft = `${x * depth * -1.1}px`;
        el.style.marginTop = `${y * depth * -1.1}px`;
    });
});

stageEl.addEventListener('mouseleave', () => {
    boxCard.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
});

// Toast notification
let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    t.classList.remove('opacity-0', 'translate-y-2');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('opacity-0', 'translate-y-2'), 2400);
}

// Shopping Bag Cart Logic
function addCurrentToCart() {
    const f = flavors[currentIndex];
    const existing = cart.find(i => i.id === f.id);
    if (existing) existing.qty += 1;
    else cart.push({ id: f.id, qty: 1 });
    updateCartUI();
    showToast(`${f.name} ခြင်းတောင်းထဲ ထည့်ပြီးပါပြီ`);
}

document.getElementById('add-btn-desk').addEventListener('click', addCurrentToCart);
document.getElementById('add-btn-mob').addEventListener('click', addCurrentToCart);

window.changeQty = function(id, delta) {
    const existing = cart.find(i => i.id === id);
    if (!existing) return;
    existing.qty += delta;
    if (existing.qty <= 0) cart = cart.filter(i => i.id !== id);
    updateCartUI();
};

function updateCartUI() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cart-badge').textContent = totalQty;

    const container = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');
    let subtotal = 0;

    if (!cart.length) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-16 text-white/40">
                <i data-lucide="shopping-bag" class="w-10 h-10 mb-3 stroke-[1.5]"></i>
                <p class="text-sm font-semibold text-white/75">ခြင်းတောင်းထဲတွင် ပစ္စည်းမရှိသေးပါ</p>
                <p class="text-xs mt-1">နှစ်သက်ရာ အရသာကို ရွေးချယ်ထည့်သွင်းနိုင်ပါတယ်</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        container.innerHTML = cart.map(ci => {
            const f = flavors.find(x => x.id === ci.id);
            subtotal += f.price * ci.qty;
            return `
                <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div class="flex items-center gap-3 min-w-0">
                        <img src="${f.image}" alt="${f.name}" class="w-11 h-11 rounded-xl shrink-0 object-contain bg-white/10 p-1" />
                        <div class="min-w-0">
                            <p class="text-sm font-bold text-white truncate">${f.name}</p>
                            <p class="text-xs text-white/55">${formatMMK(f.price)}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0 bg-white/10 rounded-full px-1.5 py-1">
                        <button onclick="changeQty('${ci.id}', -1)" class="w-6 h-6 rounded-full hover:bg-white/20 text-sm font-bold flex items-center justify-center">-</button>
                        <span class="text-xs font-bold w-4 text-center">${ci.qty}</span>
                        <button onclick="changeQty('${ci.id}', 1)" class="w-6 h-6 rounded-full hover:bg-white/20 text-sm font-bold flex items-center justify-center">+</button>
                    </div>
                </div>
            `;
        }).join('');
        checkoutBtn.disabled = false;
    }

    document.getElementById('cart-subtotal').textContent = formatMMK(subtotal);
    lucide.createIcons();
}

const drawer = document.getElementById('cart-drawer');
const backdrop = document.getElementById('cart-backdrop');
const openCart = () => { backdrop.classList.remove('hidden'); drawer.classList.remove('translate-x-full'); };
const closeCart = () => { backdrop.classList.add('hidden'); drawer.classList.add('translate-x-full'); };
document.getElementById('open-cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart-btn').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (!cart.length) return;
    cart = [];
    updateCartUI();
    closeCart();
    showToast('အော်ဒါ အောင်မြင်စွာ တင်ပြီးပါပြီ! ကျေးဇူးတင်ပါတယ်။');
});

// Init
applyFlavor(0);
updateCartUI();
lucide.createIcons();

// Full-Screen PotOe Logo Splash Preloader Dismiss
(function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const displayMs = 1000;
    const startTime = Date.now();
    let dismissed = false;

    function hidePreloader() {
        if (dismissed) return;
        dismissed = true;
        const elapsed = Date.now() - startTime;
        const wait = Math.max(0, displayMs - elapsed);

        setTimeout(() => {
            preloader.classList.add('is-done');
            setTimeout(() => {
                preloader.style.display = 'none';
                preloader.remove();
            }, 480);
        }, wait);
    }

    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader, { once: true });
        setTimeout(hidePreloader, 1900);
    }
})();
