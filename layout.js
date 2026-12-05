const firebaseConfig = {
  apiKey: "AIzaSyAcWT6udXyxaO-NX85N1v-PFTzVJ9---NM",
  authDomain: "onchat-ef657.firebaseapp.com",
  databaseURL: "https://onchat-ef657-default-rtdb.firebaseio.com",
  projectId: "onchat-ef657",
  storageBucket: "onchat-ef657.appspot.com",
  messagingSenderId: "633382463794",
  appId: "1:633382463794:web:b400aefd8dc6c905390f2b"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

// مفتاحك الخاص من ملف Four2.json مع مفتاح احتياطي
const IMGBB_KEYS = [
  "6062c1a0e81e57b4484980358921462f",
  "7cf282429005f49c7c4bf1c9dd01859c"
];
const DEFAULT_AVATAR = "https://i.imgur.com/3VuCLtW.png";

if (!document.querySelector('link[href*="font-awesome"]')) {
  const fa = document.createElement("link");
  fa.rel = "stylesheet";
  fa.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
  document.head.appendChild(fa);
}

document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;
  const isAct = (page) => path.includes(page) ? "active" : "";
  const homeAct = (path.endsWith("/") || path.includes("index.html")) ? "active" : "";

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <div id="topNavbar">
        <a href="index.html" class="nav-item ${homeAct}">
          <span class="label">الرئيسية</span>
          <i class="fas fa-home"></i>
        </a>
        <a href="online.html" class="nav-item ${isAct("online.html")}">
          <span class="label">المتواجدين</span>
          <i class="fas fa-user-friends"></i>
        </a>
        <a href="pic.html" class="nav-item ${isAct("pic.html")}">
          <span class="label">الرفع</span>
          <i class="fas fa-cloud-upload-alt"></i>
        </a>
        <a href="chat.html" class="nav-item ${isAct("chat.html")}">
          <span class="label">الدردشة</span>
          <i class="fas fa-comments"></i>
        </a>
        <a href="edit-profile.html" class="nav-item ${isAct("edit-profile.html")}">
          <span class="label">الإعدادات</span>
          <i class="fas fa-user-gear"></i>
        </a>
      </div>

      <div class="wap-nav-container">
        <div class="wap-logo-section">
          <a href="profile.html">
            <img id="navUserAvatar" src="${DEFAULT_AVATAR}" alt="Avatar" class="wap-avatar-img">
          </a>
          <span>Four2</span>
        </div>

        <div class="wap-menu-parent">
          <div class="wap-toggle-btn" onclick="document.getElementById('four2Drop').classList.toggle('show')">
            <i class="fa fa-bars"></i>
          </div>
          <div class="wap-dropdown-menu" id="four2Drop">
            <a href="index.html"><i class="fa fa-home"></i> الرئيسية</a>
            <a href="profile.html"><i class="fa fa-user"></i> ملفي الشخصي</a>
            <a href="edit-profile.html"><i class="fa fa-user-gear"></i> تعديل ملفي</a>
            <a href="masegs.html"><i class="fa fa-envelope"></i> الرسائل الخاصة</a>
            <a href="users.html"><i class="fa fa-users"></i> قائمة الأعضاء</a>
            <a href="javascript:void(0)" onclick="auth.signOut()" style="color:#ff5252;"><i class="fa fa-right-from-bracket" style="color:#ff5252;"></i> خــروج</a>
          </div>
        </div>
        <div class="clear"></div>
      </div>

      <div id="statusBox" class="msg-alert"></div>
    `;
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="footer-box">
        <div>
          <a href="index.html">الرئيسية</a> |
          <a href="forum.html">المنتديات</a> |
          <a href="online.html">المتواجدون</a> |
          <a href="users.html">الأعضاء</a>
        </div>
        <div style="margin-top:4px;">Four2 Community © 2026</div>
      </div>
    `;
  }
});

auth.onAuthStateChanged((user) => {
  if (user) {
    db.ref("users/" + user.uid + "/lastSeen").set(Date.now());
    db.ref("users/" + user.uid + "/avatar").on("value", (s) => {
      const av = document.getElementById("navUserAvatar");
      if (av && s.val()) av.src = s.val();
    });
  }
});

// دالة رفع الصور مع محاولة تلقائية على المفتاحين
async function uploadToImgBB(file) {
  for (let i = 0; i < IMGBB_KEYS.length; i++) {
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEYS[i]}`, {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      if (data && data.success && data.data && data.data.url) {
        return data.data.url;
      }
    } catch (e) {}
  }
  throw new Error("تعذر رفع الصورة، تأكد من حجم الصورة والاتصال");
}

function showMsg(txt, isErr = false) {
  const b = document.getElementById("statusBox");
  if (!b) return alert(txt);
  b.innerText = txt;
  b.className = "msg-alert " + (isErr ? "err" : "ok");
  b.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => { b.style.display = "none"; }, 5000);
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
