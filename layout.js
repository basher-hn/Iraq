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

const IMGBB_API_KEY = "7cf282429005f49c7c4bf1c9dd01859c";
const DEFAULT_AVATAR = "https://i.ibb.co/4pDNDk1/avatar.png";

// رسم الهيدر والفوتر تلقائياً
document.addEventListener("DOMContentLoaded", () => {
  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="header-box">
        <h1>OnChat • مجتمع التواصل</h1>
        <div style="font-size:11px; color:#e0f2fe;">أهلاً بكم في عالم الدردشة والمنتديات</div>
      </div>
      <div class="top-nav">
        <a href="index.html">🏠 الرئيسية</a>
        <a href="chat.html">💬 الدردشة</a>
        <a href="forum.html">📝 المنتدى</a>
        <a href="pic.html">🖼️ الصور</a>
        <a href="masegs.html">✉️ الرسائل</a>
        <a href="profile.html">👤 بروفايلي</a>
      </div>
      <div id="statusBox" class="msg-alert"></div>
    `;
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="footer-box">
        <div><a href="index.html">الرئيسية</a> | <a href="online.html">المتواجدون</a> | <a href="users.html">الأعضاء</a></div>
        <div style="margin-top:6px;">جميع الحقوق محفوظة © OnChat 2026</div>
      </div>
    `;
  }
});

// تحديث حالة التواجد (Online)
auth.onAuthStateChanged((user) => {
  if (user) {
    db.ref("users/" + user.uid + "/lastSeen").set(Date.now());
  }
});

async function uploadToImgBB(file) {
  const formData = new FormData();
  formData.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: "POST",
    body: formData
  });
  const data = await res.json();
  if (data.success) return data.data.url;
  throw new Error("فشل رفع الصورة");
}

function showMsg(txt, isErr = false) {
  const b = document.getElementById("statusBox");
  if (!b) return;
  b.innerText = txt;
  b.className = "msg-alert " + (isErr ? "err" : "ok");
  b.style.display = "block";
  setTimeout(() => { b.style.display = "none"; }, 5000);
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
