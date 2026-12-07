/* KORD // NARYN — LAVENDER EDITION + AUTH */

const FALLBACK_URL = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80";

const REEL_PHOTOS = [
    { src: "https://i.etsystatic.com/14569595/r/il/47c7d5/8799531213/il_fullxfull.8799531213_vo8f.jpg", cap: "Высокогорный мёд · Нарын", prod: "honey", cat: "honey" },
    { src: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80", cap: "Соты и мёд", prod: "honey", cat: "honey" },
    { src: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=80", cap: "Пчёлы на цветах", prod: "honey", cat: "honey" },
    { src: "https://cdn.shopify.com/s/files/1/0719/2369/5846/files/Types_of_Lamb_Cuts_infographic.png?v=1783432243", cap: "Баранина · отрубы", prod: "meat", cat: "meat" },
    { src: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=800&q=80", cap: "Отара на жайлоо", prod: "meat", cat: "meat" },
    { src: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80", cap: "Горные пастбища", prod: "meat", cat: "meat" },
    { src: "https://cdn.mos.cms.futurecdn.net/asq2Hm8xP7jiJoYgC2vFQ-1200-80.jpg", cap: "Ячмень", prod: "grain", cat: "grain" },
    { src: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80", cap: "Пшеничное поле", prod: "grain", cat: "grain" },
    { src: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800&q=80", cap: "Шерсть и руно", prod: "wool", cat: "wool" },
    { src: "https://drivetrucks.com/wp-content/uploads/2019/07/mountains.jpg", cap: "Трасса Нарына", prod: null, cat: "land" },
    { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80", cap: "Тянь-Шань", prod: null, cat: "land" },
    { src: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80", cap: "Сон-Куль", prod: null, cat: "land" },
    { src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80", cap: "Снежные пики", prod: null, cat: "land" },
    { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", cap: "Туман в горах", prod: null, cat: "land" },
    { src: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80", cap: "Серпантин", prod: null, cat: "land" },
    { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", cap: "Вершины", prod: null, cat: "land" }
];

const CURRENCIES = {
    USD: { sym: "$", rate: 1 }, KGS: { sym: "с ", rate: 89 },
    EUR: { sym: "€", rate: 0.92 }, AED: { sym: "د.إ ", rate: 3.67 }
};

const ITEMS = {
    honey: {
        id: "honey", code: "NRN-HON-101", name: "Высокогорный мёд (Нарын)", short: "Горный мёд",
        origin: "Нарынский район · высокогорные пасеки",
        img: "https://i.etsystatic.com/14569595/r/il/47c7d5/8799531213/il_fullxfull.8799531213_vo8f.jpg",
        desc: "Экологичный мёд горного разнотравья. Влажность, чистота и температура под контролем.",
        price: 4200, tempRange: "+5…+20 °C",
        moist: 16.5, res: 9, def: 1.5, temp: 14, hrs: 24, minT: 5, maxT: 20, sens: 0.35,
        markets: {
            eaeu: { label: "ЕАЭС", freight: 350, eta: "4–6 дн.", maxMoist: 20.0, maxRes: 28, maxDef: 5.0, coords: [43.238949, 76.889709], dest: "Алматы / ЕАЭС" },
            uae:  { label: "ОАЭ (Дубай)", freight: 820, eta: "9–13 дн.", maxMoist: 18.0, maxRes: 14, maxDef: 3.0, coords: [25.204849, 55.270782], dest: "Дубай, ОАЭ" },
            eu:   { label: "ЕС", freight: 1150, eta: "12–16 дн.", maxMoist: 17.5, maxRes: 10, maxDef: 2.0, coords: [51.924420, 4.477733], dest: "Роттердам, ЕС" }
        },
        checkpoints: [
            { title: "01. Погрузка в Нарыне", place: "Пасека", status: "Пройдено", info: "Пломба, вес, фото" },
            { title: "02. Лаборатория ОТК", place: "Пост контроля", status: "Пройдено", info: "Влажность и остатки" },
            { title: "03. Транзит", place: "Коридор", status: "В пути", info: "Температура и пломбы" },
            { title: "04. Прибытие", place: "Склад", status: "Ожидается", info: "Сверка QR" }
        ]
    },
    meat: {
        id: "meat", code: "NRN-MEAT-204", name: "Охлаждённая баранина (жайлоо)", short: "Баранина",
        origin: "Жайлоо и хозяйства Нарынской обл.",
        img: "https://cdn.shopify.com/s/files/1/0719/2369/5846/files/Types_of_Lamb_Cuts_infographic.png?v=1783432243",
        desc: "Пастбищное мясо. Критичны холодовая цепь, ветнадзор и сроки.",
        price: 5600, tempRange: "0…+4 °C",
        moist: 67.5, res: 8, def: 1.5, temp: 2, hrs: 18, minT: 0, maxT: 4, sens: 1.7,
        markets: {
            eaeu: { label: "ЕАЭС", freight: 480, eta: "3–5 дн.", maxMoist: 72.0, maxRes: 24, maxDef: 4.0, coords: [43.238949, 76.889709], dest: "Алматы" },
            uae:  { label: "ОАЭ", freight: 980, eta: "6–9 дн.", maxMoist: 70.0, maxRes: 12, maxDef: 2.0, coords: [25.204849, 55.270782], dest: "Дубай" },
            eu:   { label: "ЕС", freight: 1350, eta: "8–12 дн.", maxMoist: 69.0, maxRes: 8, maxDef: 1.5, coords: [51.924420, 4.477733], dest: "Роттердам" }
        },
        checkpoints: [
            { title: "01. Погрузка в холод", place: "Пункт охлаждения", status: "Пройдено", info: "0…+4 °C" },
            { title: "02. Ветконтроль", place: "Пост", status: "Пройдено", info: "Данные проверены" },
            { title: "03. Холодный рейс", place: "Коридор", status: "Контроль", info: "Мониторинг T" },
            { title: "04. Прибытие", place: "Приёмка", status: "Ожидается", info: "Контроль на выгрузке" }
        ]
    },
    grain: {
        id: "grain", code: "NRN-GRN-309", name: "Ячмень и зернобобовые", short: "Зерно",
        origin: "Долины Нарынской обл.",
        img: "https://cdn.mos.cms.futurecdn.net/asq2Hm8xP7jiJoYgC2vFQ-1200-80.jpg",
        desc: "Зерновые и бобовые. Важны влажность, чистота и защита от сырости.",
        price: 680, tempRange: "+5…+22 °C",
        moist: 12.8, res: 14, def: 2.5, temp: 15, hrs: 32, minT: 5, maxT: 22, sens: 0.28,
        markets: {
            eaeu: { label: "ЕАЭС", freight: 160, eta: "5–8 дн.", maxMoist: 14.5, maxRes: 32, maxDef: 5.5, coords: [43.238949, 76.889709], dest: "Алматы" },
            uae:  { label: "ОАЭ", freight: 420, eta: "10–14 дн.", maxMoist: 13.5, maxRes: 18, maxDef: 3.5, coords: [25.204849, 55.270782], dest: "Дубай" },
            eu:   { label: "ЕС", freight: 590, eta: "13–18 дн.", maxMoist: 13.0, maxRes: 12, maxDef: 2.5, coords: [51.924420, 4.477733], dest: "Роттердам" }
        },
        checkpoints: [
            { title: "01. Погрузка", place: "Склад", status: "Пройдено", info: "Пробы, пломбы" },
            { title: "02. Лаборатория", place: "Пост ОТК", status: "Пройдено", info: "Влажность и чистота" },
            { title: "03. Перевозка", place: "Коридор", status: "В пути", info: "Сухость, тара" },
            { title: "04. Прибытие", place: "Склад", status: "Ожидается", info: "Приёмка" }
        ]
    },
    wool: {
        id: "wool", code: "NRN-WOOL-412", name: "Шерсть и войлок (Нарын)", short: "Шерсть",
        origin: "Жайлоо и цеха Нарынской обл.",
        img: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800&q=80",
        desc: "Натуральная шерсть. Важны чистота волокна и защита от загрязнения.",
        price: 1200, tempRange: "+5…+25 °C",
        moist: 11.0, res: 8, def: 2.0, temp: 15, hrs: 30, minT: 5, maxT: 25, sens: 0.22,
        markets: {
            eaeu: { label: "ЕАЭС", freight: 220, eta: "5–7 дн.", maxMoist: 14.0, maxRes: 26, maxDef: 5.0, coords: [43.238949, 76.889709], dest: "Алматы" },
            uae:  { label: "ОАЭ", freight: 560, eta: "10–13 дн.", maxMoist: 13.0, maxRes: 15, maxDef: 3.5, coords: [25.204849, 55.270782], dest: "Дубай" },
            eu:   { label: "ЕС", freight: 760, eta: "13–17 дн.", maxMoist: 12.5, maxRes: 10, maxDef: 2.5, coords: [51.924420, 4.477733], dest: "Роттердам" }
        },
        checkpoints: [
            { title: "01. Стрижка", place: "Жайлоо", status: "Пройдено", info: "Сбор" },
            { title: "02. ОТК", place: "Пост", status: "Пройдено", info: "Влажность" },
            { title: "03. Упаковка", place: "Терминал", status: "В пути", info: "Маркировка" },
            { title: "04. Прибытие", place: "Склад", status: "Ожидается", info: "Приёмка" }
        ]
    }
};

const STAGES = [
    { name: "1. Погрузка", place: "Нарын", img: "https://drivetrucks.com/wp-content/uploads/2019/07/mountains.jpg", text: "Формирование партии, пломбирование, выдача кода." },
    { name: "2. ОТК", place: "Лаборатория", img: "https://cdn.mos.cms.futurecdn.net/asq2Hm8xP7jiJoYgC2vFQ-1200-80.jpg", text: "Анализ влажности, остатков и дефектов." },
    { name: "3. Тара и QR", place: "Терминал", img: "https://i.etsystatic.com/14569595/r/il/47c7d5/8799531213/il_fullxfull.8799531213_vo8f.jpg", text: "Упаковка, маркировка, привязка QR." },
    { name: "4. В пути", place: "Маршрут", img: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80", text: "Контроль температуры и времени движения." },
    { name: "5. Прибытие", place: "Получатель", img: "https://cdn.shopify.com/s/files/1/0719/2369/5846/files/Types_of_Lamb_Cuts_infographic.png?v=1783432243", text: "Проверка QR, приёмка покупателем." }
];

const NARYN_PT = [41.428660, 75.991110];
const ROUTES = {
    eaeu: [
        { pt: [41.428660, 75.991110], name: "Нарын", desc: "Погрузка" },
        { pt: [42.461670, 76.186390], name: "Балыкчи", desc: "Пост" },
        { pt: [43.238949, 76.889709], name: "Алматы", desc: "Рынок ЕАЭС" }
    ],
    uae: [
        { pt: [41.428660, 75.991110], name: "Нарын", desc: "Погрузка" },
        { pt: [42.874630, 74.569870], name: "Бишкек", desc: "Столица" },
        { pt: [35.689198, 51.388973], name: "Тегеран", desc: "Транзит" },
        { pt: [25.204849, 55.270782], name: "Дубай", desc: "ОАЭ" }
    ],
    eu: [
        { pt: [41.428660, 75.991110], name: "Нарын", desc: "Погрузка" },
        { pt: [42.874630, 74.569870], name: "Бишкек", desc: "Столица" },
        { pt: [55.755826, 37.617300], name: "Москва", desc: "Транзит" },
        { pt: [51.924420, 4.477733], name: "Роттердам", desc: "ЕС" }
    ]
};

const CERTIFICATES = [
    { id: "CERT-EAEU-2024-0987", title: "Сертификат соответствия ЕАЭС", issuer: "ЕЭК", date: "2024-09-15", valid: "2027-09-15", icon: "🛡" },
    { id: "CERT-HALAL-2025-112", title: "Halal Certification", issuer: "ESMA", date: "2025-01-20", valid: "2026-01-20", icon: "☪" },
    { id: "CERT-ISO-22000-2024", title: "ISO 22000:2018", issuer: "ISO", date: "2024-06-10", valid: "2027-06-10", icon: "⭐" },
    { id: "CERT-ORGANIC-EU-2025", title: "EU Organic Certificate", issuer: "European Commission", date: "2025-03-01", valid: "2026-03-01", icon: "🌿" }
];

const ACHIEVEMENTS = [
    { id: "first_order", icon: "🛒", title: "Первый заказ", desc: "Оформите первый заказ" },
    { id: "explorer", icon: "🧭", title: "Исследователь", desc: "Просмотрите все 4 продукта" },
    { id: "qr_master", icon: "📱", title: "QR-мастер", desc: "Скачайте QR-код" },
    { id: "route", icon: "🗺", title: "Все маршруты", desc: "Откройте все 3 рынка" },
    { id: "analyst", icon: "📊", title: "Аналитик", desc: "Откройте раздел аналитики" },
    { id: "polyglot", icon: "💱", title: "Мультивалютный", desc: "Смените валюту" },
    { id: "paymaster", icon: "💳", title: "Платёжный мастер", desc: "Оформите 3+ заказа" }
];

const STORE_KEY = "kord_naryn_orders_v6";
const ACH_KEY = "kord_naryn_ach_v6";
const THEME_KEY = "kord_naryn_theme_v6";
const USER_KEY = "kord_naryn_user_v6";
const USERS_DB_KEY = "kord_naryn_users_v6";

const SEED_ORDERS = [
    { id: "KRD-501", prod: "honey", mkt: "eaeu", tons: 10, pay: "Аккредитив (LC)", total: 46410, state: "Оплачено · ОК" },
    { id: "KRD-502", prod: "meat", mkt: "uae", tons: 5, pay: "SWIFT", total: 33558, state: "Оплачено · ОК" }
];

const st = {
    prod: "honey", mkt: "eaeu", stage: 0,
    moist: 16.5, res: 9, def: 1.5, temp: 14, hrs: 24,
    tons: 10, pay: "Аккредитив (LC)",
    orders: readOrders(), currency: "USD",
    theme: readTheme(), achievements: readAch(),
    user: readUser(),
    visitedProducts: new Set(["honey"]), visitedMarkets: new Set(["eaeu"]),
    chartMode: "revenue",
    authTab: "login"
};

let mapObj = null, layerObj = null, truckMarker = null, truckPath = [], truckProgress = 0, truckInterval = null;

/* ============ STORAGE ============ */
function readOrders() {
    try { const d = localStorage.getItem(STORE_KEY); if (!d) return [...SEED_ORDERS]; const a = JSON.parse(d); return Array.isArray(a) && a.length ? a : [...SEED_ORDERS]; }
    catch { return [...SEED_ORDERS]; }
}
function writeOrders() { try { localStorage.setItem(STORE_KEY, JSON.stringify(st.orders)); } catch {} }
function readAch() { try { return JSON.parse(localStorage.getItem(ACH_KEY) || "[]"); } catch { return []; } }
function writeAch() { try { localStorage.setItem(ACH_KEY, JSON.stringify([...st.achievements])); } catch {} }
function readTheme() { try { return localStorage.getItem(THEME_KEY) || "light"; } catch { return "light"; } }
function readUser() { try { const d = localStorage.getItem(USER_KEY); return d ? JSON.parse(d) : null; } catch { return null; } }
function writeUser(u) { try { u ? localStorage.setItem(USER_KEY, JSON.stringify(u)) : localStorage.removeItem(USER_KEY); } catch {} }
function readUsersDb() { try { return JSON.parse(localStorage.getItem(USERS_DB_KEY) || "{}"); } catch { return {}; } }
function writeUsersDb(db) { try { localStorage.setItem(USERS_DB_KEY, JSON.stringify(db)); } catch {} }

/* ============ UTILS ============ */
function wireFallbacks() {
    document.querySelectorAll("img").forEach(img => {
        img.addEventListener("error", () => {
            if (img.dataset.done) return;
            img.dataset.done = "1";
            img.src = FALLBACK_URL;
        });
    });
}
function haversine(a, b) {
    const R = 6371;
    const dLat = (b[0] - a[0]) * Math.PI / 180, dLng = (b[1] - a[1]) * Math.PI / 180;
    const lat1 = a[0] * Math.PI / 180, lat2 = b[0] * Math.PI / 180;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
}
function pathDistance(path) {
    let d = 0;
    for (let i = 0; i < path.length - 1; i++) d += haversine(path[i], path[i + 1]);
    return Math.round(d);
}
function interpolatePath(path, t) {
    if (!path.length) return [0, 0];
    if (path.length === 1) return path[0];
    const totalSegs = path.length - 1, scaled = t * totalSegs;
    const segIdx = Math.min(Math.floor(scaled), totalSegs - 1);
    const segT = scaled - segIdx;
    const a = path[segIdx], b = path[segIdx + 1];
    return [a[0] + (b[0] - a[0]) * segT, a[1] + (b[1] - a[1]) * segT];
}
function fmtMoney(usd) { return `${CURRENCIES[st.currency].sym}${Math.round(usd * CURRENCIES[st.currency].rate).toLocaleString("ru-RU")}`; }
function fmtPrice(usd) { return `${CURRENCIES[st.currency].sym}${Math.round(usd * CURRENCIES[st.currency].rate).toLocaleString("ru-RU")}`; }
function showToast(msg, kind = "ok") {
    const wrap = document.getElementById("toastWrap");
    const t = document.createElement("div");
    t.className = `toast ${kind}`;
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => { t.classList.add("fade"); setTimeout(() => t.remove(), 350); }, 2800);
}
function unlockAchievement(id) {
    if (st.achievements.includes(id)) return;
    st.achievements.push(id);
    writeAch();
    renderAchievements();
    const a = ACHIEVEMENTS.find(x => x.id === id);
    if (a) showToast(`🏆 Достижение: ${a.title}`, "ok");
    renderStats();
}

/* ============ AUTH ============ */
function renderAuthSlot() {
    const slot = document.getElementById("authSlot");
    if (st.user) {
        const initials = (st.user.name || st.user.email).trim().charAt(0).toUpperCase();
        slot.innerHTML = `
            <div class="user-menu">
                <button class="user-btn" id="userBtn">
                    <span class="user-avatar">${initials}</span>
                    <span class="user-name">${st.user.name || st.user.email.split("@")[0]}</span>
                </button>
                <div class="user-dropdown" id="userDropdown">
                    <div class="user-dd-head">
                        <strong>${st.user.name || "Пользователь"}</strong>
                        <small>${st.user.email}</small>
                    </div>
                    <a href="#order-zone" class="user-dd-item" id="userDdOrders">📦 Мои заказы</a>
                    <a href="#achieve-zone" class="user-dd-item" id="userDdAch">🏆 Достижения</a>
                    <button class="user-dd-item user-dd-logout" id="userDdLogout">🚪 Выйти</button>
                </div>
            </div>
        `;
        document.getElementById("userBtn").onclick = (e) => {
            e.stopPropagation();
            document.getElementById("userDropdown").classList.toggle("active");
        };
        document.getElementById("userDdLogout").onclick = logoutUser;
        document.getElementById("userDdOrders").onclick = () => document.getElementById("userDropdown").classList.remove("active");
        document.getElementById("userDdAch").onclick = () => document.getElementById("userDropdown").classList.remove("active");
    } else {
        slot.innerHTML = `<button class="btn-login" id="loginBtn">Войти</button>`;
        document.getElementById("loginBtn").onclick = () => openAuth("login");
    }
}

function openAuth(tab = "login") {
    st.authTab = tab;
    document.getElementById("authModal").classList.add("active");
    switchAuthTab(tab);
    document.getElementById("authError").textContent = "";
    setTimeout(() => document.getElementById("authEmail").focus(), 200);
}
function closeAuth() { document.getElementById("authModal").classList.remove("active"); }

function switchAuthTab(tab) {
    st.authTab = tab;
    document.querySelectorAll(".auth-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
    const nameField = document.getElementById("nameField");
    const submitBtn = document.getElementById("authSubmit");
    const footerText = document.getElementById("authFooterText");
    const switchLink = document.getElementById("authSwitchLink");
    if (tab === "register") {
        nameField.style.display = "block";
        submitBtn.textContent = "Зарегистрироваться";
        footerText.innerHTML = `Уже есть аккаунт? <a href="#" id="authSwitchLink" style="color:var(--rose);font-weight:700;">Войти</a>`;
    } else {
        nameField.style.display = "none";
        submitBtn.textContent = "Войти";
        footerText.innerHTML = `Нет аккаунта? <a href="#" id="authSwitchLink" style="color:var(--rose);font-weight:700;">Зарегистрируйтесь</a>`;
    }
    document.getElementById("authSwitchLink").onclick = (e) => {
        e.preventDefault();
        switchAuthTab(tab === "login" ? "register" : "login");
    };
    document.getElementById("authError").textContent = "";
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("authName").value.trim();
    const email = document.getElementById("authEmail").value.trim().toLowerCase();
    const password = document.getElementById("authPassword").value;
    const errEl = document.getElementById("authError");

    errEl.textContent = "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = "Введите корректный email";
        return;
    }
    if (password.length < 6) {
        errEl.textContent = "Пароль должен содержать минимум 6 символов";
        return;
    }

    const db = readUsersDb();

    if (st.authTab === "register") {
        if (!name) { errEl.textContent = "Введите имя"; return; }
        if (db[email]) { errEl.textContent = "Пользователь с таким email уже существует"; return; }
        db[email] = { name, email, password, createdAt: Date.now() };
        writeUsersDb(db);
        st.user = { name, email };
        writeUser(st.user);
        closeAuth();
        renderAuthSlot();
        renderOrder();
        showToast(`Добро пожаловать, ${name}!`, "ok");
    } else {
        const user = db[email];
        if (!user || user.password !== password) {
            errEl.textContent = "Неверный email или пароль";
            return;
        }
        st.user = { name: user.name, email: user.email };
        writeUser(st.user);
        closeAuth();
        renderAuthSlot();
        renderOrder();
        showToast(`С возвращением, ${user.name}!`, "ok");
    }
    document.getElementById("authForm").reset();
}

function logoutUser() {
    st.user = null;
    writeUser(null);
    renderAuthSlot();
    renderOrder();
    showToast("Вы вышли из аккаунта", "bad");
}

/* ============ CORE ============ */
function freshnessAt(hr) {
    const p = ITEMS[st.prod];
    let rate = 0.09;
    if (st.temp > p.maxT) rate += (st.temp - p.maxT) * p.sens * 0.14;
    else if (st.temp < p.minT) rate += (p.minT - st.temp) * p.sens * 0.12;
    return Math.max(15, Math.min(100, Math.round(100 - hr * rate - st.def * 0.55)));
}
function evalMarketFor(prodId, mktKey, params) {
    const p = ITEMS[prodId], m = p.markets[mktKey];
    const pr = params || { moist: p.moist, res: p.res, def: p.def, temp: p.temp, hrs: p.hrs };
    let score = 100;
    const mOk = pr.moist <= m.maxMoist, rOk = pr.res <= m.maxRes, dOk = pr.def <= m.maxDef;
    let rate = 0.09;
    if (pr.temp > p.maxT) rate += (pr.temp - p.maxT) * p.sens * 0.14;
    else if (pr.temp < p.minT) rate += (p.minT - pr.temp) * p.sens * 0.12;
    const freshEnd = Math.max(15, Math.min(100, Math.round(100 - pr.hrs * rate - pr.def * 0.55)));
    if (!mOk) score -= 24;
    if (!rOk) score -= 28;
    if (!dOk) score -= 20;
    if (freshEnd < 60) score -= 18;
    return { ok: mOk && rOk && dOk && score >= 70, score: Math.max(0, score), freshEnd };
}
function evalMarket(k) { return evalMarketFor(st.prod, k); }

function pickProduct(prodKey) {
    const p = ITEMS[prodKey];
    if (!p) return;
    st.prod = prodKey;
    st.moist = p.moist; st.res = p.res; st.def = p.def; st.temp = p.temp; st.hrs = p.hrs;
    st.visitedProducts.add(prodKey);
    if (st.visitedProducts.size === 4) unlockAchievement("explorer");
    syncForm();
    renderAll();
}
function syncForm() {
    document.getElementById("oProd").value = st.prod;
    document.getElementById("oMkt").value = st.mkt;
    document.getElementById("oTons").value = st.tons;
    document.getElementById("oPay").value = st.pay;
    document.getElementById("iMoist").value = st.moist;
    document.getElementById("iRes").value = st.res;
    document.getElementById("iDef").value = st.def;
    document.getElementById("iTemp").value = st.temp;
    document.getElementById("iHrs").value = st.hrs;
}

function applyTheme() {
    document.documentElement.setAttribute("data-theme", st.theme);
    document.getElementById("themeBtn").innerHTML = st.theme === "dark"
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
    try { localStorage.setItem(THEME_KEY, st.theme); } catch {}
    if (st.chartMode) renderRevenueChart();
}

function initParticles() {
    const canvas = document.getElementById("heroParticles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = canvas.offsetWidth;
    let h = canvas.height = canvas.offsetHeight;
    const particles = [];
    const count = window.innerWidth < 768 ? 20 : 40;
    const colors = ["rgba(157,123,184,", "rgba(201,167,122,", "rgba(184,168,229,", "rgba(201,179,217,"];
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 2 + 0.6, a: Math.random() * 0.5 + 0.3,
            c: colors[Math.floor(Math.random() * colors.length)]
        });
    }
    function draw() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.c + p.a + ")";
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener("resize", () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; });
}

function initCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    if (!glow || window.innerWidth < 768) { if (glow) glow.style.display = "none"; return; }
    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
    function loop() {
        cx += (mx - cx) * 0.12;
        cy += (my - cy) * 0.12;
        glow.style.transform = `translate(${cx - 200}px, ${cy - 200}px)`;
        requestAnimationFrame(loop);
    }
    loop();
}

const TICKER_MSGS = [
    "✦ Партия NRN-HON-101 прошла ОТК · влажность 16.4%",
    "🚚 Нарын → Алматы · фура в пути · ETA 4 ч",
    "✅ Halal-сертификат подтверждён для партии мяса",
    "📊 Средний индекс качества сегодня: 94/100",
    "🌍 Новая заявка: ОАЭ · 12 т мёда",
    "🛡 ISO 22000:2018 обновлён · 3 марта 2026",
    "✦ Хит недели: высокогорный мёд · +28% продаж",
    "🌡 Температурный контроль: 0…+4 °C соблюдается"
];
function initTicker() {
    const el = document.getElementById("tickerContent");
    const list = TICKER_MSGS.join(" · ");
    el.textContent = list + " · " + list;
}

/* COMMAND PALETTE */
const CMD_ITEMS = [
    { id: "sec-reel", label: "Перейти: Фото-лента", icon: "📸", action: () => scrollTo("#photo-reel") },
    { id: "sec-products", label: "Перейти: Продукция", icon: "📦", action: () => scrollTo("#products-zone") },
    { id: "sec-analytics", label: "Перейти: Аналитика", icon: "📊", action: () => scrollTo("#analytics-zone") },
    { id: "sec-compare", label: "Перейти: Сравнение", icon: "🎯", action: () => scrollTo("#compare-zone") },
    { id: "sec-map", label: "Перейти: Карта", icon: "🗺", action: () => scrollTo("#map-zone") },
    { id: "sec-qr", label: "Перейти: QR-трекинг", icon: "📱", action: () => scrollTo("#qr-zone") },
    { id: "sec-order", label: "Перейти: Заказ", icon: "💳", action: () => scrollTo("#order-zone") },
    { id: "sec-lab", label: "Перейти: ОТК", icon: "🧪", action: () => scrollTo("#lab-zone") },
    { id: "sec-calendar", label: "Перейти: Календарь", icon: "📅", action: () => scrollTo("#calendar-zone") },
    { id: "sec-certs", label: "Перейти: Сертификаты", icon: "📜", action: () => scrollTo("#cert-zone") },
    { id: "pick-honey", label: "Продукт: Горный мёд", icon: "🍯", action: () => pickProduct("honey") },
    { id: "pick-meat", label: "Продукт: Баранина", icon: "🥩", action: () => pickProduct("meat") },
    { id: "pick-grain", label: "Продукт: Зерно", icon: "🌾", action: () => pickProduct("grain") },
    { id: "pick-wool", label: "Продукт: Шерсть", icon: "🐑", action: () => pickProduct("wool") },
    { id: "mkt-eaeu", label: "Маршрут: ЕАЭС", icon: "🇰🇿", action: () => switchMarket("eaeu") },
    { id: "mkt-uae", label: "Маршрут: ОАЭ", icon: "🇦🇪", action: () => switchMarket("uae") },
    { id: "mkt-eu", label: "Маршрут: ЕС", icon: "🇪🇺", action: () => switchMarket("eu") },
    { id: "theme", label: "Переключить тему", icon: "🌗", action: () => toggleTheme() },
    { id: "cur-usd", label: "Валюта: USD", icon: "💵", action: () => switchCurrency("USD") },
    { id: "cur-kgs", label: "Валюта: KGS", icon: "💴", action: () => switchCurrency("KGS") },
    { id: "cur-eur", label: "Валюта: EUR", icon: "💶", action: () => switchCurrency("EUR") },
    { id: "cur-aed", label: "Валюта: AED", icon: "💷", action: () => switchCurrency("AED") },
    { id: "auth", label: st.user ? "Профиль / выйти" : "Войти в систему", icon: "🔐", action: () => st.user ? logoutUser() : openAuth("login") },
    { id: "reset", label: "Сброс системы", icon: "🔄", action: () => resetSystem() },
    { id: "track", label: "Трекер заказа", icon: "🔍", action: () => openTracker() },
    { id: "chat", label: "Открыть ассистента", icon: "💬", action: () => openChat() }
];

let cmdFiltered = [...CMD_ITEMS];
let cmdSelected = 0;

function openCmd() {
    document.getElementById("cmdPalette").classList.add("active");
    document.getElementById("cmdInput").value = "";
    document.getElementById("cmdInput").focus();
    cmdFiltered = [...CMD_ITEMS];
    cmdSelected = 0;
    renderCmdList();
}
function closeCmd() { document.getElementById("cmdPalette").classList.remove("active"); }
function renderCmdList() {
    const list = document.getElementById("cmdList");
    if (!cmdFiltered.length) { list.innerHTML = `<div class="cmd-empty">Ничего не найдено</div>`; return; }
    list.innerHTML = cmdFiltered.map((c, i) => `
        <div class="cmd-item ${i === cmdSelected ? "selected" : ""}" data-i="${i}">
            <span class="cmd-icon">${c.icon}</span>
            <span>${c.label}</span>
        </div>
    `).join("");
    list.querySelectorAll(".cmd-item").forEach(el => {
        el.addEventListener("click", () => execCmd(Number(el.dataset.i)));
        el.addEventListener("mouseenter", () => { cmdSelected = Number(el.dataset.i); renderCmdList(); });
    });
}
function execCmd(i) {
    const c = cmdFiltered[i];
    if (!c) return;
    closeCmd();
    c.action();
}
function filterCmd(q) {
    const s = q.trim().toLowerCase();
    cmdFiltered = !s ? [...CMD_ITEMS] : CMD_ITEMS.filter(c => c.label.toLowerCase().includes(s));
    cmdSelected = 0;
    renderCmdList();
}
function scrollTo(sel) { const el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: "smooth" }); }
function switchMarket(k) { st.mkt = k; st.visitedMarkets.add(k); if (st.visitedMarkets.size === 3) unlockAchievement("route"); syncForm(); renderAll(); }
function switchCurrency(c) { st.currency = c; document.getElementById("currencySel").value = c; renderAll(); unlockAchievement("polyglot"); }
function toggleTheme() { st.theme = st.theme === "dark" ? "light" : "dark"; applyTheme(); showToast(`Тема: ${st.theme === "dark" ? "тёмная" : "светлая"}`, "ok"); }
function resetSystem() {
    st.orders = [...SEED_ORDERS]; writeOrders();
    st.mkt = "eaeu"; st.stage = 0; st.tons = 10;
    document.getElementById("payAlert").textContent = "";
    pickProduct("honey");
    showToast("Система сброшена", "ok");
}

/* ============ RENDER ============ */
function renderReel(filter = "all") {
    const el = document.getElementById("photoReelGrid");
    const list = filter === "all" ? REEL_PHOTOS : REEL_PHOTOS.filter(p => p.cat === filter);
    el.innerHTML = list.map(ph => `
        <div class="reel-card" data-src="${ph.src}" data-cap="${ph.cap}" data-prod="${ph.prod || ''}">
            <img src="${ph.src}" alt="${ph.cap}" loading="lazy">
            <div class="reel-cap">${ph.cap}</div>
            ${ph.prod ? `<button class="reel-pick" data-prod="${ph.prod}">→</button>` : ""}
        </div>
    `).join("");
    el.querySelectorAll(".reel-card").forEach(card => {
        card.addEventListener("click", e => {
            if (e.target.classList.contains("reel-pick")) return;
            openLightbox({ src: card.dataset.src, cap: card.dataset.cap, prod: card.dataset.prod || null });
        });
    });
    el.querySelectorAll(".reel-pick").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            pickProduct(btn.dataset.prod);
            showToast(`Выбран: ${ITEMS[btn.dataset.prod].short}`, "ok");
        });
    });
    wireFallbacks();
}

function openLightbox(ph) {
    document.getElementById("lbImg").src = ph.src;
    document.getElementById("lbCap").textContent = ph.cap;
    const prod = ph.prod ? ITEMS[ph.prod] : null;
    const acts = document.getElementById("lbActions");
    if (prod) {
        acts.innerHTML = `<button class="btn-neon btn-sm" id="lbPick">Выбрать: ${prod.short}</button>`;
        document.getElementById("lbPick").onclick = () => {
            pickProduct(ph.prod); closeLightbox();
            showToast(`Выбран: ${prod.short}`, "ok");
        };
    } else acts.innerHTML = "";
    document.getElementById("lightbox").classList.add("active");
}
function closeLightbox() { document.getElementById("lightbox").classList.remove("active"); }

function renderProducts() {
    const el = document.getElementById("productsCards");
    el.innerHTML = Object.values(ITEMS).map(p => `
        <article class="p-card" data-prod="${p.id}">
            <div class="p-img-wrap">
                <img src="${p.img}" alt="${p.name}" loading="lazy">
                <span class="p-badge">${p.code}</span>
            </div>
            <div class="p-body">
                <div>
                    <h3>${p.name}</h3>
                    <p>${p.desc}</p>
                    <div class="p-meta">
                        <span>Режим: <strong>${p.tempRange}</strong></span>
                        <strong class="p-price" data-usd="${p.price}">${fmtPrice(p.price)}/т</strong>
                    </div>
                </div>
                <div class="p-btns">
                    <button type="button" class="btn-neon" style="flex:1" data-order="${p.id}">Заказать</button>
                    <button type="button" class="btn-ghost" data-qr="${p.id}">QR</button>
                </div>
            </div>
        </article>
    `).join("");
    el.querySelectorAll("[data-order]").forEach(b => b.addEventListener("click", () => {
        pickProduct(b.dataset.order);
        scrollTo("#order-zone");
        showToast(`Выбран: ${ITEMS[b.dataset.order].short}`, "ok");
    }));
    el.querySelectorAll("[data-qr]").forEach(b => b.addEventListener("click", () => {
        pickProduct(b.dataset.qr);
        scrollTo("#qr-zone");
    }));
    el.querySelectorAll(".p-card").forEach(card => {
        card.addEventListener("mousemove", e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
        });
        card.addEventListener("mouseleave", () => card.style.transform = "");
    });
    wireFallbacks();
}

function renderStats() {
    const orders = st.orders;
    const total = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const avgScore = Math.round(orders.length ? orders.reduce((s, o) => s + evalMarketFor(o.prod, o.mkt).score, 0) / orders.length : 0);
    document.getElementById("statOrders").textContent = orders.length;
    document.getElementById("statRevenue").textContent = fmtMoney(total);
    document.getElementById("statScore").textContent = (avgScore || "—") + (avgScore ? "/100" : "");
    const transit = Object.values(ITEMS).reduce((acc, p) => acc + p.checkpoints.filter(c => c.status === "В пути" || c.status === "Контроль").length, 0);
    document.getElementById("statTransit").textContent = transit;
    document.getElementById("statAchievements").textContent = `${st.achievements.length}/${ACHIEVEMENTS.length}`;
    const avg = orders.length ? orders.reduce((s, o) => s + o.total, 0) / orders.length : 0;
    document.getElementById("kpiAvg").textContent = fmtMoney(avg);
}

function renderAchievements() {
    const el = document.getElementById("achieveGrid");
    el.innerHTML = ACHIEVEMENTS.map(a => {
        const unlocked = st.achievements.includes(a.id);
        return `
            <div class="ach-card ${unlocked ? "unlocked" : "locked"}">
                <div class="ach-icon">${a.icon}</div>
                <strong>${a.title}</strong>
                <small>${a.desc}</small>
                ${unlocked ? `<span class="ach-badge">✓</span>` : ""}
            </div>
        `;
    }).join("");
}

const REVENUE_DATA = {
    revenue: [42, 58, 51, 73, 89, 95, 88, 112, 128, 145, 138, 162],
    volume: [15, 22, 18, 28, 34, 41, 38, 48, 55, 61, 58, 71],
    forecast: [162, 178, 185, 204, 218, 235, 252, 268, 285, 302, 318, 335]
};
const MONTHS = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];

function renderRevenueChart() {
    const c = document.getElementById("revenueCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const w = c.width, h = c.height;
    ctx.clearRect(0, 0, w, h);
    const data = REVENUE_DATA[st.chartMode];
    const isDark = st.theme === "dark";
    const textColor = isDark ? "#b3a8bf" : "#7d7284";
    const gridColor = isDark ? "rgba(201,179,217,0.15)" : "rgba(157,123,184,0.12)";
    const pL = 55, pR = 20, pT = 20, pB = 36;
    const pW = w - pL - pR, pH = h - pT - pB;
    const maxV = Math.max(...data) * 1.1;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = pT + (pH / 4) * i;
        ctx.beginPath(); ctx.moveTo(pL, y); ctx.lineTo(w - pR, y); ctx.stroke();
        ctx.fillStyle = textColor;
        ctx.font = "11px JetBrains Mono";
        ctx.fillText(Math.round(maxV * (1 - i / 4)), 8, y + 4);
    }
    const stepX = pW / (data.length - 1);
    const pts = data.map((v, i) => [pL + stepX * i, pT + pH - (v / maxV) * pH]);
    const grad = ctx.createLinearGradient(0, pT, 0, pT + pH);
    grad.addColorStop(0, "rgba(157,123,184,0.35)");
    grad.addColorStop(1, "rgba(157,123,184,0)");
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pT + pH);
    pts.forEach(p => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(pts[pts.length - 1][0], pT + pH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
    ctx.strokeStyle = "#9d7bb8";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p[0], p[1], 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#9d7bb8";
        ctx.fill();
        ctx.strokeStyle = isDark ? "#2a2432" : "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
    });
    ctx.fillStyle = textColor;
    ctx.font = "11px Nunito Sans";
    ctx.textAlign = "center";
    MONTHS.forEach((m, i) => ctx.fillText(m, pL + stepX * i, h - 12));
}

function renderRoi() {
    const tons = Number(document.getElementById("roiTons").value) || 10;
    const salePrice = Number(document.getElementById("roiSalePrice").value) || 5500;
    const p = ITEMS[st.prod], m = p.markets[st.mkt];
    const buyTotal = tons * p.price + tons * m.freight + Math.round((tons * p.price + tons * m.freight) * 0.02);
    const sellTotal = tons * salePrice;
    const profit = sellTotal - buyTotal;
    const margin = buyTotal > 0 ? (profit / buyTotal * 100) : 0;
    document.getElementById("roiResult").innerHTML = `
        <div class="roi-row"><span>Закупка+логистика:</span><strong>${fmtMoney(buyTotal)}</strong></div>
        <div class="roi-row"><span>Продажа:</span><strong>${fmtMoney(sellTotal)}</strong></div>
        <div class="roi-row roi-profit"><span>Прибыль:</span><strong>${fmtMoney(profit)}</strong></div>
        <div class="roi-row"><span>Маржинальность:</span><strong class="${margin >= 0 ? 'up' : 'down'}">${margin.toFixed(1)}%</strong></div>
    `;
}

function initMap() {
    const box = document.getElementById("liveMap");
    if (!window.L || mapObj) { updateMap(); return; }
    mapObj = L.map(box, { zoomControl: true, scrollWheelZoom: false }).setView([45, 55], 4);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: "&copy; OSM &copy; CARTO", maxZoom: 14
    }).addTo(mapObj);
    updateMap();
    setTimeout(() => mapObj.invalidateSize(), 200);
}
window.addEventListener("resize", () => { if (mapObj) mapObj.invalidateSize(); });

function updateMap() {
    const p = ITEMS[st.prod], m = p.markets[st.mkt], route = ROUTES[st.mkt], path = route.map(w => w.pt);
    document.querySelectorAll("#routeMarketBtns button").forEach(b => {
        b.className = `${b.dataset.mkt === st.mkt ? "btn-neon" : "btn-ghost"} btn-sm`;
    });
    if (window.L && mapObj) {
        if (layerObj) mapObj.removeLayer(layerObj);
        const markers = route.map((wp, i) => {
            const isFirst = i === 0, isLast = i === route.length - 1;
            const radius = (isFirst || isLast) ? 9 : 6;
            const color = isFirst ? "#c9a77a" : (isLast ? "#6b4c7a" : "#9d7bb8");
            return L.circleMarker(wp.pt, { radius, color, fillColor: "#c9b3d9", fillOpacity: 1, weight: 2 })
                .bindTooltip(`${wp.name} · ${wp.desc}`, { direction: "top", offset: [0, -10] })
                .bindPopup(`<b>${wp.name}</b><br><span style="color:#9d7bb8">${wp.desc}</span>`);
        });
        const curvedPath = [];
        for (let i = 0; i < path.length - 1; i++) {
            const a = path[i], b = path[i + 1];
            for (let t = 0; t < 1; t += 0.05) curvedPath.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        }
        curvedPath.push(path[path.length - 1]);
        const glow = L.polyline(curvedPath, { color: "#9d7bb8", weight: 10, opacity: 0.15 });
        const line = L.polyline(curvedPath, { color: "#9d7bb8", weight: 3, dashArray: "8 8", opacity: 0.85 });
        truckPath = curvedPath;
        truckProgress = 0;
        if (truckMarker) truckMarker.remove();
        truckMarker = L.marker(curvedPath[0], {
            icon: L.divIcon({
                className: "truck-icon",
                html: '<div class="truck-icon-inner">🚚</div>',
                iconSize: [34, 34], iconAnchor: [17, 17]
            })
        });
        layerObj = L.layerGroup([glow, line, ...markers, truckMarker]).addTo(mapObj);
        mapObj.fitBounds(L.latLngBounds(path).pad(0.22));
        startTruckAnimation();
    }
    const dist = pathDistance(path);
    document.getElementById("routeCardInfo").innerHTML = `
        <span class="mono tag-green">${p.code}</span>
        <h3 style="margin-top:8px;">Нарын → ${m.dest}</h3>
        <p style="color:var(--muted);font-size:0.86rem;margin:6px 0 12px;">${p.name}</p>
        <div class="calc-panel">
            <div>Рынок: <strong>${m.label}</strong></div>
            <div>Срок: <strong>${m.eta}</strong></div>
            <div>Расстояние: <strong>${dist.toLocaleString("ru-RU")} км</strong></div>
            <div>Логистика: <strong>${fmtPrice(m.freight)}/т</strong></div>
            <div>Режим: <strong>${p.tempRange}</strong></div>
            <div>Точек: <strong>${route.length}</strong></div>
        </div>
    `;
}
function startTruckAnimation() {
    if (truckInterval) clearInterval(truckInterval);
    truckInterval = setInterval(() => {
        if (!truckMarker || !truckPath.length) return;
        truckProgress = (truckProgress + 0.0018) % 1;
        truckMarker.setLatLng(interpolatePath(truckPath, truckProgress));
    }, 50);
}

function renderStages() {
    const bar = document.getElementById("stagesBar");
    bar.innerHTML = STAGES.map((s, i) => `<button type="button" class="st-btn ${i === st.stage ? "active" : ""}" data-st="${i}">${s.name}</button>`).join("");
    bar.querySelectorAll(".st-btn").forEach(b => b.addEventListener("click", () => { st.stage = Number(b.dataset.st); renderStages(); }));
    const cur = STAGES[st.stage];
    document.getElementById("stageDetailBox").innerHTML = `
        <img src="${cur.img}" alt="${cur.name}">
        <div>
            <span class="mono tag-green">${cur.place}</span>
            <h3 style="margin:8px 0 6px;">${cur.name}</h3>
            <p style="color:var(--muted);font-size:0.9rem;">${cur.text}</p>
        </div>
    `;
    wireFallbacks();
}

function renderQr() {
    const p = ITEMS[st.prod], m = p.markets[st.mkt];
    const text = `${p.code}|${p.id}|${st.mkt}|NARYN`;
    const qrImg = document.getElementById("qrImage");
    if (window.qrcode) {
        const qr = qrcode(0, "M");
        qr.addData(text);
        qr.make();
        qrImg.src = qr.createDataURL(8, 4);
    } else {
        qrImg.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='300' height='300' fill='white'/><text x='150' y='150' text-anchor='middle'>QR…</text></svg>";
    }
    document.getElementById("qrCodeLabel").textContent = p.code;
    document.getElementById("qrProdTitle").textContent = p.name;
    document.getElementById("qrProdSub").textContent = `${p.origin} · Рынок: ${m.label}`;
    const btns = document.getElementById("qrProdBtns");
    btns.innerHTML = Object.values(ITEMS).map(x => `<button type="button" class="${x.id === st.prod ? "btn-neon" : "btn-ghost"} btn-sm" data-pick="${x.id}">${x.short}</button>`).join("");
    btns.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => pickProduct(b.dataset.pick)));
    document.getElementById("cpList").innerHTML = p.checkpoints.map(cp => `
        <div class="cp-row">
            <div><strong>${cp.title}</strong><br><span style="color:var(--muted);font-size:0.8rem;">${cp.place} · ${cp.info}</span></div>
            <span class="badge-state ${cp.status === "Ожидается" ? "bad" : "ok"}">${cp.status}</span>
        </div>
    `).join("");
}

function getOrderMath() {
    const p = ITEMS[st.prod], m = p.markets[st.mkt];
    const tons = Math.max(1, Number(st.tons) || 1);
    const goods = tons * p.price;
    const delivery = tons * m.freight;
    const insurance = Math.round((goods + delivery) * 0.02);
    return { p, m, tons, goods, delivery, insurance, total: goods + delivery + insurance };
}
function renderOrder() {
    const om = getOrderMath();
    const ev = evalMarket(st.mkt);
    const hint = document.getElementById("orderAuthHint");
    const form = document.getElementById("orderForm");
    if (st.user) {
        hint.style.display = "none";
    } else {
        hint.style.display = "flex";
    }
    document.getElementById("calcPanel").innerHTML = `
        <div>Партия (${om.tons} т × ${fmtPrice(om.p.price)}): <strong>${fmtMoney(om.goods)}</strong></div>
        <div>Доставка до ${om.m.label}: <strong>${fmtMoney(om.delivery)}</strong></div>
        <div>ОТК и страхование (2%): <strong>${fmtMoney(om.insurance)}</strong></div>
        <div style="border-top:1px solid var(--line);padding-top:6px;font-size:0.98rem;">
            <strong>Итого: ${fmtMoney(om.total)}</strong>
        </div>
    `;
    document.getElementById("submitPayBtn").textContent = ev.ok
        ? `Оплатить ${fmtMoney(om.total)}`
        : `Оплатить ${fmtMoney(om.total)} (проверить ОТК)`;
    const list = document.getElementById("ordList");
    if (!st.orders.length) {
        list.innerHTML = `<div class="ord-row" style="text-align:center;color:var(--muted);">Пока нет заказов.</div>`;
    } else {
        list.innerHTML = st.orders.map(o => {
            const pr = ITEMS[o.prod], mk = pr.markets[o.mkt];
            return `
                <div class="ord-row">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                        <strong>${o.id} · ${pr.short}</strong>
                        <span class="badge-state ok">${o.state}</span>
                    </div>
                    <div style="color:var(--muted);font-size:0.8rem;margin-top:3px;">${mk.label} · ${o.tons} т · ${o.pay} · <strong>${fmtMoney(o.total)}</strong></div>
                    <div class="ord-actions">
                        <button class="ord-mini" data-track="${o.id}" title="Отследить">🔍</button>
                        <button class="ord-mini" data-del="${o.id}" title="Удалить">×</button>
                    </div>
                </div>
            `;
        }).join("");
        list.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
            st.orders = st.orders.filter(o => o.id !== b.dataset.del);
            writeOrders(); renderOrder(); showToast("Заказ удалён", "bad");
        }));
        list.querySelectorAll("[data-track]").forEach(b => b.addEventListener("click", () => openTracker(b.dataset.track)));
    }
    renderStats();
    renderRoi();
}

function simulatePayment(callback) {
    const modal = document.getElementById("payModal");
    const title = document.getElementById("payModalTitle");
    const sub = document.getElementById("payModalSub");
    const bar = document.getElementById("payModalBar");
    const spinner = document.getElementById("paySpinner");
    const check = document.getElementById("payCheck");
    modal.classList.add("active");
    spinner.style.display = "block"; check.style.display = "none";
    bar.style.width = "0%"; title.textContent = "Обработка платежа…"; sub.textContent = "Проверка реквизитов";
    let p = 0;
    const iv = setInterval(() => {
        p += Math.random() * 14;
        if (p >= 100) {
            p = 100; clearInterval(iv);
            bar.style.width = "100%";
            setTimeout(() => {
                spinner.style.display = "none"; check.style.display = "flex";
                title.textContent = "Платёж подтверждён";
                sub.textContent = "Средства зарезервированы";
                setTimeout(() => { modal.classList.remove("active"); if (callback) callback(); }, 900);
            }, 300);
        } else {
            bar.style.width = p + "%";
            sub.textContent = p > 60 ? "Подтверждение банком…" : p > 30 ? "Резервирование…" : "Проверка реквизитов";
        }
    }, 160);
}

function renderLab() {
    const p = ITEMS[st.prod], m = p.markets[st.mkt], ev = evalMarket(st.mkt);
    document.getElementById("dMoist").textContent = `${st.moist.toFixed(1)}%`;
    document.getElementById("dRes").textContent = `${st.res}`;
    document.getElementById("dDef").textContent = `${st.def.toFixed(1)}%`;
    document.getElementById("dTemp").textContent = `${st.temp > 0 ? "+" + st.temp : st.temp}°C`;
    document.getElementById("dHrs").textContent = `${st.hrs} ч`;

    const arc = document.getElementById("gaugeArc");
    const val = document.getElementById("gaugeValue");
    const lbl = document.getElementById("gaugeLabel");
    const circ = 2 * Math.PI * 90;
    arc.style.strokeDasharray = circ;
    arc.style.strokeDashoffset = circ * (1 - ev.score / 100);
    arc.style.stroke = ev.ok ? "#9d7bb8" : "#c96b7a";
    arc.style.transition = "stroke-dashoffset 0.8s, stroke 0.3s";
    val.textContent = ev.score;
    val.style.color = ev.ok ? "var(--rose)" : "var(--bad)";
    lbl.textContent = ev.ok ? "ДОПУЩЕНО" : "НЕ ПРОХОДИТ";
    lbl.style.color = ev.ok ? "var(--rose)" : "var(--bad)";

    document.getElementById("verdictCard").innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${p.name}</strong>
            <span class="badge-state ${ev.ok ? "ok" : "bad"}">${m.label}</span>
        </div>
        <div class="calc-panel" style="margin-top:12px;">
            <div>Сохранность: <strong>${ev.freshEnd}%</strong></div>
            <div>Режим: <strong>${p.tempRange}</strong></div>
        </div>
    `;

    document.getElementById("mktTable").innerHTML = `
        <thead><tr><th>Рынок</th><th>Влажность</th><th>Остатки</th><th>Дефекты</th><th>Индекс</th><th>Статус</th></tr></thead>
        <tbody>${Object.keys(p.markets).map(k => {
            const it = p.markets[k], r = evalMarket(k);
            return `<tr>
                <td><strong>${it.label}</strong></td>
                <td>≤ ${it.maxMoist}% (${st.moist.toFixed(1)}%)</td>
                <td>≤ ${it.maxRes} (${st.res})</td>
                <td>≤ ${it.maxDef}% (${st.def.toFixed(1)}%)</td>
                <td><strong>${r.score}</strong></td>
                <td><span class="badge-state ${r.ok ? "ok" : "bad"}">${r.ok ? "OK" : "Нет"}</span></td>
            </tr>`;
        }).join("")}</tbody>
    `;

    const bc = document.getElementById("barCanvas"), bctx = bc.getContext("2d");
    const bw = bc.width, bh = bc.height;
    bctx.clearRect(0, 0, bw, bh);
    document.getElementById("bTag").textContent = m.label;
    const bars = [
        { lbl: "Влажность", rat: st.moist / m.maxMoist },
        { lbl: "Остатки", rat: st.res / m.maxRes },
        { lbl: "Дефекты", rat: st.def / m.maxDef }
    ];
    const pL = 48, pR = 20, pT = 24, pB = 36, pH = bh - pT - pB, maxR = 1.5;
    const limY = pT + pH - (1 / maxR) * pH;
    bctx.strokeStyle = "#c9a77a"; bctx.setLineDash([5, 5]);
    bctx.beginPath(); bctx.moveTo(pL, limY); bctx.lineTo(bw - pR, limY); bctx.stroke(); bctx.setLineDash([]);
    const bW = 70, gap = (bw - pL - pR - bars.length * bW) / (bars.length + 1);
    bars.forEach((b, i) => {
        const cl = Math.max(0, Math.min(maxR, b.rat));
        const hBar = (cl / maxR) * pH;
        const x = pL + gap + i * (bW + gap);
        const y = pT + pH - hBar;
        bctx.fillStyle = b.rat > 1 ? "#c96b7a" : "#9d7bb8";
        bctx.fillRect(x, y, bW, hBar);
        bctx.fillStyle = "#2d2833"; bctx.font = "bold 12px sans-serif";
        bctx.fillText(`${Math.round(b.rat * 100)}%`, x + 16, y - 6);
        bctx.fillStyle = "#7d7284"; bctx.font = "12px sans-serif";
        bctx.fillText(b.lbl, x + 6, bh - 13);
    });

    const lc = document.getElementById("lineCanvas"), lctx = lc.getContext("2d");
    const lw = lc.width, lh = lc.height;
    lctx.clearRect(0, 0, lw, lh);
    const lL = 44, lR = 20, lT = 20, lB = 34, lW = lw - lL - lR, lH = lh - lT - lB;
    lctx.strokeStyle = "rgba(157,123,184,0.2)"; lctx.lineWidth = 1;
    [0, 50, 100].forEach(v => {
        const y = lT + lH - (v / 100) * lH;
        lctx.beginPath(); lctx.moveTo(lL, y); lctx.lineTo(lw - lR, y); lctx.stroke();
        lctx.fillStyle = "#7d7284"; lctx.font = "11px sans-serif";
        lctx.fillText(`${v}%`, 8, y + 4);
    });
    const maxH = Math.max(24, st.hrs), steps = 24;
    const grad = lctx.createLinearGradient(0, lT, 0, lT + lH);
    grad.addColorStop(0, "rgba(157,123,184,0.35)");
    grad.addColorStop(1, "rgba(157,123,184,0)");
    lctx.beginPath();
    for (let s = 0; s <= steps; s++) {
        const hr = (s / steps) * maxH, fr = freshnessAt(hr);
        const x = lL + (s / steps) * lW, y = lT + lH - (fr / 100) * lH;
        if (s === 0) lctx.moveTo(x, y); else lctx.lineTo(x, y);
    }
    lctx.strokeStyle = "#9d7bb8"; lctx.lineWidth = 2.5; lctx.stroke();
    lctx.lineTo(lw - lR, lT + lH); lctx.lineTo(lL, lT + lH); lctx.closePath();
    lctx.fillStyle = grad; lctx.fill();
    document.getElementById("lTag").textContent = `${freshnessAt(st.hrs)}%`;
}

function renderCompare() {
    const mktKeys = ["eaeu", "uae", "eu"];
    const mktLabels = ["ЕАЭС", "ОАЭ", "ЕС"];
    const prodColors = { honey: "#c9a77a", meat: "#9d7bb8", grain: "#a8c4a8", wool: "#b8a8e5" };
    const rc = document.getElementById("radarCanvas"), ctx = rc.getContext("2d");
    const w = rc.width, h = rc.height;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.36, N = mktKeys.length;
    const angle = i => (Math.PI * 2 / N) * i - Math.PI / 2;
    for (let ring = 1; ring <= 4; ring++) {
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
            const a = angle(i % N), r = (R / 4) * ring;
            const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.strokeStyle = "rgba(157,123,184,0.2)"; ctx.stroke();
    }
    for (let i = 0; i < N; i++) {
        const a = angle(i);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.strokeStyle = "rgba(157,123,184,0.3)"; ctx.stroke();
        ctx.fillStyle = "#2d2833"; ctx.font = "bold 13px Nunito Sans";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(mktLabels[i], cx + Math.cos(a) * (R + 26), cy + Math.sin(a) * (R + 26));
    }
    Object.keys(ITEMS).forEach(prodKey => {
        const color = prodColors[prodKey];
        ctx.beginPath();
        mktKeys.forEach((mk, i) => {
            const score = evalMarketFor(prodKey, mk).score;
            const a = angle(i), r = (score / 100) * R;
            const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = color + "30"; ctx.fill();
        ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();
        mktKeys.forEach((mk, i) => {
            const score = evalMarketFor(prodKey, mk).score;
            const a = angle(i), r = (score / 100) * R;
            ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = color; ctx.fill();
        });
    });
    document.getElementById("compareTable").innerHTML = `
        <thead><tr><th>Продукт</th><th>ЕАЭС</th><th>ОАЭ</th><th>ЕС</th><th>Ср.</th></tr></thead>
        <tbody>${Object.values(ITEMS).map(p => {
            const scores = mktKeys.map(mk => evalMarketFor(p.id, mk).score);
            const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
            return `<tr><td><strong style="color:${prodColors[p.id]}">${p.short}</strong></td><td>${scores[0]}</td><td>${scores[1]}</td><td>${scores[2]}</td><td><strong>${avg}</strong></td></tr>`;
        }).join("")}</tbody>
    `;
    document.getElementById("compareLegend").innerHTML = Object.entries(prodColors).map(([k, c]) =>
        `<span class="leg-item"><span class="leg-dot" style="background:${c}"></span>${ITEMS[k].short}</span>`
    ).join("");
}

function renderCalendar() {
    const el = document.getElementById("calendarGrid");
    const today = new Date();
    const items = [];
    for (let i = 0; i < 14; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        const day = d.getDate();
        const wd = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"][d.getDay()];
        const seed = (i * 7 + d.getMonth()) % 10;
        let type = null, label = "";
        if (seed === 0) { type = "loading"; label = "Погрузка"; }
        else if (seed === 3) { type = "arrived"; label = "Прибытие"; }
        else if (seed === 5 || seed === 7) { type = "transit"; label = "В пути"; }
        items.push({ day, wd, type, label, isToday: i === 0 });
    }
    el.innerHTML = items.map(it => `
        <div class="cal-day ${it.type || ""} ${it.isToday ? "today" : ""}">
            <div class="cal-wd">${it.wd}</div>
            <div class="cal-num">${it.day}</div>
            ${it.type ? `<div class="cal-label">${it.label}</div>` : `<div class="cal-label empty">—</div>`}
        </div>
    `).join("");
}

function renderCerts() {
    const el = document.getElementById("certGrid");
    el.innerHTML = CERTIFICATES.map((c, i) => `
        <div class="cert-card">
            <div class="cert-icon">${c.icon}</div>
            <div class="cert-body">
                <span class="mono" style="color:var(--rose);font-size:0.72rem;">${c.id}</span>
                <h3>${c.title}</h3>
                <p style="color:var(--muted);font-size:0.82rem;">${c.issuer}</p>
                <div class="cert-meta">
                    <span>Выдан: <strong>${c.date}</strong></span>
                    <span>До: <strong>${c.valid}</strong></span>
                </div>
            </div>
            <button class="btn-neon btn-sm cert-download" data-i="${i}">⬇ Скачать</button>
        </div>
    `).join("");
    el.querySelectorAll(".cert-download").forEach(b => b.addEventListener("click", () => {
        const c = CERTIFICATES[Number(b.dataset.i)];
        const content = `KORD // NARYN\n${c.title}\nID: ${c.id}\nIssuer: ${c.issuer}\nВыдан: ${c.date}\nДействителен до: ${c.valid}\n`;
        const blob = new Blob([content], { type: "text/plain" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${c.id}.txt`;
        a.click();
        showToast(`Сертификат ${c.id} скачан`, "ok");
    }));
}

function openTracker(id) {
    document.getElementById("trackerModal").classList.add("active");
    const inp = document.getElementById("trackerInput");
    inp.value = id || "";
    if (id) searchTracker();
    else inp.focus();
}
function searchTracker() {
    const id = document.getElementById("trackerInput").value.trim().toUpperCase();
    const res = document.getElementById("trackerResult");
    const order = st.orders.find(o => o.id.toUpperCase() === id);
    if (!order) { res.innerHTML = `<div class="tracker-empty">❌ Заказ ${id || "—"} не найден</div>`; return; }
    const p = ITEMS[order.prod], m = p.markets[order.mkt];
    const cps = p.checkpoints;
    res.innerHTML = `
        <div class="tracker-order">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <strong>${order.id}</strong>
                <span class="badge-state ok">${order.state}</span>
            </div>
            <p style="color:var(--muted);font-size:0.85rem;margin-bottom:10px;">${p.name} · ${order.tons} т · ${m.label}</p>
            <div class="tracker-timeline">
                ${cps.map(cp => `
                    <div class="tracker-step ${cp.status === "Ожидается" ? "pending" : "done"}">
                        <div class="tracker-dot"></div>
                        <div class="tracker-info"><strong>${cp.title}</strong><small>${cp.place}</small></div>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

const CHAT_RESPONSES = {
    honey: "🍯 Наш мёд — горное разнотравье Нарына. Влажность 16.5%, прошёл ОТК под ЕАЭС, ОАЭ и ЕС. Цена $4 200/т. Хотите заказать?",
    delivery: "🚚 Доставка: ЕАЭС 4–6 дней ($350/т), ОАЭ 9–13 дней ($820/т), ЕС 12–16 дней ($1 150/т). Все маршруты с контролем температуры.",
    cert: "📜 У нас есть: сертификат ЕАЭС, Halal, ISO 22000:2018 и EU Organic. Все скачиваются в разделе «Сертификаты».",
    order: "💳 Чтобы заказать: сначала войдите в аккаунт, затем выберите продукт → рынок → объём → способ оплаты. Мы принимаем LC, SWIFT и карты.",
    default: "Я помогу с выбором продукта, расчётом доставки и оформлением. Спросите про мёд, баранину, зерно, шерсть, сертификаты или доставку."
};
function openChat() { document.getElementById("chatPanel").classList.add("active"); document.getElementById("chatInput").focus(); }
function closeChat() { document.getElementById("chatPanel").classList.remove("active"); }
function addChatMsg(text, who) {
    const el = document.getElementById("chatBody");
    const d = document.createElement("div");
    d.className = `chat-msg ${who}`;
    d.textContent = text;
    el.appendChild(d);
    el.scrollTop = el.scrollHeight;
}
function sendChat() {
    const inp = document.getElementById("chatInput");
    const q = inp.value.trim();
    if (!q) return;
    addChatMsg(q, "user");
    inp.value = "";
    setTimeout(() => {
        const lq = q.toLowerCase();
        let resp = CHAT_RESPONSES.default;
        if (lq.includes("мед") || lq.includes("мёд") || lq.includes("honey")) resp = CHAT_RESPONSES.honey;
        else if (lq.includes("достав") || lq.includes("deliver")) resp = CHAT_RESPONSES.delivery;
        else if (lq.includes("серт") || lq.includes("cert")) resp = CHAT_RESPONSES.cert;
        else if (lq.includes("заказ") || lq.includes("order") || lq.includes("куп")) resp = CHAT_RESPONSES.order;
        addChatMsg(resp, "bot");
    }, 500);
}

function exportCsv() {
    const rows = [["ID", "Продукт", "Рынок", "Тонн", "Оплата", "Сумма USD", "Статус"]];
    st.orders.forEach(o => rows.push([o.id, ITEMS[o.prod].name, ITEMS[o.prod].markets[o.mkt].label, o.tons, o.pay, o.total, o.state]));
    const csv = rows.map(r => r.map(v => `"${v}"`).join(",")).join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `kord-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast("CSV с заказами скачан", "ok");
}

function renderBanner() {
    const p = ITEMS[st.prod], m = p.markets[st.mkt], ev = evalMarket(st.mkt);
    document.getElementById("hudCode").textContent = p.code;
    document.getElementById("hudPhoto").src = p.img;
    document.getElementById("hudTitle").textContent = p.name;
    document.getElementById("hudDesc").textContent = `Нарын → ${m.label}`;
    document.getElementById("hudScore").textContent = `${ev.score}/100`;
    document.getElementById("hudScoreBadge").textContent = ev.score;
    document.getElementById("hudPrice").textContent = `${fmtPrice(p.price)}/т`;
    document.getElementById("hudTemp").textContent = `${st.temp > 0 ? "+" + st.temp : st.temp}°C`;
    const tag = document.getElementById("hudStatus");
    tag.textContent = ev.ok ? "ДОПУЩЕНО" : "ПРОВЕРКА";
    tag.className = `badge-state ${ev.ok ? "ok" : "bad"}`;
    wireFallbacks();
}

/* ============ EVENTS ============ */
function bindAll() {
    document.querySelectorAll("#routeMarketBtns button").forEach(b => b.addEventListener("click", () => switchMarket(b.dataset.mkt)));
    document.getElementById("oProd").addEventListener("change", e => pickProduct(e.target.value));
    document.getElementById("oMkt").addEventListener("change", e => { st.mkt = e.target.value; st.visitedMarkets.add(st.mkt); if (st.visitedMarkets.size === 3) unlockAchievement("route"); renderAll(); });
    document.getElementById("oTons").addEventListener("input", e => { st.tons = Math.max(1, Number(e.target.value) || 1); renderOrder(); });
    document.getElementById("oPay").addEventListener("change", e => st.pay = e.target.value);

    document.getElementById("orderForm").addEventListener("submit", e => {
        e.preventDefault();
        if (!st.user) {
            showToast("Войдите, чтобы оформить заказ", "bad");
            openAuth("login");
            return;
        }
        const om = getOrderMath(), ev = evalMarket(st.mkt);
        simulatePayment(() => {
            const rec = {
                id: `KRD-${500 + st.orders.length + 1}`,
                prod: om.p.id, mkt: st.mkt, tons: om.tons, pay: st.pay,
                total: om.total, state: ev.ok ? "Оплачено · ОК" : "Оплачено · ОТК"
            };
            st.orders.unshift(rec); writeOrders(); renderOrder();
            document.getElementById("payAlert").textContent = `Счёт ${rec.id} на ${fmtMoney(om.total)} оплачен.`;
            unlockAchievement("first_order");
            if (st.orders.length >= 3) unlockAchievement("paymaster");
            showToast(`Заказ ${rec.id} оплачен`, ev.ok ? "ok" : "bad");
        });
    });

    document.getElementById("orderAuthBtn").addEventListener("click", () => openAuth("login"));

    const mapRanges = [["iMoist","moist"],["iRes","res"],["iDef","def"],["iTemp","temp"],["iHrs","hrs"]];
    mapRanges.forEach(([id, prop]) => document.getElementById(id).addEventListener("input", e => { st[prop] = parseFloat(e.target.value); renderAll(); }));

    document.getElementById("currencySel").addEventListener("change", e => switchCurrency(e.target.value));
    document.getElementById("resetBtn").addEventListener("click", resetSystem);
    document.getElementById("themeBtn").addEventListener("click", toggleTheme);
    document.getElementById("cmdBtn").addEventListener("click", openCmd);

    // Auth modal
    document.getElementById("authClose").addEventListener("click", closeAuth);
    document.getElementById("authModal").addEventListener("click", e => { if (e.target.id === "authModal") closeAuth(); });
    document.querySelectorAll(".auth-tab").forEach(t => t.addEventListener("click", () => switchAuthTab(t.dataset.tab)));
    document.getElementById("authForm").addEventListener("submit", handleAuthSubmit);

    // Close user dropdown on outside click
    document.addEventListener("click", () => {
        const dd = document.getElementById("userDropdown");
        if (dd) dd.classList.remove("active");
    });

    const cmdInp = document.getElementById("cmdInput");
    cmdInp.addEventListener("input", e => filterCmd(e.target.value));
    cmdInp.addEventListener("keydown", e => {
        if (e.key === "ArrowDown") { cmdSelected = Math.min(cmdSelected + 1, cmdFiltered.length - 1); renderCmdList(); e.preventDefault(); }
        else if (e.key === "ArrowUp") { cmdSelected = Math.max(cmdSelected - 1, 0); renderCmdList(); e.preventDefault(); }
        else if (e.key === "Enter") { execCmd(cmdSelected); }
        else if (e.key === "Escape") { closeCmd(); }
    });
    document.getElementById("cmdPalette").addEventListener("click", e => { if (e.target.id === "cmdPalette") closeCmd(); });

    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });

    document.getElementById("qrDownloadBtn").addEventListener("click", () => {
        const img = document.getElementById("qrImage");
        const a = document.createElement("a");
        a.href = img.src;
        a.download = `${ITEMS[st.prod].code}-qr.png`;
        a.click();
        unlockAchievement("qr_master");
        showToast("QR-код скачан", "ok");
    });
    document.getElementById("qrShareBtn").addEventListener("click", async () => {
        const text = `${ITEMS[st.prod].name} · ${ITEMS[st.prod].code}`;
        if (navigator.share) { try { await navigator.share({ title: "KORD // NARYN", text }); } catch {} }
        else { try { await navigator.clipboard.writeText(text); showToast("Скопировано", "ok"); } catch { showToast("Не удалось", "bad"); } }
    });
    document.getElementById("qrTrackBtn").addEventListener("click", () => openTracker());

    document.querySelectorAll(".reel-filter").forEach(b => b.addEventListener("click", () => {
        document.querySelectorAll(".reel-filter").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        renderReel(b.dataset.filter);
    }));

    document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);

    document.getElementById("openTrackerBtn").addEventListener("click", () => openTracker());
    document.getElementById("trackerClose").addEventListener("click", () => document.getElementById("trackerModal").classList.remove("active"));
    document.getElementById("trackerModal").addEventListener("click", e => { if (e.target.id === "trackerModal") document.getElementById("trackerModal").classList.remove("active"); });
    document.getElementById("trackerSearch").addEventListener("click", searchTracker);
    document.getElementById("trackerInput").addEventListener("keydown", e => { if (e.key === "Enter") searchTracker(); });

    document.querySelectorAll(".chart-tab").forEach(b => b.addEventListener("click", () => {
        document.querySelectorAll(".chart-tab").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        st.chartMode = b.dataset.chart;
        renderRevenueChart();
        unlockAchievement("analyst");
    }));

    ["roiTons", "roiSalePrice"].forEach(id => document.getElementById(id).addEventListener("input", renderRoi));

    document.getElementById("chatFab").addEventListener("click", openChat);
    document.getElementById("chatClose").addEventListener("click", closeChat);
    document.getElementById("chatSend").addEventListener("click", sendChat);
    document.getElementById("chatInput").addEventListener("keydown", e => { if (e.key === "Enter") sendChat(); });
    document.querySelectorAll(".chat-quick-btn").forEach(b => b.addEventListener("click", () => {
        const q = b.dataset.q;
        addChatMsg(b.textContent, "user");
        setTimeout(() => addChatMsg(CHAT_RESPONSES[q] || CHAT_RESPONSES.default, "bot"), 400);
    }));

    document.getElementById("mobToggle").addEventListener("click", () => document.getElementById("mobMenu").classList.add("active"));
    document.getElementById("mobClose").addEventListener("click", () => document.getElementById("mobMenu").classList.remove("active"));
    document.querySelectorAll(".mob-link").forEach(a => a.addEventListener("click", () => document.getElementById("mobMenu").classList.remove("active")));

    document.addEventListener("keydown", e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); return; }
        if (e.key === "Escape") { closeLightbox(); closeCmd(); closeAuth(); }
        if (["INPUT","SELECT","TEXTAREA"].includes(e.target.tagName)) return;
        const keys = { "1": "honey", "2": "meat", "3": "grain", "4": "wool" };
        if (keys[e.key]) { pickProduct(keys[e.key]); showToast(`${ITEMS[keys[e.key]].short}`, "ok"); }
    });
}

function bindScroll() {
    const progress = document.getElementById("scrollProgress");
    const topBtn = document.getElementById("scrollTop");
    window.addEventListener("scroll", () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = h > 0 ? (window.scrollY / h) * 100 : 0;
        progress.style.width = p + "%";
        topBtn.classList.toggle("visible", window.scrollY > 400);
        const hero = document.querySelector(".banner-bg-photo");
        if (hero) hero.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1.1)`;
    });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

function updateClock() {
    try {
        const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Bishkek" }));
        document.getElementById("narynClock").textContent = [d.getHours(), d.getMinutes(), d.getSeconds()].map(v => String(v).padStart(2, "0")).join(":");
    } catch {}
}
function updateWeather() {
    const c = [{ icon: "☀️", text: "ясно", temp: "+8" },{ icon: "⛅", text: "переменно", temp: "+5" },{ icon: "☁️", text: "облачно", temp: "+3" },{ icon: "🌨️", text: "снег", temp: "-2" }][Math.floor(Math.random() * 4)];
    document.getElementById("weatherText").textContent = `Нарын · ${c.icon} ${c.text} · ${c.temp}°C`;
}

function runPreloader() {
    const bar = document.getElementById("preBarFill");
    const txt = document.getElementById("preText");
    const pre = document.getElementById("preloader");
    const msgs = ["Инициализация…", "Загрузка маршрутов…", "Проверка ОТК…", "Готово!"];
    let p = 0, i = 0;
    const iv = setInterval(() => {
        p += Math.random() * 18 + 8;
        if (p >= 100) { p = 100; clearInterval(iv); txt.textContent = msgs[msgs.length - 1]; setTimeout(() => pre.classList.add("hidden"), 400); }
        else txt.textContent = msgs[Math.min(i++, msgs.length - 2)];
        bar.style.width = p + "%";
    }, 220);
}

function renderAll() {
    renderBanner();
    updateMap();
    renderStages();
    renderQr();
    renderOrder();
    renderLab();
    renderCompare();
    document.querySelectorAll(".p-price").forEach(el => el.textContent = fmtPrice(Number(el.dataset.usd)) + "/т");
}

/* ============ START ============ */
applyTheme();
renderReel();
renderProducts();
renderCerts();
renderAchievements();
renderCalendar();
renderRevenueChart();
renderAuthSlot();
bindAll();
bindScroll();
syncForm();
renderAll();
initMap();
initParticles();
initCursorGlow();
initTicker();
updateClock();
updateWeather();
setInterval(updateClock, 1000);
setInterval(updateWeather, 60000);
runPreloader();