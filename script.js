// "use strict";

// /*=========================================================
//                     UNTOLD FRONTEND
//                      PHASE 1
// =========================================================*/

// /*=========================================================
// CONFIG
// =========================================================*/
// const CONFIG = {

//     API_BASE: "https://pratice-qrzb.onrender.com",

//     TOKEN_KEY: "UNTOLD_ACCESS_TOKEN",

//     THEME_KEY: "UNTOLD_THEME"

// };
// /*=========================================================
// GLOBAL STATE
// =========================================================*/

// const STATE = {

//     token: null,

//     user: null,

//     notes: [],

//     explore: [],

//     editingId: null,

//     deleteId: null,

//     theme: "light",

//     aiMessages: [],
//     aiOpen: false,
//     aiBusy: false,

// };

// /*=========================================================
// DOM CACHE
// =========================================================*/

// const DOM = {
//     aiBot: document.getElementById("aiBot"),
//     aiChat: document.getElementById("aiChat"),
//     aiMessages: document.getElementById("aiMessages"),
//     aiInput: document.getElementById("aiInput"),
//     aiSend: document.getElementById("aiSend"),
//     aiClose: document.getElementById("aiClose"),
//     aiThought: document.getElementById("aiThought"),

//     body: document.body,

//     /* ---------- Landing ---------- */

//     navbar: document.getElementById("siteNavbar"),

//     btnLogin: document.getElementById("btnLogin"),

//     btnRegister: document.getElementById("btnRegister"),

//     heroStart: document.getElementById("heroStart"),

//     heroStart2: document.getElementById("heroStart2"),

//     themeToggle: document.getElementById("themeToggle"),

//     /* ---------- Authentication ---------- */

//     loginPage: document.getElementById("loginPage"),

//     registerPage: document.getElementById("registerPage"),

//     loginBtn: document.getElementById("loginBtn"),

//     registerBtn: document.getElementById("registerBtn"),

//     back1: document.getElementById("back1"),

//     back2: document.getElementById("back2"),

//     openRegister: document.getElementById("openRegister"),

//     openLogin: document.getElementById("openLogin"),

//     /* ---------- Login ---------- */

//     lemail: document.getElementById("lemail"),

//     lpass: document.getElementById("lpass"),

//     /* ---------- Register ---------- */

//     rname: document.getElementById("rname"),

//     rdisplay: document.getElementById("rdisplay"),

//     remail: document.getElementById("remail"),

//     rpass: document.getElementById("rpass"),

//     /* ---------- Dashboard ---------- */

//     dashboard: document.getElementById("dashboard"),

//     logoutBtn: document.getElementById("logoutBtn"),

//     themeToggleDashboard: document.getElementById("themeToggleDashboard"),

//     tabMyNotes: document.getElementById("tabMyNotes"),

//     tabExplore: document.getElementById("tabExplore"),

//     myNotesSection: document.getElementById("myNotesSection"),

//     exploreSection: document.getElementById("exploreSection"),

//     title: document.getElementById("title"),

//     content: document.getElementById("content"),

//     saveBtn: document.getElementById("saveBtn"),

//     notes: document.getElementById("notes"),

//     exploreNotes: document.getElementById("exploreNotes"),

//     formTitle: document.getElementById("formTitle"),

//     editBar: document.getElementById("editBar"),

//     editingId: document.getElementById("editingId"),

//     cancelEditBtn: document.getElementById("cancelEditBtn"),

//     composer: document.getElementById("composer"),

//     /* ---------- Sidebar (mobile) ---------- */

//     sidebar: document.querySelector(".sidebar"),

//     sidebarOpen: document.getElementById("sidebarOpen"),

//     sidebarClose: document.getElementById("sidebarClose"),

//     sidebarBackdrop: document.querySelector(".sidebar-backdrop"),

//     /* ---------- Utilities ---------- */

//     loadingScreen: document.getElementById("loadingScreen"),

//     toast: document.getElementById("toast"),

//     toastText: document.getElementById("toastText"),

//     toastIcon: document.getElementById("toastIcon"),

//     fabCreate: document.getElementById("fabCreate"),

//     backToTop: document.getElementById("backToTop"),

//     deleteModal: document.getElementById("deleteModal"),

//     confirmDelete: document.getElementById("confirmDelete"),

//     cancelDelete: document.getElementById("cancelDelete"),

//     emptyNotesTemplate: document.getElementById("emptyNotesTemplate"),

//     emptyExploreTemplate: document.getElementById("emptyExploreTemplate"),

//     mobileMenu: document.querySelector(".mobile-menu"),

//     mobileMenuBackdrop: document.querySelector(".mobile-menu-backdrop"),

//     mobileButton: document.querySelector(".mobile-menu-btn"),

//     mobileLoginBtn: document.getElementById("mobileLoginBtn"),

//     mobileRegisterBtn: document.getElementById("mobileRegisterBtn")

// };

// /*=========================================================
// HELPERS
// =========================================================*/

// function isEmail(email) {

//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// }

// function clearElement(element) {

//     element.innerHTML = "";

// }

// function escapeHTML(text) {

//     const div = document.createElement("div");

//     div.textContent = text;

//     return div.innerHTML;

// }

// /*=========================================================
// LOCAL STORAGE
// =========================================================*/

// const Storage = {

//     save(key, value) {

//         localStorage.setItem(

//             key,

//             JSON.stringify(value)

//         );

//     },

//     get(key, defaultValue = null) {

//         const value = localStorage.getItem(key);

//         if (!value) {

//             return defaultValue;

//         }

//         try {

//             return JSON.parse(value);

//         }

//         catch {

//             return defaultValue;

//         }

//     },

//     remove(key) {

//         localStorage.removeItem(key);

//     }

// };

// /*=========================================================
// TOKEN
// =========================================================*/

// function saveToken(token) {

//     STATE.token = token;

//     Storage.save(CONFIG.TOKEN_KEY, token);

// }

// function loadToken() {

//     STATE.token = Storage.get(CONFIG.TOKEN_KEY);

// }

// function removeToken() {

//     STATE.token = null;

//     Storage.remove(CONFIG.TOKEN_KEY);

// }

// /*=========================================================
// API
// =========================================================*/

// async function api(

//     endpoint,

//     {

//         method = "GET",

//         body = null,

//         auth = true

//     } = {}

// ) {

//     const headers = {};

//     if (auth && STATE.token) {

//         headers.Authorization = `Bearer ${STATE.token}`;

//     }

//     let payload = body;

//     if (body && !(body instanceof FormData)) {

//         headers["Content-Type"] = "application/json";

//         payload = JSON.stringify(body);

//     }

//     const response = await fetch(

//         CONFIG.API_BASE + endpoint,

//         {

//             method,

//             headers,

//             body: payload

//         }

//     );

//     const text = await response.text();

//     const data = text ? JSON.parse(text) : null;

//     if (!response.ok) {

//         throw {

//             status: response.status,

//             detail: data?.detail || "Something went wrong"

//         };

//     }

//     return data;

// }

// /*=========================================================
// END OF PHASE 1
// =========================================================*/

// /*=========================================================
//                     PHASE 2
//         THEME • TOAST • LOADER • MODALS
// =========================================================*/

// /*=========================================================
// THEME
// =========================================================*/

// function applyTheme(theme) {

//     STATE.theme = theme;

//     Storage.save(CONFIG.THEME_KEY, theme);

//     if (theme === "dark") {

//         DOM.body.classList.add("dark");

//         if (DOM.themeToggle) {
//             DOM.themeToggle.innerHTML =
//                 '<i class="fa-solid fa-sun"></i>';
//         }

//         if (DOM.themeToggleDashboard) {
//             DOM.themeToggleDashboard.innerHTML =
//                 '<i class="fa-solid fa-sun"></i>';
//         }

//     } else {

//         DOM.body.classList.remove("dark");

//         if (DOM.themeToggle) {
//             DOM.themeToggle.innerHTML =
//                 '<i class="fa-solid fa-moon"></i>';
//         }

//         if (DOM.themeToggleDashboard) {
//             DOM.themeToggleDashboard.innerHTML =
//                 '<i class="fa-solid fa-moon"></i>';
//         }

//     }

// }

// function toggleTheme() {

//     applyTheme(

//         STATE.theme === "dark"

//             ? "light"

//             : "dark"

//     );

// }

// /*=========================================================
// TOAST
// =========================================================*/

// let toastTimer;

// function showToast(message, type = "success") {

//     clearTimeout(toastTimer);

//     DOM.toast.classList.add("show");

//     DOM.toastText.textContent = message;

//     switch (type) {

//         case "success":

//             DOM.toastIcon.className =
//                 "fa-solid fa-circle-check";

//             break;

//         case "error":

//             DOM.toastIcon.className =
//                 "fa-solid fa-circle-xmark";

//             break;

//         case "warning":

//             DOM.toastIcon.className =
//                 "fa-solid fa-triangle-exclamation";

//             break;

//         default:

//             DOM.toastIcon.className =
//                 "fa-solid fa-circle-info";

//     }

//     toastTimer = setTimeout(() => {

//         DOM.toast.classList.remove("show");

//     }, 3000);

// }

// /*=========================================================
// LOADER
// =========================================================*/

// function showLoader() {

//     DOM.loadingScreen.classList.remove("hidden");

// }

// function hideLoader() {

//     DOM.loadingScreen.classList.add("hidden");

// }

// /*=========================================================
// MODALS
// =========================================================*/

// function openModal(modal) {

//     modal.classList.remove("hidden");

//     DOM.body.classList.add("modal-open");

// }

// function closeModal(modal) {

//     modal.classList.add("hidden");

//     const anyOpen =
//         !DOM.loginPage.classList.contains("hidden") ||
//         !DOM.registerPage.classList.contains("hidden") ||
//         !DOM.deleteModal.classList.contains("hidden");

//     if (!anyOpen) {

//         DOM.body.classList.remove("modal-open");

//     }

// }

// /*=========================================================
// MOBILE MENU (landing navbar)
// =========================================================*/

// function openMobileMenu() {

//     DOM.mobileMenu?.classList.add("active");

//     DOM.mobileMenuBackdrop?.classList.add("show");

//     DOM.mobileButton?.setAttribute("aria-expanded", "true");

//     DOM.body.classList.add("modal-open");

// }

// function closeMobileMenu() {

//     DOM.mobileMenu?.classList.remove("active");

//     DOM.mobileMenuBackdrop?.classList.remove("show");

//     DOM.mobileButton?.setAttribute("aria-expanded", "false");

//     DOM.body.classList.remove("modal-open");

// }

// function toggleMobileMenu() {

//     if (DOM.mobileMenu?.classList.contains("active")) {

//         closeMobileMenu();

//     } else {

//         openMobileMenu();

//     }

// }

// /*=========================================================
// SIDEBAR (dashboard, mobile)
// =========================================================*/

// function openSidebar() {

//     DOM.sidebar?.classList.add("active");

//     DOM.sidebarBackdrop?.classList.add("show");

// }

// function closeSidebar() {

//     DOM.sidebar?.classList.remove("active");

//     DOM.sidebarBackdrop?.classList.remove("show");

// }

// /*=========================================================
// LANDING / DASHBOARD
// =========================================================*/

// function showDashboard() {

//     DOM.dashboard.classList.remove("hidden");

//     document.querySelector(".hero")?.classList.add("hidden");
//     document.querySelector(".features")?.classList.add("hidden");
//     document.querySelector(".steps")?.classList.add("hidden");
//     document.querySelector(".preview")?.classList.add("hidden");
//     document.querySelector(".about")?.classList.add("hidden");
//     document.querySelector(".cta")?.classList.add("hidden");
//     document.querySelector("footer")?.classList.add("hidden");
//     document.querySelector(".navbar")?.classList.add("hidden");

//     showAIBot();


//     closeModal(DOM.loginPage);

//     closeModal(DOM.registerPage);

//     closeMobileMenu();


//     refreshDashboard();

// }

// function showLanding() {

//     DOM.dashboard.classList.add("hidden");

//     document.querySelector(".hero")?.classList.remove("hidden");
//     document.querySelector(".features")?.classList.remove("hidden");
//     document.querySelector(".steps")?.classList.remove("hidden");
//     document.querySelector(".preview")?.classList.remove("hidden");
//     document.querySelector(".about")?.classList.remove("hidden");
//     document.querySelector(".cta")?.classList.remove("hidden");
//     document.querySelector("footer")?.classList.remove("hidden");
//     document.querySelector(".navbar")?.classList.remove("hidden");

//     closeSidebar();

// }

// /*=========================================================
// INITIALIZATION
// =========================================================*/

// async function init() {

//     loadToken();

//     applyTheme(

//         Storage.get(

//             CONFIG.THEME_KEY,

//             "light"

//         )

//     );

//     registerGlobalEvents();

//     await restoreSession();

//     hideLoader();

// }

// document.addEventListener(

//     "DOMContentLoaded",

//     init

// );

// /*=========================================================
//                     PHASE 3
//                 AUTHENTICATION
// =========================================================*/

// /*=========================================================
// REGISTER
// =========================================================*/

// async function registerUser() {

//     const name = DOM.rname.value.trim();

//     const displayName = DOM.rdisplay.value.trim();

//     const email = DOM.remail.value.trim();

//     const password = DOM.rpass.value;

//     if (!name || !displayName || !email || !password) {

//         showToast("Please fill all fields", "warning");

//         return;

//     }

//     if (!isEmail(email)) {

//         showToast("Invalid email address", "warning");

//         return;

//     }

//     if (password.length < 8) {

//         showToast("Password must be at least 8 characters", "warning");

//         return;

//     }

//     try {

//         showLoader();

//         await api("/create_user", {

//             method: "POST",

//             auth: false,

//             body: {

//                 name,

//                 display_name: displayName,

//                 email,

//                 password

//             }

//         });

//         hideLoader();

//         showToast("Account created successfully");

//         closeModal(DOM.registerPage);

//         openModal(DOM.loginPage);

//         DOM.rname.value = "";

//         DOM.rdisplay.value = "";

//         DOM.remail.value = "";

//         DOM.rpass.value = "";

//     }

//     catch (err) {

//         hideLoader();

//         showToast(err.detail, "error");

//     }

// }

// /*=========================================================
// LOGIN
// =========================================================*/

// async function loginUser() {

//     const email = DOM.lemail.value.trim();

//     const password = DOM.lpass.value;

//     if (!email || !password) {

//         showToast("Enter email and password", "warning");

//         return;

//     }

//     try {

//         showLoader();

//         const form = new FormData();

//         form.append("username", email);

//         form.append("password", password);

//         const response = await api("/login", {

//             method: "POST",

//             auth: false,

//             body: form

//         });

//         saveToken(response.access_token);

//         await loadCurrentUser();

//         hideLoader();

//         showToast("Welcome Back");

//         showDashboard();

//     }

//     catch (err) {

//         hideLoader();

//         showToast(err.detail, "error");

//     }

// }

// /*=========================================================
// CURRENT USER
// =========================================================*/

// async function loadCurrentUser() {

//     try {

//         STATE.user = await api("/userdetails");

//     }

//     catch {

//         removeToken();

//         STATE.user = null;

//     }

// }

// /*=========================================================
// LOGOUT
// =========================================================*/

// function logout() {


//     resetAIChat();
//     removeToken();

//     STATE.user = null;

//     STATE.notes = [];

//     STATE.explore = [];

//     clearElement(DOM.notes);

//     clearElement(DOM.exploreNotes);

//     showLanding();

//     showToast("Logged Out");

// }

// /*=========================================================
// RESTORE SESSION
// =========================================================*/

// async function restoreSession() {

//     if (!STATE.token) {

//         return;

//     }

//     try {

//         showLoader();

//         await loadCurrentUser();

//         showDashboard();

//     }

//     catch {

//         logout();

//     }

//     finally {

//         hideLoader();

//     }

// }

// /*=========================================================
//                     PHASE 4
//               DASHBOARD MANAGEMENT
// =========================================================*/

// /*=========================================================
// GREETING
// =========================================================*/

// function updateGreeting() {

//     if (!STATE.user) return;

//     const heading = document.querySelector(".dashboard-header h1");

//     const subtitle = document.querySelector(".dashboard-header p");

//     let greeting = "Hello";

//     const hour = new Date().getHours();

//     if (hour < 12) {

//         greeting = "Good Morning";

//     }

//     else if (hour < 17) {

//         greeting = "Good Afternoon";

//     }

//     else {

//         greeting = "Good Evening";

//     }

//     heading.textContent =
//         `${greeting}, ${STATE.user.display_name} 👋`;

//     subtitle.textContent =
//         "What's on your mind today?";

// }

// /*=========================================================
// TAB SWITCHING
// =========================================================*/

// function showMyThoughts() {

//     DOM.myNotesSection.classList.remove("hidden");

//     DOM.exploreSection.classList.add("hidden");

//     DOM.tabMyNotes.classList.add("active");

//     DOM.tabExplore.classList.remove("active");

//     closeSidebar();

// }

// function showExplore() {

//     DOM.exploreSection.classList.remove("hidden");

//     DOM.myNotesSection.classList.add("hidden");

//     DOM.tabExplore.classList.add("active");

//     DOM.tabMyNotes.classList.remove("active");

//     closeSidebar();

// }

// /*=========================================================
// LOAD MY THOUGHTS
// =========================================================*/

// async function loadMyThoughts() {

//     try {

//         STATE.notes = await api("/view_thoughts");

//         renderMyThoughts();

//     }

//     catch (err) {

//         showToast(

//             err.detail || "Unable to load thoughts",

//             "error"

//         );

//     }

// }

// /*=========================================================
// LOAD EXPLORE THOUGHTS
// =========================================================*/

// async function loadExploreThoughts() {

//     try {

//         STATE.explore = await api(

//             "/view_thoughts?all=true"

//         );

//         renderExploreThoughts();

//     }

//     catch (err) {

//         showToast(

//             err.detail || "Unable to load explore",

//             "error"

//         );

//     }

// }

// /*=========================================================
// REFRESH DASHBOARD
// =========================================================*/

// async function refreshDashboard() {

//     showLoader();

//     try {

//         await Promise.all([

//             loadMyThoughts(),

//             loadExploreThoughts()

//         ]);

//         updateGreeting();

//     }

//     finally {

//         hideLoader();

//     }

// }

// /*=========================================================
//                     PHASE 5
//                 RENDER THOUGHTS
// =========================================================*/

// /*=========================================================
// EMPTY STATES
// =========================================================*/

// function renderEmptyNotes() {

//     clearElement(DOM.notes);

//     DOM.notes.appendChild(

//         DOM.emptyNotesTemplate.content.cloneNode(true)

//     );

// }

// function renderEmptyExplore() {

//     clearElement(DOM.exploreNotes);

//     DOM.exploreNotes.appendChild(

//         DOM.emptyExploreTemplate.content.cloneNode(true)

//     );

// }

// /*=========================================================
// MY THOUGHTS
// =========================================================*/

// function renderMyThoughts() {

//     clearElement(DOM.notes);

//     if (STATE.notes.length === 0) {

//         renderEmptyNotes();

//         return;

//     }

//     STATE.notes.forEach(note => {

//         DOM.notes.insertAdjacentHTML(

//             "beforeend",

//             `
// <div class="thought-card">

//     <div class="thought-top">
//         <h3>${escapeHTML(note.title)}</h3>

//         <small>

//             ${escapeHTML(STATE.user?.display_name || "You")}

//         </small>
//     </div>

//     <p>
//         ${escapeHTML(note.content).replace(/\n/g, "<br>")}
//     </p>

//     <div class="thought-footer">

//         <span>❤️ ${note.likes}</span>

//         <div>

//             <button
//                 class="edit-btn"
//                 type="button"
//                 aria-label="Edit thought"
//                 onclick="editThought(${note.id})">

//                 <i class="fa-solid fa-pen"></i>

//             </button>

//             <button
//                 class="delete-btn"
//                 type="button"
//                 aria-label="Delete thought"
//                 onclick="askDelete(${note.id})">

//                 <i class="fa-solid fa-trash"></i>

//             </button>

//         </div>

//     </div>

// </div>
// `

//         );

//     });

// }

// /*=========================================================
// EXPLORE
// =========================================================*/

// function renderExploreThoughts() {

//     clearElement(DOM.exploreNotes);

//     if (STATE.explore.length === 0) {

//         renderEmptyExplore();

//         return;

//     }

//     STATE.explore.forEach(note => {

//         DOM.exploreNotes.insertAdjacentHTML(

//             "beforeend",

//             `
// <div class="thought-card">

//     <div class="thought-top">

//         <h3>${escapeHTML(note.title)}</h3>

//         <small>

//             ${escapeHTML(note.author || note.display_name || "Unknown")}

//         </small>

//     </div>

//     <p>

//         ${escapeHTML(note.content).replace(/\n/g, "<br>")}

//     </p>

//     <div class="thought-footer">

//         <span>

//             ❤️ ${note.likes}

//         </span>
//             ${escapeHTML(note.author || note.display_name || "Unknown")}
//         <button
//             class="like-btn ${note.liked_by_me ? "liked" : ""}"
//             type="button"
//             onclick="likeThought(${note.id})">

//             <i class="fa-solid fa-heart"></i>

//             ${note.liked_by_me ? "Unlike" : "Like"}

//         </button>

//     </div>

// </div>
// `

//         );

//     });

// }


// /*=========================================================
//                     PHASE 6
//             CRUD • LIKE • EVENTS
// =========================================================*/

// /*=========================================================
// SAVE THOUGHT
// =========================================================*/

// async function saveThought() {

//     const title = DOM.title.value.trim();

//     const content = DOM.content.value.trim();

//     if (!title || !content) {

//         showToast(
//             "Title and content are required",
//             "warning"
//         );

//         return;

//     }

//     try {

//         showLoader();

//         if (STATE.editingId === null) {

//             await api("/create_thought", {

//                 method: "POST",

//                 body: {

//                     title,

//                     content

//                 }

//             });

//             showToast("Thought Shared");

//         }

//         else {

//             await api(

//                 `/update_thought?id=${STATE.editingId}`,

//                 {

//                     method: "PUT",

//                     body: {

//                         title,

//                         content

//                     }

//                 }

//             );

//             showToast("Thought Updated");

//         }

//         resetComposer();

//         await refreshDashboard();

//     }

//     catch (err) {

//         showToast(

//             err.detail || "Something went wrong",

//             "error"

//         );

//     }

//     finally {

//         hideLoader();

//     }

// }

// /*=========================================================
// RESET COMPOSER
// =========================================================*/

// function resetComposer() {

//     STATE.editingId = null;

//     DOM.title.value = "";

//     DOM.content.value = "";

//     DOM.editBar.classList.remove("show");

//     DOM.formTitle.textContent =

//         "Share a New Thought";

//     DOM.saveBtn.innerHTML =

//         `<i class="fa-solid fa-paper-plane"></i>
//          Share Thought`;

// }

// /*=========================================================
// EDIT
// =========================================================*/

// function editThought(id) {

//     const note =

//         STATE.notes.find(

//             note => note.id === id

//         );

//     if (!note) return;

//     STATE.editingId = id;

//     DOM.title.value = note.title;

//     DOM.content.value = note.content;

//     DOM.editingId.textContent = id;

//     DOM.formTitle.textContent =

//         "Edit Thought";

//     DOM.saveBtn.innerHTML =

//         `<i class="fa-solid fa-floppy-disk"></i>
//          Save Changes`;

//     DOM.editBar.classList.add("show");

//     showMyThoughts();

//     DOM.composer?.scrollIntoView({

//         top: 0,

//         behavior: "smooth",

//         block: "start"

//     });

//     DOM.title.focus();

// }

// /*=========================================================
// DELETE
// =========================================================*/

// function askDelete(id) {

//     STATE.deleteId = id;

//     openModal(DOM.deleteModal);

// }

// async function confirmDeleteThought() {

//     if (STATE.deleteId === null) {

//         return;

//     }

//     try {

//         showLoader();

//         await api(

//             `/delete_thought?id=${STATE.deleteId}`,

//             {

//                 method: "DELETE"

//             }

//         );

//         closeModal(DOM.deleteModal);

//         STATE.deleteId = null;

//         showToast("Thought Deleted");

//         await refreshDashboard();

//     }

//     catch (err) {

//         showToast(

//             err.detail || "Unable to delete",

//             "error"

//         );

//     }

//     finally {

//         hideLoader();

//     }

// }

// /*=========================================================
// CANCEL EDIT
// =========================================================*/

// function cancelEditing() {

//     resetComposer();

// }

// /*=========================================================
// LIKE
// =========================================================*/

// async function likeThought(id) {

//     try {

//         await api(

//             `/like_thought/${id}`,

//             {

//                 method: "POST"

//             }

//         );

//         await loadExploreThoughts();

//     }

//     catch (err) {

//         showToast(

//             err.detail || "Unable to like thought",

//             "error"

//         );

//     }

// }

// /*=========================================================
// FAB — quick-create shortcut
// =========================================================*/

// function handleFabClick() {

//     if (!DOM.dashboard.classList.contains("hidden")) {

//         showMyThoughts();

//         resetComposer();

//         DOM.composer?.scrollIntoView({

//             behavior: "smooth",

//             block: "start"

//         });

//         DOM.title.focus();

//     } else {

//         openModal(DOM.registerPage);

//     }

// }

// /*=========================================================
// BACK TO TOP + NAVBAR SCROLL STATE
// =========================================================*/

// function handleScroll() {

//     const scrolled = window.scrollY > 60;

//     DOM.navbar?.classList.toggle("scrolled", scrolled);

//     const pastThreshold = window.scrollY > 420;

//     DOM.backToTop?.classList.toggle("show", pastThreshold);

// }

// function scrollToTop() {

//     window.scrollTo({

//         top: 0,

//         behavior: "smooth"

//     });

// }

// /*=========================================================
// EVENT LISTENERS
// =========================================================*/

// function registerGlobalEvents() {

//     /* Authentication */

//     DOM.loginBtn?.addEventListener("click", loginUser);

//     DOM.registerBtn?.addEventListener("click", registerUser);

//     DOM.logoutBtn?.addEventListener("click", logout);

//     /* Submit forms with Enter key */

//     DOM.lpass?.addEventListener("keydown", e => {

//         if (e.key === "Enter") loginUser();

//     });

//     DOM.rpass?.addEventListener("keydown", e => {

//         if (e.key === "Enter") registerUser();

//     });

//     /* Composer */

//     DOM.saveBtn?.addEventListener("click", saveThought);

//     DOM.cancelEditBtn?.addEventListener("click", cancelEditing);

//     /* Delete */

//     DOM.confirmDelete?.addEventListener("click", confirmDeleteThought);

//     DOM.cancelDelete?.addEventListener(

//         "click",

//         () => closeModal(DOM.deleteModal)

//     );

//     /* Tabs */

//     DOM.tabMyNotes?.addEventListener(

//         "click",

//         showMyThoughts

//     );

//     DOM.tabExplore?.addEventListener(

//         "click",

//         showExplore

//     );

//     /* Theme */

//     DOM.themeToggle?.addEventListener(

//         "click",

//         toggleTheme

//     );

//     DOM.themeToggleDashboard?.addEventListener(

//         "click",

//         toggleTheme

//     );

//     /* Landing */

//     DOM.btnLogin?.addEventListener(

//         "click",

//         () => openModal(DOM.loginPage)

//     );

//     DOM.btnRegister?.addEventListener(

//         "click",

//         () => openModal(DOM.registerPage)

//     );

//     DOM.heroStart?.addEventListener(

//         "click",

//         () => openModal(DOM.registerPage)

//     );

//     DOM.heroStart2?.addEventListener(

//         "click",

//         () => openModal(DOM.registerPage)

//     );

//     DOM.back1?.addEventListener(

//         "click",

//         () => closeModal(DOM.loginPage)

//     );

//     DOM.back2?.addEventListener(

//         "click",

//         () => closeModal(DOM.registerPage)

//     );

//     DOM.openRegister?.addEventListener(

//         "click",

//         () => {

//             closeModal(DOM.loginPage);

//             openModal(DOM.registerPage);

//         }

//     );

//     DOM.openLogin?.addEventListener(

//         "click",

//         () => {

//             closeModal(DOM.registerPage);

//             openModal(DOM.loginPage);

//         }

//     );

//     /* Close auth modals by clicking the dark backdrop */

//     DOM.loginPage?.addEventListener("click", e => {

//         if (e.target === DOM.loginPage) closeModal(DOM.loginPage);

//     });

//     DOM.registerPage?.addEventListener("click", e => {

//         if (e.target === DOM.registerPage) closeModal(DOM.registerPage);

//     });

//     DOM.deleteModal?.addEventListener("click", e => {

//         if (e.target === DOM.deleteModal) closeModal(DOM.deleteModal);

//     });

//     /* Mobile menu (landing navbar) */

//     DOM.mobileButton?.addEventListener("click", toggleMobileMenu);

//     DOM.mobileMenuBackdrop?.addEventListener("click", closeMobileMenu);

//     document.querySelectorAll(".mobile-menu a").forEach(link => {

//         link.addEventListener("click", closeMobileMenu);

//     });

//     DOM.mobileLoginBtn?.addEventListener("click", () => {

//         closeMobileMenu();

//         openModal(DOM.loginPage);

//     });

//     DOM.mobileRegisterBtn?.addEventListener("click", () => {

//         closeMobileMenu();

//         openModal(DOM.registerPage);

//     });

//     /* Sidebar (dashboard, mobile) */

//     DOM.sidebarOpen?.addEventListener("click", openSidebar);

//     DOM.sidebarClose?.addEventListener("click", closeSidebar);

//     DOM.sidebarBackdrop?.addEventListener("click", closeSidebar);

//     /* FAB */

//     DOM.fabCreate?.addEventListener("click", handleFabClick);

//     /* Back to top */

//     DOM.backToTop?.addEventListener("click", scrollToTop);

//     window.addEventListener("scroll", handleScroll, { passive: true });

//     handleScroll();

//     /* Escape key closes any open overlay */

//     document.addEventListener("keydown", e => {

//         if (e.key !== "Escape") return;

//         if (!DOM.loginPage.classList.contains("hidden")) closeModal(DOM.loginPage);

//         if (!DOM.registerPage.classList.contains("hidden")) closeModal(DOM.registerPage);

//         if (!DOM.deleteModal.classList.contains("hidden")) closeModal(DOM.deleteModal);

//         closeMobileMenu();

//         closeSidebar();

//     });

//     /* Collapse mobile nav automatically on resize to desktop */

//     window.addEventListener("resize", () => {

//         if (window.innerWidth > 860) closeMobileMenu();

//         if (window.innerWidth > 1100) closeSidebar();

//     });

// }


// /*This function belong to the ai functionality which is not implemented yet. It is a placeholder for future implementation.*/

// /* =========================================================
//    AI CALMING COMPANION
// ========================================================= */

// function showAIBot() {
//     if (!STATE.token || !STATE.user) return;

//     DOM.aiBot?.classList.remove("hidden");
// }

// function hideAIBot() {
//     DOM.aiBot?.classList.add("hidden");
//     DOM.aiChat?.classList.add("hidden");

//     STATE.aiOpen = false;
// }

// function openAIBot() {
//     if (!STATE.token || !STATE.user) return;

//     STATE.aiOpen = true;

//     DOM.aiBot?.classList.add("active");
//     DOM.aiChat?.classList.remove("hidden");

//     renderAIConversation();

//     setTimeout(() => {
//         DOM.aiInput?.focus();
//     }, 100);
// }

// function closeAIBot() {
//     STATE.aiOpen = false;

//     DOM.aiBot?.classList.remove("active");
//     DOM.aiChat?.classList.add("hidden");
// }

// function toggleAIBot() {
//     if (STATE.aiOpen) {
//         closeAIBot();
//     } else {
//         openAIBot();
//     }
// }


// /* =========================================================
//    RESET AI CHAT
// ========================================================= */

// function resetAIChat() {
//     STATE.aiMessages = [];
//     STATE.aiBusy = false;
//     STATE.aiOpen = false;

//     if (DOM.aiMessages) {
//         DOM.aiMessages.innerHTML = "";
//     }

//     if (DOM.aiThought) {
//         DOM.aiThought.innerHTML = "";
//         DOM.aiThought.classList.add("hidden");
//     }

//     DOM.aiBot?.classList.remove("active");
//     DOM.aiChat?.classList.add("hidden");
// }


// /* =========================================================
//    RENDER CHAT
// ========================================================= */

// function renderAIConversation() {

//     if (!DOM.aiMessages) return;

//     DOM.aiMessages.innerHTML = "";

//     if (STATE.aiMessages.length === 0) {

//         DOM.aiMessages.innerHTML = `
//             <div class="ai-welcome-message">
//                 <div class="ai-welcome-icon">
//                     🤍
//                 </div>

//                 <p>
//                     Hey, I'm here with you.
//                     What's on your mind?
//                 </p>
//             </div>
//         `;

//         return;
//     }

//     STATE.aiMessages.forEach(message => {

//         const messageElement = document.createElement("div");

//         messageElement.className =
//             message.role === "user"
//                 ? "ai-message user"
//                 : "ai-message assistant";

//         const content = document.createElement("div");

//         content.className = "ai-message-content";

//         /*
//          * textContent is intentional.
//          * It prevents AI/user text from being interpreted as HTML.
//          */
//         content.textContent = message.content;

//         messageElement.appendChild(content);

//         DOM.aiMessages.appendChild(messageElement);
//     });

//     DOM.aiMessages.scrollTop =
//         DOM.aiMessages.scrollHeight;
// }


// /* =========================================================
//    TYPING INDICATOR
// ========================================================= */

// function showAITyping() {

//     if (!DOM.aiMessages) return;

//     if (document.getElementById("aiTyping")) return;

//     const typing = document.createElement("div");

//     typing.id = "aiTyping";
//     typing.className = "ai-message assistant";

//     typing.innerHTML = `
//         <div class="ai-message-content ai-typing">
//             <span></span>
//             <span></span>
//             <span></span>
//         </div>
//     `;

//     DOM.aiMessages.appendChild(typing);

//     DOM.aiMessages.scrollTop =
//         DOM.aiMessages.scrollHeight;
// }

// function hideAITyping() {
//     document.getElementById("aiTyping")?.remove();
// }


// /* =========================================================
//    SHOW USER'S PREVIOUS THOUGHT
// ========================================================= */

// function renderAISuggestedThought(thought) {

//     if (!DOM.aiThought) return;

//     if (!thought) {

//         DOM.aiThought.innerHTML = "";

//         DOM.aiThought.classList.add("hidden");

//         return;
//     }

//     DOM.aiThought.innerHTML = `
//         <div class="ai-thought-card">

//             <div class="ai-thought-label">
//                 <i class="fa-regular fa-lightbulb"></i>
//                 A thought you wrote before
//             </div>

//             <h4>${escapeHTML(thought.title)}</h4>

//             <p>${escapeHTML(thought.content)}</p>

//         </div>
//     `;

//     DOM.aiThought.classList.remove("hidden");
// }


// /* =========================================================
//    SEND MESSAGE
// ========================================================= */

// async function sendAIMessage() {

//     if (STATE.aiBusy) return;

//     if (!STATE.token || !STATE.user) {

//         showToast(
//             "Please log in to use the AI companion",
//             "warning"
//         );

//         return;
//     }

//     const message =
//         DOM.aiInput?.value.trim();

//     if (!message) return;


//     /* Add user's message */

//     STATE.aiMessages.push({
//         role: "user",
//         content: message
//     });


//     /* Clear input */

//     DOM.aiInput.value = "";


//     /* Show user message */

//     renderAIConversation();


//     STATE.aiBusy = true;

//     DOM.aiSend.disabled = true;
//     DOM.aiInput.disabled = true;


//     showAITyping();


//     try {

//         const response = await api("/ai/chat", {
//             method: "POST",

//             body: {
//                 messages: STATE.aiMessages
//             }
//         });


//         hideAITyping();


//         /* Add AI response */

//         STATE.aiMessages.push({
//             role: "assistant",
//             content: response.response
//         });


//         renderAIConversation();


//         /* Display suggested thought */

//         renderAISuggestedThought(
//             response.thought
//         );


//     } catch (error) {

//         hideAITyping();

//         /*
//          * Remove the failed user message.
//          */
//         STATE.aiMessages.pop();

//         renderAIConversation();

//         console.error(
//             "AI error:",
//             error
//         );

//         showToast(
//             error.detail ||
//             "Unable to connect to AI companion",
//             "error"
//         );


//     } finally {

//         STATE.aiBusy = false;

//         DOM.aiSend.disabled = false;
//         DOM.aiInput.disabled = false;

//         DOM.aiInput.focus();
//     }
// }


// /* =========================================================
//    ENTER TO SEND
// ========================================================= */

// function handleAIInputKeydown(event) {

//     /*
//      * Enter = send
//      * Shift + Enter = new line
//      */

//     if (
//         event.key === "Enter" &&
//         !event.shiftKey
//     ) {

//         event.preventDefault();

//         sendAIMessage();
//     }
// }


// /* =========================================================
//    REGISTER EVENTS
// ========================================================= */

// function registerAIBotEvents() {

//     DOM.aiBot?.addEventListener(
//         "click",
//         toggleAIBot
//     );

//     DOM.aiClose?.addEventListener(
//         "click",
//         closeAIBot
//     );

//     DOM.aiSend?.addEventListener(
//         "click",
//         sendAIMessage
//     );

//     DOM.aiInput?.addEventListener(
//         "keydown",
//         handleAIInputKeydown
//     );
// }


// /* =========================================================
//    INITIALIZE AI
// ========================================================= */

// registerAIBotEvents();



"use strict";

/*=========================================================
                    UNTOLD FRONTEND
                     PHASE 1
=========================================================*/

/*=========================================================
CONFIG
=========================================================*/
const CONFIG = {

    API_BASE: "https://pratice-qrzb.onrender.com",

    TOKEN_KEY: "UNTOLD_ACCESS_TOKEN",

    THEME_KEY: "UNTOLD_THEME"

};
/*=========================================================
GLOBAL STATE
=========================================================*/

const STATE = {

    token: null,

    user: null,

    notes: [],

    explore: [],

    editingId: null,

    deleteId: null,

    theme: "light",

    aiMessages: [],
    aiOpen: false,
    aiBusy: false,

};

/*=========================================================
DOM CACHE
=========================================================*/

const DOM = {
    aiBot: document.getElementById("aiBot"),
    aiChat: document.getElementById("aiChat"),
    aiMessages: document.getElementById("aiMessages"),
    aiInput: document.getElementById("aiInput"),
    aiSend: document.getElementById("aiSend"),
    aiClose: document.getElementById("aiClose"),
    aiThought: document.getElementById("aiThought"),

    body: document.body,

    /* ---------- Landing ---------- */

    navbar: document.getElementById("siteNavbar"),

    btnLogin: document.getElementById("btnLogin"),

    btnRegister: document.getElementById("btnRegister"),

    heroStart: document.getElementById("heroStart"),

    heroStart2: document.getElementById("heroStart2"),

    themeToggle: document.getElementById("themeToggle"),

    /* ---------- Authentication ---------- */

    loginPage: document.getElementById("loginPage"),

    registerPage: document.getElementById("registerPage"),

    loginBtn: document.getElementById("loginBtn"),

    registerBtn: document.getElementById("registerBtn"),

    back1: document.getElementById("back1"),

    back2: document.getElementById("back2"),

    openRegister: document.getElementById("openRegister"),

    openLogin: document.getElementById("openLogin"),

    /* ---------- Login ---------- */

    lemail: document.getElementById("lemail"),

    lpass: document.getElementById("lpass"),

    /* ---------- Register ---------- */

    rname: document.getElementById("rname"),

    rdisplay: document.getElementById("rdisplay"),

    remail: document.getElementById("remail"),

    rpass: document.getElementById("rpass"),

    /* ---------- Dashboard ---------- */

    dashboard: document.getElementById("dashboard"),

    logoutBtn: document.getElementById("logoutBtn"),

    themeToggleDashboard: document.getElementById("themeToggleDashboard"),

    tabMyNotes: document.getElementById("tabMyNotes"),

    tabExplore: document.getElementById("tabExplore"),

    myNotesSection: document.getElementById("myNotesSection"),

    exploreSection: document.getElementById("exploreSection"),

    title: document.getElementById("title"),

    content: document.getElementById("content"),

    saveBtn: document.getElementById("saveBtn"),

    notes: document.getElementById("notes"),

    exploreNotes: document.getElementById("exploreNotes"),

    formTitle: document.getElementById("formTitle"),

    editBar: document.getElementById("editBar"),

    editingId: document.getElementById("editingId"),

    cancelEditBtn: document.getElementById("cancelEditBtn"),

    composer: document.getElementById("composer"),

    /* ---------- Sidebar (mobile) ---------- */

    sidebar: document.querySelector(".sidebar"),

    sidebarOpen: document.getElementById("sidebarOpen"),

    sidebarClose: document.getElementById("sidebarClose"),

    sidebarBackdrop: document.querySelector(".sidebar-backdrop"),

    /* ---------- Utilities ---------- */

    loadingScreen: document.getElementById("loadingScreen"),

    toast: document.getElementById("toast"),

    toastText: document.getElementById("toastText"),

    toastIcon: document.getElementById("toastIcon"),

    fabCreate: document.getElementById("fabCreate"),

    backToTop: document.getElementById("backToTop"),

    deleteModal: document.getElementById("deleteModal"),

    confirmDelete: document.getElementById("confirmDelete"),

    cancelDelete: document.getElementById("cancelDelete"),

    emptyNotesTemplate: document.getElementById("emptyNotesTemplate"),

    emptyExploreTemplate: document.getElementById("emptyExploreTemplate"),

    mobileMenu: document.querySelector(".mobile-menu"),

    mobileMenuBackdrop: document.querySelector(".mobile-menu-backdrop"),

    mobileButton: document.querySelector(".mobile-menu-btn"),

    mobileLoginBtn: document.getElementById("mobileLoginBtn"),

    mobileRegisterBtn: document.getElementById("mobileRegisterBtn")

};

/*=========================================================
HELPERS
=========================================================*/

function isEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

function clearElement(element) {

    element.innerHTML = "";

}

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

/*=========================================================
LOCAL STORAGE
=========================================================*/

const Storage = {

    save(key, value) {

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

    },

    get(key, defaultValue = null) {

        const value = localStorage.getItem(key);

        if (!value) {

            return defaultValue;

        }

        try {

            return JSON.parse(value);

        }

        catch {

            return defaultValue;

        }

    },

    remove(key) {

        localStorage.removeItem(key);

    }

};

/*=========================================================
TOKEN
=========================================================*/

function saveToken(token) {

    STATE.token = token;

    Storage.save(CONFIG.TOKEN_KEY, token);

}

function loadToken() {

    STATE.token = Storage.get(CONFIG.TOKEN_KEY);

}

function removeToken() {

    STATE.token = null;

    Storage.remove(CONFIG.TOKEN_KEY);

}

/*=========================================================
API
=========================================================*/

/*=========================================================
AI TEXT UNWRAP

Some AI responses come back as a JSON string instead of
plain text (e.g. '{"response":"Hi there!","thought_id":null}')
because the raw model output wasn't unwrapped upstream.
This safely extracts just the human-readable text so the
chat never shows raw JSON, no matter what the API sends.
=========================================================*/

function extractAIText(raw) {

    if (typeof raw !== "string") return raw;

    let value = raw.trim();

    /* Unwrap up to a few levels in case it's JSON-in-JSON */
    for (let i = 0; i < 3; i++) {

        if (!(value.startsWith("{") && value.endsWith("}"))) break;

        try {
            const parsed = JSON.parse(value);

            if (parsed && typeof parsed === "object" && typeof parsed.response === "string") {
                value = parsed.response.trim();
                continue;
            }
        } catch (error) {
            /* Not valid JSON — treat as plain text */
        }

        break;
    }

    return value;
}

async function api(

    endpoint,

    {

        method = "GET",

        body = null,

        auth = true

    } = {}

) {

    const headers = {};

    if (auth && STATE.token) {

        headers.Authorization = `Bearer ${STATE.token}`;

    }

    let payload = body;

    if (body && !(body instanceof FormData)) {

        headers["Content-Type"] = "application/json";

        payload = JSON.stringify(body);

    }

    const response = await fetch(

        CONFIG.API_BASE + endpoint,

        {

            method,

            headers,

            body: payload

        }

    );

    const text = await response.text();

    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {

        throw {

            status: response.status,

            detail: data?.detail || "Something went wrong"

        };

    }

    return data;

}

/*=========================================================
END OF PHASE 1
=========================================================*/

/*=========================================================
                    PHASE 2
        THEME • TOAST • LOADER • MODALS
=========================================================*/

/*=========================================================
THEME
=========================================================*/

function applyTheme(theme) {

    STATE.theme = theme;

    Storage.save(CONFIG.THEME_KEY, theme);

    if (theme === "dark") {

        DOM.body.classList.add("dark");

        if (DOM.themeToggle) {
            DOM.themeToggle.innerHTML =
                '<i class="fa-solid fa-sun"></i>';
        }

        if (DOM.themeToggleDashboard) {
            DOM.themeToggleDashboard.innerHTML =
                '<i class="fa-solid fa-sun"></i>';
        }

    } else {

        DOM.body.classList.remove("dark");

        if (DOM.themeToggle) {
            DOM.themeToggle.innerHTML =
                '<i class="fa-solid fa-moon"></i>';
        }

        if (DOM.themeToggleDashboard) {
            DOM.themeToggleDashboard.innerHTML =
                '<i class="fa-solid fa-moon"></i>';
        }

    }

}

function toggleTheme() {

    applyTheme(

        STATE.theme === "dark"

            ? "light"

            : "dark"

    );

}

/*=========================================================
TOAST
=========================================================*/

let toastTimer;

function showToast(message, type = "success") {

    clearTimeout(toastTimer);

    DOM.toast.classList.add("show");

    DOM.toastText.textContent = message;

    switch (type) {

        case "success":

            DOM.toastIcon.className =
                "fa-solid fa-circle-check";

            break;

        case "error":

            DOM.toastIcon.className =
                "fa-solid fa-circle-xmark";

            break;

        case "warning":

            DOM.toastIcon.className =
                "fa-solid fa-triangle-exclamation";

            break;

        default:

            DOM.toastIcon.className =
                "fa-solid fa-circle-info";

    }

    toastTimer = setTimeout(() => {

        DOM.toast.classList.remove("show");

    }, 3000);

}

/*=========================================================
LOADER
=========================================================*/

function showLoader() {

    DOM.loadingScreen.classList.remove("hidden");

}

function hideLoader() {

    DOM.loadingScreen.classList.add("hidden");

}

/*=========================================================
MODALS
=========================================================*/

function openModal(modal) {

    modal.classList.remove("hidden");

    DOM.body.classList.add("modal-open");

}

function closeModal(modal) {

    modal.classList.add("hidden");

    const anyOpen =
        !DOM.loginPage.classList.contains("hidden") ||
        !DOM.registerPage.classList.contains("hidden") ||
        !DOM.deleteModal.classList.contains("hidden");

    if (!anyOpen) {

        DOM.body.classList.remove("modal-open");

    }

}

/*=========================================================
MOBILE MENU (landing navbar)
=========================================================*/

function openMobileMenu() {

    DOM.mobileMenu?.classList.add("active");

    DOM.mobileMenuBackdrop?.classList.add("show");

    DOM.mobileButton?.setAttribute("aria-expanded", "true");

    DOM.body.classList.add("modal-open");

}

function closeMobileMenu() {

    DOM.mobileMenu?.classList.remove("active");

    DOM.mobileMenuBackdrop?.classList.remove("show");

    DOM.mobileButton?.setAttribute("aria-expanded", "false");

    DOM.body.classList.remove("modal-open");

}

function toggleMobileMenu() {

    if (DOM.mobileMenu?.classList.contains("active")) {

        closeMobileMenu();

    } else {

        openMobileMenu();

    }

}

/*=========================================================
SIDEBAR (dashboard, mobile)
=========================================================*/

function openSidebar() {

    DOM.sidebar?.classList.add("active");

    DOM.sidebarBackdrop?.classList.add("show");

}

function closeSidebar() {

    DOM.sidebar?.classList.remove("active");

    DOM.sidebarBackdrop?.classList.remove("show");

}

/*=========================================================
LANDING / DASHBOARD
=========================================================*/

function showDashboard() {

    DOM.dashboard.classList.remove("hidden");

    document.querySelector(".hero")?.classList.add("hidden");
    document.querySelector(".features")?.classList.add("hidden");
    document.querySelector(".steps")?.classList.add("hidden");
    document.querySelector(".preview")?.classList.add("hidden");
    document.querySelector(".about")?.classList.add("hidden");
    document.querySelector(".cta")?.classList.add("hidden");
    document.querySelector("footer")?.classList.add("hidden");
    document.querySelector(".navbar")?.classList.add("hidden");

    showAIBot();


    closeModal(DOM.loginPage);

    closeModal(DOM.registerPage);

    closeMobileMenu();


    refreshDashboard();

}

function showLanding() {

    DOM.dashboard.classList.add("hidden");

    document.querySelector(".hero")?.classList.remove("hidden");
    document.querySelector(".features")?.classList.remove("hidden");
    document.querySelector(".steps")?.classList.remove("hidden");
    document.querySelector(".preview")?.classList.remove("hidden");
    document.querySelector(".about")?.classList.remove("hidden");
    document.querySelector(".cta")?.classList.remove("hidden");
    document.querySelector("footer")?.classList.remove("hidden");
    document.querySelector(".navbar")?.classList.remove("hidden");

    closeSidebar();

}

/*=========================================================
INITIALIZATION
=========================================================*/

async function init() {

    loadToken();

    applyTheme(

        Storage.get(

            CONFIG.THEME_KEY,

            "light"

        )

    );

    registerGlobalEvents();

    await restoreSession();

    hideLoader();

}

document.addEventListener(

    "DOMContentLoaded",

    init

);

/*=========================================================
                    PHASE 3
                AUTHENTICATION
=========================================================*/

/*=========================================================
REGISTER
=========================================================*/

async function registerUser() {

    const name = DOM.rname.value.trim();

    const displayName = DOM.rdisplay.value.trim();

    const email = DOM.remail.value.trim();

    const password = DOM.rpass.value;

    if (!name || !displayName || !email || !password) {

        showToast("Please fill all fields", "warning");

        return;

    }

    if (!isEmail(email)) {

        showToast("Invalid email address", "warning");

        return;

    }

    if (password.length < 8) {

        showToast("Password must be at least 8 characters", "warning");

        return;

    }

    try {

        showLoader();

        await api("/create_user", {

            method: "POST",

            auth: false,

            body: {

                name,

                display_name: displayName,

                email,

                password

            }

        });

        hideLoader();

        showToast("Account created successfully");

        closeModal(DOM.registerPage);

        openModal(DOM.loginPage);

        DOM.rname.value = "";

        DOM.rdisplay.value = "";

        DOM.remail.value = "";

        DOM.rpass.value = "";

    }

    catch (err) {

        hideLoader();

        showToast(err.detail, "error");

    }

}

/*=========================================================
LOGIN
=========================================================*/

async function loginUser() {

    const email = DOM.lemail.value.trim();

    const password = DOM.lpass.value;

    if (!email || !password) {

        showToast("Enter email and password", "warning");

        return;

    }

    try {

        showLoader();

        const form = new FormData();

        form.append("username", email);

        form.append("password", password);

        const response = await api("/login", {

            method: "POST",

            auth: false,

            body: form

        });

        saveToken(response.access_token);

        await loadCurrentUser();

        hideLoader();

        showToast("Welcome Back");

        showDashboard();

    }

    catch (err) {

        hideLoader();

        showToast(err.detail, "error");

    }

}

/*=========================================================
CURRENT USER
=========================================================*/

async function loadCurrentUser() {

    try {

        STATE.user = await api("/userdetails");

    }

    catch {

        removeToken();

        STATE.user = null;

    }

}

/*=========================================================
LOGOUT
=========================================================*/

function logout() {


    resetAIChat();
    removeToken();

    STATE.user = null;

    STATE.notes = [];

    STATE.explore = [];

    clearElement(DOM.notes);

    clearElement(DOM.exploreNotes);

    showLanding();

    showToast("Logged Out");

}

/*=========================================================
RESTORE SESSION
=========================================================*/

async function restoreSession() {

    if (!STATE.token) {

        return;

    }

    try {

        showLoader();

        await loadCurrentUser();

        /*
         * loadCurrentUser swallows its own errors (it clears the
         * token instead of throwing), so an invalid/expired token
         * has to be detected here by checking STATE.user directly -
         * otherwise the dashboard would show with no user loaded.
         */
        if (!STATE.user) {

            logout();

            return;

        }

        showDashboard();

    }

    catch {

        logout();

    }

    finally {

        hideLoader();

    }

}

/*=========================================================
                    PHASE 4
              DASHBOARD MANAGEMENT
=========================================================*/

/*=========================================================
GREETING
=========================================================*/

function updateGreeting() {

    if (!STATE.user) return;

    const heading = document.querySelector(".dashboard-header h1");

    const subtitle = document.querySelector(".dashboard-header p");

    let greeting = "Hello";

    const hour = new Date().getHours();

    if (hour < 12) {

        greeting = "Good Morning";

    }

    else if (hour < 17) {

        greeting = "Good Afternoon";

    }

    else {

        greeting = "Good Evening";

    }

    heading.textContent =
        `${greeting}, ${STATE.user.display_name} 👋`;

    subtitle.textContent =
        "What's on your mind today?";

}

/*=========================================================
TAB SWITCHING
=========================================================*/

function showMyThoughts() {

    DOM.myNotesSection.classList.remove("hidden");

    DOM.exploreSection.classList.add("hidden");

    DOM.tabMyNotes.classList.add("active");

    DOM.tabExplore.classList.remove("active");

    closeSidebar();

}

function showExplore() {

    DOM.exploreSection.classList.remove("hidden");

    DOM.myNotesSection.classList.add("hidden");

    DOM.tabExplore.classList.add("active");

    DOM.tabMyNotes.classList.remove("active");

    closeSidebar();

}

/*=========================================================
LOAD MY THOUGHTS
=========================================================*/

async function loadMyThoughts() {

    try {

        STATE.notes = await api("/view_thoughts");

        renderMyThoughts();

    }

    catch (err) {

        showToast(

            err.detail || "Unable to load thoughts",

            "error"

        );

    }

}

/*=========================================================
LOAD EXPLORE THOUGHTS
=========================================================*/

async function loadExploreThoughts() {

    try {

        STATE.explore = await api(

            "/view_thoughts?all=true"

        );

        renderExploreThoughts();

    }

    catch (err) {

        showToast(

            err.detail || "Unable to load explore",

            "error"

        );

    }

}

/*=========================================================
REFRESH DASHBOARD
=========================================================*/

async function refreshDashboard() {

    showLoader();

    try {

        await Promise.all([

            loadMyThoughts(),

            loadExploreThoughts()

        ]);

        updateGreeting();

    }

    finally {

        hideLoader();

    }

}

/*=========================================================
                    PHASE 5
                RENDER THOUGHTS
=========================================================*/

/*=========================================================
EMPTY STATES
=========================================================*/

function renderEmptyNotes() {

    clearElement(DOM.notes);

    DOM.notes.appendChild(

        DOM.emptyNotesTemplate.content.cloneNode(true)

    );

}

function renderEmptyExplore() {

    clearElement(DOM.exploreNotes);

    DOM.exploreNotes.appendChild(

        DOM.emptyExploreTemplate.content.cloneNode(true)

    );

}

/*=========================================================
MY THOUGHTS
=========================================================*/

function renderMyThoughts() {

    clearElement(DOM.notes);

    if (STATE.notes.length === 0) {

        renderEmptyNotes();

        return;

    }

    STATE.notes.forEach(note => {

        DOM.notes.insertAdjacentHTML(

            "beforeend",

            `
<div class="thought-card">

    <div class="thought-top">
        <h3>${escapeHTML(note.title)}</h3>

        <small>

            ${escapeHTML(STATE.user?.display_name || "You")}

        </small>
    </div>

    <p>
        ${escapeHTML(note.content).replace(/\n/g, "<br>")}
    </p>

    <div class="thought-footer">

        <span>❤️ ${note.likes}</span>

        <div>

            <button
                class="edit-btn"
                type="button"
                aria-label="Edit thought"
                onclick="editThought(${note.id})">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button
                class="delete-btn"
                type="button"
                aria-label="Delete thought"
                onclick="askDelete(${note.id})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

    </div>

</div>
`

        );

    });

}

/*=========================================================
EXPLORE
=========================================================*/

function renderExploreThoughts() {

    clearElement(DOM.exploreNotes);

    if (STATE.explore.length === 0) {

        renderEmptyExplore();

        return;

    }

    STATE.explore.forEach(note => {

        DOM.exploreNotes.insertAdjacentHTML(

            "beforeend",

            `
<div class="thought-card">

    <div class="thought-top">

        <h3>${escapeHTML(note.title)}</h3>

        <small>

            ${escapeHTML(note.author || note.display_name || "Unknown")}

        </small>

    </div>

    <p>

        ${escapeHTML(note.content).replace(/\n/g, "<br>")}

    </p>

    <div class="thought-footer">

        <span>

            ❤️ ${note.likes}

        </span>

        <button
            class="like-btn ${note.liked_by_me ? "liked" : ""}"
            type="button"
            onclick="likeThought(${note.id})">

            <i class="fa-solid fa-heart"></i>

            ${note.liked_by_me ? "Unlike" : "Like"}

        </button>

    </div>

</div>
`

        );

    });

}


/*=========================================================
                    PHASE 6
            CRUD • LIKE • EVENTS
=========================================================*/

/*=========================================================
SAVE THOUGHT
=========================================================*/

async function saveThought() {

    const title = DOM.title.value.trim();

    const content = DOM.content.value.trim();

    if (!title || !content) {

        showToast(
            "Title and content are required",
            "warning"
        );

        return;

    }

    try {

        showLoader();

        if (STATE.editingId === null) {

            await api("/create_thought", {

                method: "POST",

                body: {

                    title,

                    content

                }

            });

            showToast("Thought Shared");

        }

        else {

            await api(

                `/update_thought?id=${STATE.editingId}`,

                {

                    method: "PUT",

                    body: {

                        title,

                        content

                    }

                }

            );

            showToast("Thought Updated");

        }

        resetComposer();

        await refreshDashboard();

    }

    catch (err) {

        showToast(

            err.detail || "Something went wrong",

            "error"

        );

    }

    finally {

        hideLoader();

    }

}

/*=========================================================
RESET COMPOSER
=========================================================*/

function resetComposer() {

    STATE.editingId = null;

    DOM.title.value = "";

    DOM.content.value = "";

    DOM.editBar.classList.remove("show");

    DOM.formTitle.textContent =

        "Share a New Thought";

    DOM.saveBtn.innerHTML =

        `<i class="fa-solid fa-paper-plane"></i>
         Share Thought`;

}

/*=========================================================
EDIT
=========================================================*/

function editThought(id) {

    const note =

        STATE.notes.find(

            note => note.id === id

        );

    if (!note) return;

    STATE.editingId = id;

    DOM.title.value = note.title;

    DOM.content.value = note.content;

    DOM.editingId.textContent = id;

    DOM.formTitle.textContent =

        "Edit Thought";

    DOM.saveBtn.innerHTML =

        `<i class="fa-solid fa-floppy-disk"></i>
         Save Changes`;

    DOM.editBar.classList.add("show");

    showMyThoughts();

    DOM.composer?.scrollIntoView({

        top: 0,

        behavior: "smooth",

        block: "start"

    });

    DOM.title.focus();

}

/*=========================================================
DELETE
=========================================================*/

function askDelete(id) {

    STATE.deleteId = id;

    openModal(DOM.deleteModal);

}

async function confirmDeleteThought() {

    if (STATE.deleteId === null) {

        return;

    }

    try {

        showLoader();

        await api(

            `/delete_thought?id=${STATE.deleteId}`,

            {

                method: "DELETE"

            }

        );

        closeModal(DOM.deleteModal);

        STATE.deleteId = null;

        showToast("Thought Deleted");

        await refreshDashboard();

    }

    catch (err) {

        showToast(

            err.detail || "Unable to delete",

            "error"

        );

    }

    finally {

        hideLoader();

    }

}

/*=========================================================
CANCEL EDIT
=========================================================*/

function cancelEditing() {

    resetComposer();

}

/*=========================================================
LIKE
=========================================================*/

async function likeThought(id) {

    try {

        await api(

            `/like_thought/${id}`,

            {

                method: "POST"

            }

        );

        await loadExploreThoughts();

    }

    catch (err) {

        showToast(

            err.detail || "Unable to like thought",

            "error"

        );

    }

}

/*=========================================================
FAB — quick-create shortcut
=========================================================*/

function handleFabClick() {

    if (!DOM.dashboard.classList.contains("hidden")) {

        showMyThoughts();

        resetComposer();

        DOM.composer?.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

        DOM.title.focus();

    } else {

        openModal(DOM.registerPage);

    }

}

/*=========================================================
BACK TO TOP + NAVBAR SCROLL STATE
=========================================================*/

function handleScroll() {

    const scrolled = window.scrollY > 60;

    DOM.navbar?.classList.toggle("scrolled", scrolled);

    const pastThreshold = window.scrollY > 420;

    DOM.backToTop?.classList.toggle("show", pastThreshold);

}

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/*=========================================================
EVENT LISTENERS
=========================================================*/

function registerGlobalEvents() {

    /* Authentication */

    DOM.loginBtn?.addEventListener("click", loginUser);

    DOM.registerBtn?.addEventListener("click", registerUser);

    DOM.logoutBtn?.addEventListener("click", logout);

    /* Submit forms with Enter key */

    DOM.lpass?.addEventListener("keydown", e => {

        if (e.key === "Enter") loginUser();

    });

    DOM.rpass?.addEventListener("keydown", e => {

        if (e.key === "Enter") registerUser();

    });

    /* Composer */

    DOM.saveBtn?.addEventListener("click", saveThought);

    DOM.cancelEditBtn?.addEventListener("click", cancelEditing);

    /* Delete */

    DOM.confirmDelete?.addEventListener("click", confirmDeleteThought);

    DOM.cancelDelete?.addEventListener(

        "click",

        () => closeModal(DOM.deleteModal)

    );

    /* Tabs */

    DOM.tabMyNotes?.addEventListener(

        "click",

        showMyThoughts

    );

    DOM.tabExplore?.addEventListener(

        "click",

        showExplore

    );

    /* Theme */

    DOM.themeToggle?.addEventListener(

        "click",

        toggleTheme

    );

    DOM.themeToggleDashboard?.addEventListener(

        "click",

        toggleTheme

    );

    /* Landing */

    DOM.btnLogin?.addEventListener(

        "click",

        () => openModal(DOM.loginPage)

    );

    DOM.btnRegister?.addEventListener(

        "click",

        () => openModal(DOM.registerPage)

    );

    DOM.heroStart?.addEventListener(

        "click",

        () => openModal(DOM.registerPage)

    );

    DOM.heroStart2?.addEventListener(

        "click",

        () => openModal(DOM.registerPage)

    );

    DOM.back1?.addEventListener(

        "click",

        () => closeModal(DOM.loginPage)

    );

    DOM.back2?.addEventListener(

        "click",

        () => closeModal(DOM.registerPage)

    );

    DOM.openRegister?.addEventListener(

        "click",

        () => {

            closeModal(DOM.loginPage);

            openModal(DOM.registerPage);

        }

    );

    DOM.openLogin?.addEventListener(

        "click",

        () => {

            closeModal(DOM.registerPage);

            openModal(DOM.loginPage);

        }

    );

    /* Close auth modals by clicking the dark backdrop */

    DOM.loginPage?.addEventListener("click", e => {

        if (e.target === DOM.loginPage) closeModal(DOM.loginPage);

    });

    DOM.registerPage?.addEventListener("click", e => {

        if (e.target === DOM.registerPage) closeModal(DOM.registerPage);

    });

    DOM.deleteModal?.addEventListener("click", e => {

        if (e.target === DOM.deleteModal) closeModal(DOM.deleteModal);

    });

    /* Mobile menu (landing navbar) */

    DOM.mobileButton?.addEventListener("click", toggleMobileMenu);

    DOM.mobileMenuBackdrop?.addEventListener("click", closeMobileMenu);

    document.querySelectorAll(".mobile-menu a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    DOM.mobileLoginBtn?.addEventListener("click", () => {

        closeMobileMenu();

        openModal(DOM.loginPage);

    });

    DOM.mobileRegisterBtn?.addEventListener("click", () => {

        closeMobileMenu();

        openModal(DOM.registerPage);

    });

    /* Sidebar (dashboard, mobile) */

    DOM.sidebarOpen?.addEventListener("click", openSidebar);

    DOM.sidebarClose?.addEventListener("click", closeSidebar);

    DOM.sidebarBackdrop?.addEventListener("click", closeSidebar);

    /* FAB */

    DOM.fabCreate?.addEventListener("click", handleFabClick);

    /* Back to top */

    DOM.backToTop?.addEventListener("click", scrollToTop);

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    /* Escape key closes any open overlay */

    document.addEventListener("keydown", e => {

        if (e.key !== "Escape") return;

        if (!DOM.loginPage.classList.contains("hidden")) closeModal(DOM.loginPage);

        if (!DOM.registerPage.classList.contains("hidden")) closeModal(DOM.registerPage);

        if (!DOM.deleteModal.classList.contains("hidden")) closeModal(DOM.deleteModal);

        if (STATE.aiOpen) closeAIBot();

        closeMobileMenu();

        closeSidebar();

    });

    /* Collapse mobile nav automatically on resize to desktop */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 860) closeMobileMenu();

        if (window.innerWidth > 1100) closeSidebar();

    });

}


/* =========================================================
   AI CALMING COMPANION
========================================================= */

function showAIBot() {
    if (!STATE.token || !STATE.user) return;

    DOM.aiBot?.classList.remove("hidden");
}

function hideAIBot() {
    DOM.aiBot?.classList.add("hidden");
    DOM.aiChat?.classList.add("hidden");

    STATE.aiOpen = false;
}

function openAIBot() {
    if (!STATE.token || !STATE.user) return;

    STATE.aiOpen = true;

    DOM.aiBot?.classList.add("active");
    DOM.aiChat?.classList.remove("hidden");

    renderAIConversation();

    setTimeout(() => {
        DOM.aiInput?.focus();
    }, 100);
}

function closeAIBot() {
    STATE.aiOpen = false;

    DOM.aiBot?.classList.remove("active");
    DOM.aiChat?.classList.add("hidden");
}

function toggleAIBot() {
    if (STATE.aiOpen) {
        closeAIBot();
    } else {
        openAIBot();
    }
}


/* =========================================================
   RESET AI CHAT
========================================================= */

function resetAIChat() {
    STATE.aiMessages = [];
    STATE.aiBusy = false;
    STATE.aiOpen = false;

    if (DOM.aiMessages) {
        DOM.aiMessages.innerHTML = "";
    }

    if (DOM.aiThought) {
        DOM.aiThought.innerHTML = "";
        DOM.aiThought.classList.add("hidden");
    }

    DOM.aiBot?.classList.remove("active");
    DOM.aiBot?.classList.add("hidden");
    DOM.aiChat?.classList.add("hidden");
}


/* =========================================================
   RENDER CHAT
========================================================= */

function renderAIConversation() {

    if (!DOM.aiMessages) return;

    DOM.aiMessages.innerHTML = "";

    if (STATE.aiMessages.length === 0) {

        DOM.aiMessages.innerHTML = `
            <div class="ai-welcome-message">
                <div class="ai-welcome-icon">
                    🤍
                </div>

                <p>
                    Hey, I'm here with you.
                    What's on your mind?
                </p>
            </div>
        `;

        return;
    }

    STATE.aiMessages.forEach(message => {

        const messageElement = document.createElement("div");

        messageElement.className =
            message.role === "user"
                ? "ai-message user"
                : "ai-message assistant";

        const content = document.createElement("div");

        content.className = "ai-message-content";

        /*
         * textContent is intentional.
         * It prevents AI/user text from being interpreted as HTML.
         */
        content.textContent = message.content;

        messageElement.appendChild(content);

        DOM.aiMessages.appendChild(messageElement);
    });

    DOM.aiMessages.scrollTop =
        DOM.aiMessages.scrollHeight;
}


/* =========================================================
   TYPING INDICATOR
========================================================= */

function showAITyping() {

    if (!DOM.aiMessages) return;

    if (document.getElementById("aiTyping")) return;

    const typing = document.createElement("div");

    typing.id = "aiTyping";
    typing.className = "ai-message assistant";

    typing.innerHTML = `
        <div class="ai-message-content ai-typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    DOM.aiMessages.appendChild(typing);

    DOM.aiMessages.scrollTop =
        DOM.aiMessages.scrollHeight;
}

function hideAITyping() {
    document.getElementById("aiTyping")?.remove();
}


/* =========================================================
   SHOW USER'S PREVIOUS THOUGHT
========================================================= */

function renderAISuggestedThought(thought) {

    if (!DOM.aiThought) return;

    if (!thought) {

        DOM.aiThought.innerHTML = "";

        DOM.aiThought.classList.add("hidden");

        return;
    }

    DOM.aiThought.innerHTML = `
        <div class="ai-thought-card">

            <div class="ai-thought-label">
                <i class="fa-regular fa-lightbulb"></i>
                A thought you wrote before
            </div>

            <h4>${escapeHTML(thought.title)}</h4>

            <p>${escapeHTML(thought.content)}</p>

        </div>
    `;

    DOM.aiThought.classList.remove("hidden");
}


/* =========================================================
   SEND MESSAGE
========================================================= */

async function sendAIMessage() {

    if (STATE.aiBusy) return;

    if (!STATE.token || !STATE.user) {

        showToast(
            "Please log in to use the AI companion",
            "warning"
        );

        return;
    }

    const message =
        DOM.aiInput?.value.trim();

    if (!message) return;


    /* Add user's message */

    STATE.aiMessages.push({
        role: "user",
        content: message
    });


    /* Clear input */

    DOM.aiInput.value = "";


    /* Show user message */

    renderAIConversation();


    STATE.aiBusy = true;

    DOM.aiSend.disabled = true;
    DOM.aiInput.disabled = true;


    showAITyping();


    try {

        const response = await api("/ai/chat", {
            method: "POST",

            body: {
                messages: STATE.aiMessages
            }
        });


        hideAITyping();


        /* Add AI response */

        STATE.aiMessages.push({
            role: "assistant",
            content: extractAIText(response.response)
        });


        renderAIConversation();


        /* Display suggested thought */

    if (response.thought_id) {
    try {
        const thought = STATE.notes.find(
            note => note.id === response.thought_id
        );

        renderAISuggestedThought(thought || null);

    } catch (error) {
        renderAISuggestedThought(null);
    }

    } else {

    renderAISuggestedThought(null);
}

    } catch (error) {

        hideAITyping();

        /*
         * Remove the failed user message.
         */
        STATE.aiMessages.pop();

        renderAIConversation();

        console.error(
            "AI error:",
            error
        );

        showToast(
            error.detail ||
            "Unable to connect to AI companion",
            "error"
        );


    } finally {

        STATE.aiBusy = false;

        DOM.aiSend.disabled = false;
        DOM.aiInput.disabled = false;

        DOM.aiInput.focus();
    }
}


/* =========================================================
   ENTER TO SEND
========================================================= */

function handleAIInputKeydown(event) {

    /*
     * Enter = send
     * Shift + Enter = new line
     */

    if (
        event.key === "Enter" &&
        !event.shiftKey
    ) {

        event.preventDefault();

        sendAIMessage();
    }
}


/* =========================================================
   AUTO-GROW TEXTAREA
========================================================= */

function handleAIInputResize() {

    if (!DOM.aiInput) return;

    DOM.aiInput.style.height = "auto";

    DOM.aiInput.style.height =
        Math.min(DOM.aiInput.scrollHeight, 110) + "px";
}


/* =========================================================
   REGISTER EVENTS
========================================================= */

function registerAIBotEvents() {

    DOM.aiBot?.addEventListener(
        "click",
        toggleAIBot
    );

    DOM.aiClose?.addEventListener(
        "click",
        closeAIBot
    );

    DOM.aiSend?.addEventListener(
        "click",
        sendAIMessage
    );

    DOM.aiInput?.addEventListener(
        "keydown",
        handleAIInputKeydown
    );

    DOM.aiInput?.addEventListener(
        "input",
        handleAIInputResize
    );
}


/* =========================================================
   INITIALIZE AI
========================================================= */

registerAIBotEvents();