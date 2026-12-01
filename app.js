import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";
import { supabaseConfig } from "./supabase-config.js";

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

/* ---------- иконки ---------- */
const I = {
  add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",
  lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z",
  search: "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  copy: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z",
  eye: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
  eyeoff: "M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2z",
  edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  del: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  gen: "M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  cloud: "M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z",
  out: "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",
  dl: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"
};
const ic = n => `<svg viewBox="0 0 24 24"><path d="${I[n]}"/></svg>`;
const GOOGLE = `<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;

/* ---------- утилиты ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = b => { let s = ""; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); };
const unb = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
function snack(t) { const s = $("#snack"); s.textContent = t; s.classList.add("on"); clearTimeout(snack.t); snack.t = setTimeout(() => s.classList.remove("on"), 2600); }
function rnd(n) { const m = Math.floor(4294967296 / n) * n, a = new Uint32Array(1); do { crypto.getRandomValues(a); } while (a[0] >= m); return a[0] % n; }
function genPass(len) {
  const sets = ["abcdefghijkmnopqrstuvwxyz", "ABCDEFGHJKLMNPQRSTUVWXYZ", "23456789", "!@#$%^&*-_=+?"], all = sets.join("");
  let p; do { p = Array.from({ length: len }, () => all[rnd(all.length)]).join(""); } while (!sets.every(s => [...s].some(c => p.includes(c))));
  return p;
}
async function copy(t) {
  try { await navigator.clipboard.writeText(t); }
  catch { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch {} a.remove(); }
}

/* ---------- Supabase ---------- */
const configured = !String(supabaseConfig.url).includes("PASTE");
const sb = configured ? createClient(supabaseConfig.url, supabaseConfig.anonKey) : null;
const providers = supabaseConfig.providers || ["email"];
const apkVisible = () => !!supabaseConfig.apkUrl && !window.Capacitor && !/; wv\)|iPhone|iPad|iPod/i.test(navigator.userAgent) && !matchMedia("(display-mode: standalone)").matches;

let user = null, ready = false, blob = null, key = null, salt = null, vault = null, loadErr = false;
let q = "", open = null, armed = null, editing = null, timer = null, authBusy = false;
const shown = new Set();

const cacheKey = () => "vault:" + user.id;
async function loadBlob() {
  try {
    const { data, error } = await sb.from("vaults").select("data").maybeSingle();
    if (error) throw error;
    if (data) { try { localStorage.setItem(cacheKey(), JSON.stringify(data.data)); } catch {} return { blob: data.data, failed: false }; }
    return { blob: null, failed: false };
  } catch {
    try { const c = JSON.parse(localStorage.getItem(cacheKey())); if (c) return { blob: c, failed: false }; } catch {}
    return { blob: null, failed: true };
  }
}
async function saveBlob(b) {
  const { error } = await sb.from("vaults").upsert({ user_id: user.id, data: b, updated_at: new Date().toISOString() });
  if (error) throw error;
  try { localStorage.setItem(cacheKey(), JSON.stringify(b)); } catch {}
}
async function applySession(s) {
  const u = s ? s.user : null;
  if (u && user && u.id === user.id) return;
  user = u; key = null; vault = null; blob = null; loadErr = false; ready = false; render();
  if (u) { const r = await loadBlob(); blob = r.blob; loadErr = r.failed; }
  ready = true; render();
}
if (configured) sb.auth.onAuthStateChange((_e, s) => { setTimeout(() => applySession(s), 0); });

const setAerr = t => { const e = $("#aerr"); if (e) e.textContent = t; };
async function oauth(provider) {
  const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: location.origin + location.pathname } });
  if (error) setAerr("Не удалось войти: " + error.message);
}
async function emailAuth(signup) {
  const email = $("#em").value.trim(), pw = $("#pw").value;
  if (!email || pw.length < 6) return setAerr("Введите почту и пароль от 6 символов");
  if (authBusy) return; authBusy = true; setAerr("");
  const { data, error } = signup ? await sb.auth.signUp({ email, password: pw }) : await sb.auth.signInWithPassword({ email, password: pw });
  authBusy = false;
  if (error) return setAerr(/Invalid login/i.test(error.message) ? "Неверная почта или пароль" : error.message);
  if (signup && !data.session) setAerr("Аккаунт создан. Подтвердите почту по ссылке из письма, затем войдите.");
}

/* ---------- шифрование ---------- */
async function derive(pw, s) {
  const m = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: s, iterations: 310000, hash: "SHA-256" }, m, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function persist() {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(JSON.stringify(vault)));
  const nb = { v: 1, salt: b64(salt), iv: b64(iv), data: b64(ct) };
  await saveBlob(nb); blob = nb;
}
function bump() { clearTimeout(timer); if (key) timer = setTimeout(lock, 300000); }
["pointerdown", "keydown"].forEach(e => addEventListener(e, bump, { passive: true }));
function lock() { key = null; vault = null; shown.clear(); open = null; q = ""; $("#dlg").open && $("#dlg").close(); render(); }

/* ---------- экраны ---------- */
function setupView() {
  return `<div class="lock"><div class="box"><div class="big">${ic("lock")}</div><h2>Нужна настройка</h2>
  <p>Откройте файл supabase-config.js и вставьте данные вашего проекта Supabase. Шаги описаны в README.</p></div></div>`;
}
function signInView() {
  const g = providers.includes("google"), e = providers.includes("email");
  return `<div class="lock"><div class="box"><div class="big">${ic("lock")}</div><h2>Сейф паролей</h2>
  <p>Войдите, чтобы ваш зашифрованный сейф был доступен на всех устройствах.</p>
  ${g ? `<button class="btn google" data-a="oauth" data-p="google">${GOOGLE}Войти через Google</button>` : ""}
  ${g && e ? `<p style="margin:16px 0 12px">или по почте</p>` : ""}
  ${e ? `<label class="tf"><span>Почта</span><div class="in"><input id="em" type="email" autocomplete="email"></div></label>
  <label class="tf"><span>Пароль аккаунта</span><div class="in"><input id="pw" type="password" autocomplete="current-password"></div></label>` : ""}
  <div class="err" id="aerr"></div>
  ${e ? `<div class="acts" style="padding:0"><button class="btn tonal" style="flex:1;padding:0 8px" data-a="signup">Создать</button><button class="btn fill" style="flex:1;padding:0 8px" data-a="emlogin">Войти</button></div>` : ""}
  ${apkVisible() ? `<a class="btn tonal" href="${esc(supabaseConfig.apkUrl)}" style="margin-top:16px;width:100%;text-decoration:none">${ic("dl")}Скачать APK для Android</a>` : ""}
  </div></div>`;
}
function lockView() {
  const has = !!blob;
  return `<div class="lock"><div class="box"><div class="big">${ic("lock")}</div>
  <div class="who">${(user.user_metadata||{}).avatar_url ? `<img src="${esc((user.user_metadata||{}).avatar_url)}" alt="" referrerpolicy="no-referrer">` : ""}<div>${esc((user.user_metadata||{}).full_name || "Аккаунт")}<small>${esc(user.email || "")}</small></div><button class="ib" data-a="signout" aria-label="Выйти">${ic("out")}</button></div>
  <h2>${has ? "Откройте сейф" : "Создайте мастер-пароль"}</h2>
  <p>${has ? "Введите мастер-пароль, чтобы расшифровать пароли." : "Он шифрует ваши пароли на этом устройстве. Восстановить его нельзя, поэтому запомните его."}</p>
  <label class="tf"><span>Мастер-пароль</span><div class="in"><input id="mp" type="password" autocomplete="${has ? "current-password" : "new-password"}"></div></label>
  ${has ? "" : `<label class="tf"><span>Повторите пароль</span><div class="in"><input id="mp2" type="password" autocomplete="new-password"></div></label>`}
  <div class="err" id="lerr"></div>
  <button class="btn fill" id="unl" data-a="unlock" style="width:100%">${has ? "Открыть" : "Создать сейф"}</button></div></div>`;
}
async function unlock() {
  const pw = $("#mp").value, e = $("#lerr"), b = $("#unl"); e.textContent = "";
  if (!blob) {
    if (pw.length < 8) { e.textContent = "Минимум 8 символов"; return; }
    if (pw !== $("#mp2").value) { e.textContent = "Пароли не совпадают"; return; }
  } else if (!pw) return;
  b.disabled = true; b.textContent = "Проверяем…";
  try {
    if (blob) {
      salt = unb(blob.salt); key = await derive(pw, salt);
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb(blob.iv) }, key, unb(blob.data));
      vault = JSON.parse(dec.decode(pt));
    } else {
      salt = crypto.getRandomValues(new Uint8Array(16)); key = await derive(pw, salt); vault = { items: [] }; await persist();
    }
    bump(); render();
  } catch {
    key = null; vault = null; b.disabled = false; b.textContent = blob ? "Открыть" : "Создать сейф";
    e.textContent = blob ? "Неверный мастер-пароль" : "Не удалось сохранить";
  }
}
function mainView() {
  return `<div class="top"><div class="row"><div style="flex:1"><h1>Сейф паролей</h1>
  <div class="sub">${ic("cloud")}${esc(user.email || "Аккаунт")}</div></div>
  ${apkVisible() ? `<a class="ib" href="${esc(supabaseConfig.apkUrl)}" aria-label="Скачать APK для Android">${ic("dl")}</a>` : ""}
  <button class="ib" data-a="lock" aria-label="Заблокировать">${ic("lock")}</button>
  <button class="ib" data-a="signout" aria-label="Выйти из аккаунта">${ic("out")}</button></div>
  <label class="search">${ic("search")}<input id="q" placeholder="Поиск паролей" value="${esc(q)}"></label></div>
  <main id="list"></main><button class="fab" data-a="add">${ic("add")}Добавить</button>`;
}
function listHtml() {
  const t = q.trim().toLowerCase();
  const items = vault.items.filter(i => !t || [i.title, i.user, i.url].join(" ").toLowerCase().includes(t)).sort((a, b) => a.title.localeCompare(b.title, "ru"));
  if (!items.length) return `<div class="empty"><div class="big">${ic("lock")}</div><b>${vault.items.length ? "Ничего не найдено" : "Пока пусто"}</b><div>${vault.items.length ? "Попробуйте другой запрос" : "Нажмите «Добавить», чтобы сохранить первый пароль"}</div></div>`;
  return items.map(i => {
    const h = [...i.id].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360, o = open === i.id, s = shown.has(i.id);
    return `<div class="card ${o ? "open" : ""}"><button class="hd" data-a="tog" data-id="${i.id}"><div class="av" style="--h:${h}">${esc((i.title[0] || "?").toUpperCase())}</div><div class="t"><b>${esc(i.title)}</b><small>${esc(i.user || i.url || "—")}</small></div></button>
    ${o ? `<div class="det">
    ${i.user ? `<div class="f"><div class="v"><small>Логин</small>${esc(i.user)}</div><button class="ib" data-a="cp" data-id="${i.id}" data-k="user" aria-label="Копировать логин">${ic("copy")}</button></div>` : ""}
    <div class="f"><div class="v"><small>Пароль</small><span class="mono">${s ? esc(i.pass) : "••••••••••••"}</span></div><button class="ib" data-a="rev" data-id="${i.id}" aria-label="Показать пароль">${ic(s ? "eyeoff" : "eye")}</button><button class="ib" data-a="cp" data-id="${i.id}" data-k="pass" aria-label="Копировать пароль">${ic("copy")}</button></div>
    ${i.url ? `<div class="f"><div class="v"><small>Сайт</small>${esc(i.url)}</div></div>` : ""}
    ${i.note ? `<div class="f"><div class="v"><small>Заметка</small>${esc(i.note)}</div></div>` : ""}
    <div class="acts"><button class="btn text ${armed === i.id ? "arm" : "danger"}" data-a="del" data-id="${i.id}">${ic("del")}${armed === i.id ? "Точно удалить?" : "Удалить"}</button><button class="btn tonal" data-a="edit" data-id="${i.id}">${ic("edit")}Изменить</button></div></div>` : ""}</div>`;
  }).join("");
}
const renderList = () => { const l = $("#list"); if (l) l.innerHTML = listHtml(); };
function render() {
  const a = $("#app");
  if (!configured) { a.innerHTML = setupView(); return; }
  if (!ready) { a.innerHTML = `<div class="lock"><div class="box"><div class="big">${ic("lock")}</div><p>Загрузка…</p></div></div>`; return; }
  if (!user) { a.innerHTML = signInView(); return; }
  if (!key && loadErr) { a.innerHTML = `<div class="lock"><div class="box"><div class="big">${ic("lock")}</div><h2>Не удалось загрузить сейф</h2><p>Проверьте соединение и повторите. Пока сейф не загружен, создать новый нельзя.</p><button class="btn fill" data-a="retry" style="width:100%">Повторить</button><button class="btn text" data-a="signout" style="margin-top:8px">Выйти</button></div></div>`; return; }
  if (!key) { a.innerHTML = lockView(); return; }
  a.innerHTML = mainView(); renderList();
}

/* ---------- редактирование ---------- */
const field = (id, label, val, type = "text", extra = "") => `<label class="tf"><span>${label}</span><div class="in"><input id="f_${id}" type="${type}" value="${esc(val)}" autocomplete="off">${extra}</div></label>`;
function openEdit(id) {
  editing = id || null;
  const i = vault.items.find(x => x.id === id) || { title: "", url: "", user: "", pass: "", note: "" };
  const d = $("#dlg");
  d.innerHTML = `<h3>${id ? "Изменить запись" : "Новая запись"}</h3>
  ${field("title", "Название", i.title)}${field("user", "Логин или почта", i.user)}
  ${field("pass", "Пароль", i.pass, "password", `<button class="ib" data-a="pw" aria-label="Показать пароль">${ic("eye")}</button>`)}
  <div class="gen"><button class="ib" data-a="gen" aria-label="Сгенерировать пароль">${ic("gen")}</button><span id="ll">18</span><input id="f_len" type="range" min="8" max="32" value="18" aria-label="Длина пароля"></div>
  ${field("url", "Сайт", i.url)}
  <label class="tf"><span>Заметка</span><div class="in"><textarea id="f_note">${esc(i.note)}</textarea></div></label>
  <div class="acts"><button class="btn text" data-a="close">Отмена</button><button class="btn fill" data-a="save">Сохранить</button></div>`;
  d.showModal();
}
async function save() {
  const g = n => $("#f_" + n).value.trim();
  const it = { id: editing || crypto.randomUUID(), title: g("title"), url: g("url"), user: g("user"), pass: $("#f_pass").value, note: g("note") };
  if (!it.title) { snack("Введите название"); return; }
  const prev = JSON.stringify(vault);
  const k = vault.items.findIndex(x => x.id === it.id); k >= 0 ? vault.items[k] = it : vault.items.push(it);
  try { await persist(); $("#dlg").close(); open = it.id; renderList(); snack("Сохранено"); }
  catch { vault = JSON.parse(prev); snack("Не удалось сохранить"); }
}

/* ---------- события ---------- */
document.addEventListener("click", async ev => {
  const el = ev.target.closest("[data-a]"); if (!el) return;
  const a = el.dataset.a, id = el.dataset.id, it = id && vault && vault.items.find(x => x.id === id);
  if (a === "oauth") oauth(el.dataset.p);
  else if (a === "emlogin") emailAuth(false);
  else if (a === "signup") emailAuth(true);
  else if (a === "retry") { ready = false; render(); const r = await loadBlob(); blob = r.blob; loadErr = r.failed; ready = true; render(); }
  else if (a === "signout") { lock(); await sb.auth.signOut(); }
  else if (a === "unlock") unlock();
  else if (a === "lock") lock();
  else if (a === "add") openEdit();
  else if (a === "tog") { open = open === id ? null : id; armed = null; renderList(); }
  else if (a === "rev") { shown.has(id) ? shown.delete(id) : shown.add(id); renderList(); }
  else if (a === "cp" && it) { await copy(it[el.dataset.k]); snack(el.dataset.k === "pass" ? "Пароль скопирован" : "Логин скопирован"); }
  else if (a === "edit") openEdit(id);
  else if (a === "del") {
    if (armed !== id) { armed = id; renderList(); return; }
    const prev = vault.items.slice(); vault.items = vault.items.filter(x => x.id !== id); armed = null; open = null;
    try { await persist(); snack("Удалено"); } catch { vault.items = prev; snack("Не удалось удалить"); }
    renderList();
  }
  else if (a === "close") $("#dlg").close();
  else if (a === "save") save();
  else if (a === "gen") { const p = $("#f_pass"); p.value = genPass(+$("#f_len").value); p.type = "text"; }
  else if (a === "pw") { const p = $("#f_pass"); p.type = p.type === "password" ? "text" : "password"; }
});
document.addEventListener("input", e => {
  if (e.target.id === "q") { q = e.target.value; renderList(); }
  if (e.target.id === "f_len") $("#ll").textContent = e.target.value;
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && (e.target.id === "mp" || e.target.id === "mp2")) unlock();
  if (e.key === "Enter" && (e.target.id === "em" || e.target.id === "pw")) emailAuth(false); });

render();
