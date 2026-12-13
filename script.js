/* =========================================================
   منتجات NAPOLI STORE - الصور محلية داخل مجلد images/
   ========================================================= */
const products = {
    new: [
        { name: "Samsung Galaxy S24", brand: "Samsung", price: "10999 د.م", image: "images/galaxy-s24.jpg" },
        { name: "iPhone 15",          brand: "Apple",   price: "10990 د.م", image: "images/iphone-15.jpg" },
        { name: "Xiaomi 14",          brand: "Xiaomi",  price: "7490 د.م",  image: "images/xiaomi-14.jpg" },
        { name: "Oppo Reno 12",       brand: "Oppo",    price: "5290 د.م",  image: "images/oppo-reno12.jpg" },
        { name: "Realme 12 Pro",      brand: "Realme",  price: "4590 د.م",  image: "images/realme-12pro.jpg" },
        { name: "Infinix Note 40",    brand: "Infinix", price: "2890 د.م",  image: "images/infinix-note40.jpg" }
    ],
    used: [
        { name: "iPhone 13",    brand: "Apple",   price: "5490 د.م", image: "images/iphone-13.jpg" },
        { name: "Samsung S22",  brand: "Samsung", price: "4990 د.م", image: "images/galaxy-s22.jpg" },
        { name: "Xiaomi 12T",   brand: "Xiaomi",  price: "3290 د.م", image: "images/xiaomi-12t.jpg" },
        { name: "Huawei P40",   brand: "Huawei",  price: "2790 د.م", image: "images/huawei-p40.jpg" },
        { name: "Oppo A78",     brand: "Oppo",    price: "1990 د.م", image: "images/oppo-a78.jpg" }
    ],
    accessories: [
        { name: "سماعات Bluetooth",   brand: "أخرى", price: "149 د.م", image: "images/bluetooth.jpg" },
        { name: "شاحن سريع 65W",      brand: "أخرى", price: "150 د.م",  image: "images/charger-65w.jpg" },
        { name: "حافظة حماية",         brand: "أخرى", price: "49 د.م",  image: "images/case.jpg" },
        { name: "باور بانك 20000mAh", brand: "أخرى", price: "179 د.م", image: "images/powerbank.jpg" },
        { name: "ساعة ذكية",           brand: "أخرى", price: "299 د.م", image: "images/smartwatch.jpg" }
    ]
};

const categoryMap = { new: "جديد", used: "مستعمل", accessories: "إكسسوار" };

/* =========================================================
   عرض المنتجات — مع بديل احتياطي إذا فشل تحميل الصورة
   ========================================================= */
function fallbackMarkup(product) {
    const letter = product.brand === 'أخرى' ? '★' : product.brand.charAt(0).toUpperCase();
    return `<div class="img-fallback">${letter}</div>`;
}

function displayProducts(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    products[category].forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">
                ${fallbackMarkup(product)}
                <img src="${product.image}" alt="${product.name}" loading="lazy"
                     onload="const f=this.previousElementSibling; if(f) f.remove();"
                     onerror="this.remove();">
            </div>
            <div class="product-info">
                <div>
                    <span class="badge">${product.brand === 'أخرى' ? 'إكسسوار' : product.brand}</span>
                    <h3>${product.name}</h3>
                    <div class="price">${product.price}</div>
                </div>
                <button type="button" class="btn order-btn"
                        data-type="${categoryMap[category]}"
                        data-brand="${product.brand}"
                        data-model="${product.name}">اطلب الآن</button>
            </div>`;
        container.appendChild(card);
    });
}

/* =========================================================
   اختيار منتج يملأ النموذج تلقائياً
   ========================================================= */
function selectProduct(type, brand, model) {
    const t = document.getElementById('orderType');
    const b = document.getElementById('orderBrand');
    const m = document.getElementById('orderModel');

    if (![...b.options].some(o => o.value === brand)) {
        b.add(new Option(brand, brand));
    }
    t.value = type;
    b.value = brand;
    m.value = model;

    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => m.focus({ preventScroll: true }), 400);
}

/* Event delegation آمن بدل onclick داخل HTML */
document.addEventListener('click', function (e) {
    const btn = e.target.closest('.order-btn');
    if (!btn) return;
    selectProduct(btn.dataset.type, btn.dataset.brand, btn.dataset.model);
});

/* =========================================================
   القائمة الجانبية
   ========================================================= */
function toggleSidebar(force) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const open = typeof force === 'boolean' ? force : !sidebar.classList.contains('active');

    sidebar.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    sidebar.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggleSidebar(false);
});

/* =========================================================
   تشغيل عند تحميل الصفحة
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    displayProducts('new', 'new-products');
    displayProducts('used', 'used-products');
    displayProducts('accessories', 'accessories-products');
});

/* =========================================================
   إرسال الطلب عبر واتساب
   ========================================================= */
const WHATSAPP_NUMBER = "212694854083"; // ← رقمك بدون + وبدون 00

document.getElementById('orderForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(this).entries());

    // تحقق بسيط
    if (!data.name?.trim() || !data.phone?.trim() || !data.city?.trim()
        || !data.type || !data.brand || !data.model?.trim()) {
        alert('المرجو تعبئة جميع الحقول الإلزامية (*)');
        return;
    }

    const message =
        `🛍️ *طلب جديد من موقع NAPOLI STORE*\n\n` +
        `👤 *الاسم:* ${data.name}\n` +
        `📞 *الهاتف:* ${data.phone}\n` +
        `🏙️ *المدينة:* ${data.city}\n` +
        `📦 *النوع:* ${data.type}\n` +
        `🏷️ *العلامة:* ${data.brand}\n` +
        `📱 *الموديل:* ${data.model}\n` +
        `📝 *ملاحظات:* ${data.notes?.trim() || 'لا توجد'}\n\n` +
        `✅ *موافق على التسبق (100 درهم بعد التأكيد)*`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    this.reset();
});
