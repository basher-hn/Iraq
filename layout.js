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

const IMGBB_KEY = "6062c1a0e81e57b4484980358921462f";
const DEFAULT_AVATAR = "https://i.imgur.com/3VuCLtW.png";

(function loadIcons() {
  if (!document.querySelector('link[href*="font-awesome/6"]')) {
    const fa = document.createElement("link");
    fa.rel = "stylesheet";
    fa.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
    document.head.appendChild(fa);
  }
  const st = document.createElement("style");
  st.innerHTML = `
    #topNavbar i, .wap-nav-container i { font-family: "Font Awesome 6 Free" !important; font-weight: 900 !important; }
    #navBellBtn { position: relative !important; }
    .bell-red-badge {
      position: absolute;
      top: 2px;
      right: 6px;
      background: #e74c3c;
      color: #FFFFFF !important;
      border-radius: 6px;
      padding: 1px 5px;
      font-size: 10px;
      font-weight: bold;
      line-height: 1.2;
      border: 1px solid #FFFFFF;
      box-shadow: 0 2px 5px rgba(231, 76, 60, 0.5);
      z-index: 10;
    }
    .live-alert-strip {
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.88), rgba(224, 229, 236, 0.96));
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border: 1px solid #FFFFFF;
      border-right: 4px solid #e74c3c;
      box-shadow: 5px 5px 10px #B8BFC9, -5px -5px 10px #FFFFFF;
      font-size: 12px;
      font-weight: bold;
      color: #32383e;
      cursor: pointer;
    }
    .notif-drop-panel {
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.94), rgba(224, 229, 236, 0.98));
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border-top: 1.5px solid #FFFFFF;
      border-left: 1.5px solid #FFFFFF;
      border-right: 1px solid #B8BFC9;
      border-bottom: 1.5px solid #B8BFC9;
      box-shadow: 7px 7px 16px #B8BFC9, -7px -7px 16px #FFFFFF;
    }
    .notif-drop-head {
      background: linear-gradient(180deg, #5dade2 0%, #3498db 48%, #2980b9 52%, #2471a3 100%);
      color: #FFFFFF;
      padding: 6px 8px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 6px;
    }
    .notif-row-card {
      background: #E0E5EC;
      border-radius: 6px;
      padding: 8px;
      margin: 6px 0;
      border: 1px solid #FFFFFF;
      box-shadow: 3px 3px 6px #B8BFC9, -3px -3px 6px #FFFFFF;
      cursor: pointer;
      font-size: 12px;
      font-weight: bold;
      color: #32383e;
    }
    .notif-row-card.unread {
      border-right: 4px solid #3498db;
      background: rgba(255, 255, 255, 0.9);
    }
  `;
  document.head.appendChild(st);
})();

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
        <a href="javascript:void(0)" onclick="toggleNotifPanel()" class="nav-item" id="navBellBtn">
          <span id="navBellCount" class="bell-red-badge hidden">0</span>
          <span class="label">الإشعارات</span>
          <i class="fas fa-bell"></i>
        </a>
      </div>

      <!-- شريط تنبيه فوري يظهر تلقائياً عند وجود إشعارات أو طلبات صداقة -->
      <div id="liveSummaryBanner" class="live-alert-strip hidden" onclick="toggleNotifPanel()"></div>

      <!-- قائمة الإشعارات المنسدلة 3D -->
      <div id="globalNotifDrop" class="notif-drop-panel hidden">
        <div class="notif-drop-head">
          <span><i class="fas fa-bell"></i> الإشعارات والتنبيهات</span>
          <a href="javascript:void(0)" onclick="clearAllMyNotifs()" style="float:left; color:#FFFFFF; font-size:11px;">مسح الكل</a>
          <div class="clear"></div>
        </div>
        <div id="globalNotifList" style="max-height:240px; overflow-y:auto;">
          <div style="text-align:center; font-size:12px; color:#5a7d9a; padding:6px;">لا توجد إشعارات حالياً</div>
        </div>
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
            <i class="fas fa-bars"></i>
          </div>
          <div class="wap-dropdown-menu" id="four2Drop">
            <a href="index.html"><i class="fas fa-home"></i> الرئيسية</a>
            <a href="profile.html"><i class="fas fa-user"></i> ملفي الشخصي</a>
            <a href="edit-profile.html"><i class="fas fa-user-gear"></i> تعديل ملفي</a>
            <a href="masegs.html"><i class="fas fa-envelope"></i> الرسائل الخاصة</a>
            <a href="users.html"><i class="fas fa-users"></i> قائمة الأعضاء</a>
            <a href="javascript:void(0)" onclick="auth.signOut()" style="color:#ff5252;"><i class="fas fa-right-from-bracket" style="color:#ff5252;"></i> خــروج</a>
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

// دوال الإشعارات الحية
function pushNotification(targetUid, title, link, iconClass) {
  const me = auth.currentUser;
  if (!me || !targetUid || me.uid === targetUid) return;
  db.ref("notifications/" + targetUid).push({
    fromUid: me.uid,
    title: title,
    link: link || "index.html",
    icon: iconClass || "fas fa-bell",
    read: false,
    ts: Date.now()
  }).catch((e) => console.error("Notif Error:", e));
}

function toggleNotifPanel() {
  const panel = document.getElementById("globalNotifDrop");
  if (panel) panel.classList.toggle("hidden");
}

function openSingleNotif(key, link) {
  const me = auth.currentUser;
  if (me && key) {
    db.ref("notifications/" + me.uid + "/" + key + "/read").set(true).catch(() => {});
  }
  window.location.href = link || "index.html";
}

function clearAllMyNotifs() {
  const me = auth.currentUser;
  if (!me) return showMsg("يرجى تسجيل الدخول!", true);
  if (confirm("مسح جميع الإشعارات؟")) {
    db.ref("notifications/" + me.uid).remove().catch((e) => showMsg(e.message, true));
  }
}

// دوال نظام الصداقة المتكامل
async function sendFriendReq(targetUid, myName, myAvatar) {
  const me = auth.currentUser;
  if (!me) return showMsg("يرجى تسجيل الدخول أولاً!", true);
  if (!targetUid || me.uid === targetUid) return;
  try {
    await db.ref("friendRequests/" + targetUid + "/" + me.uid).set({
      uid: me.uid,
      name: myName || "عضو",
      avatar: myAvatar || DEFAULT_AVATAR,
      ts: Date.now()
    });
    pushNotification(
      targetUid,
      `أرسل لك ${myName || "عضو"} طلب صداقة جديد`,
      `profile.html`,
      "fas fa-user-plus"
    );
    showMsg("تم إرسال طلب الصداقة بنجاح!");
  } catch (e) {
    showMsg("تعذر إرسال الطلب: " + e.message, true);
  }
}

async function cancelFriendReq(targetUid) {
  const me = auth.currentUser;
  if (!me || !targetUid) return;
  try {
    await db.ref("friendRequests/" + targetUid + "/" + me.uid).remove();
    showMsg("تم إلغاء طلب الصداقة.");
  } catch (e) {
    showMsg("خطأ: " + e.message, true);
  }
}

async function acceptFriendReq(senderUid, myName, myAvatar, senderName, senderAvatar) {
  const me = auth.currentUser;
  if (!me || !senderUid) return;
  try {
    const now = Date.now();
    await db.ref("friends/" + me.uid + "/" + senderUid).set({
      uid: senderUid,
      name: senderName || "عضو",
      avatar: senderAvatar || DEFAULT_AVATAR,
      ts: now
    });
    await db.ref("friends/" + senderUid + "/" + me.uid).set({
      uid: me.uid,
      name: myName || "عضو",
      avatar: myAvatar || DEFAULT_AVATAR,
      ts: now
    });
    await db.ref("friendRequests/" + me.uid + "/" + senderUid).remove();
    pushNotification(
      senderUid,
      `وافق ${myName || "عضو"} على طلب صداقتك!`,
      `profile.html?uid=${me.uid}`,
      "fas fa-user-check"
    );
    showMsg("أصبحتما أصدقاء الآن!");
  } catch (e) {
    showMsg("خطأ في قبول الصداقة: " + e.message, true);
  }
}

async function declineFriendReq(senderUid) {
  const me = auth.currentUser;
  if (!me || !senderUid) return;
  try {
    await db.ref("friendRequests/" + me.uid + "/" + senderUid).remove();
    showMsg("تم رفض طلب الصداقة.");
  } catch (e) {
    showMsg("خطأ: " + e.message, true);
  }
}

async function removeFriend(friendUid) {
  const me = auth.currentUser;
  if (!me || !friendUid) return;
  if (!confirm("هل تريد إزالة هذا العضو من قائمة أصدقائك؟")) return;
  try {
    await db.ref("friends/" + me.uid + "/" + friendUid).remove();
    await db.ref("friends/" + friendUid + "/" + me.uid).remove();
    showMsg("تمت إزالة الصديق.");
  } catch (e) {
    showMsg("خطأ: " + e.message, true);
  }
}

let liveUnreadNotifs = 0;
let livePendingReqs = 0;
let liveUnreadMsgs = 0;

function updateLiveAlertsUI() {
  const total = liveUnreadNotifs + livePendingReqs;
  const badge = document.getElementById("navBellCount");
  if (badge) {
    badge.innerText = total;
    if (total > 0) badge.classList.remove("hidden");
    else badge.classList.add("hidden");
  }

  const banner = document.getElementById("liveSummaryBanner");
  if (banner) {
    const parts = [];
    if (livePendingReqs > 0) parts.push(`${livePendingReqs} طلب صداقة`);
    if (liveUnreadMsgs > 0) parts.push(`${liveUnreadMsgs} رسالة خاصة`);
    const otherNotifs = Math.max(0, liveUnreadNotifs - livePendingReqs - liveUnreadMsgs);
    if (otherNotifs > 0) parts.push(`${otherNotifs} تنبيه`);

    if (parts.length > 0) {
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <i class="fas fa-bell" style="color:#e74c3c; margin-left:4px;"></i>
        لديك: <span style="color:#e74c3c;">${parts.join(" و ")}</span>
        <span style="float:left; color:#3498db; font-size:11px;">عرض »</span>
        <div class="clear"></div>
      `;
    } else {
      banner.classList.add("hidden");
    }
  }
}

auth.onAuthStateChanged((user) => {
  if (user) {
    db.ref("users/" + user.uid + "/lastSeen").set(Date.now()).catch(() => {});
    db.ref("users/" + user.uid + "/avatar").on("value", (s) => {
      const av = document.getElementById("navUserAvatar");
      if (av && s.val()) av.src = s.val();
    });

    // مراقبة طلبات الصداقة الواردة
    db.ref("friendRequests/" + user.uid).on("value", (reqSnap) => {
      livePendingReqs = reqSnap.numChildren();
      updateLiveAlertsUI();
    });

    // مراقبة الإشعارات لحظياً
    db.ref("notifications/" + user.uid).on("value", (snap) => {
      let unread = 0;
      let msgsCnt = 0;
      const list = [];
      snap.forEach((c) => {
        const v = c.val();
        if (v && typeof v === "object") {
          if (v.read === false) {
            unread++;
            if (v.icon && v.icon.includes("envelope")) msgsCnt++;
          }
          list.unshift({ key: c.key, ...v });
        }
      });

      liveUnreadNotifs = unread;
      liveUnreadMsgs = msgsCnt;
      updateLiveAlertsUI();

      const listBox = document.getElementById("globalNotifList");
      if (listBox) {
        if (!list.length) {
          listBox.innerHTML = `<div style="text-align:center; font-size:12px; color:#5a7d9a; padding:6px;">لا توجد إشعارات حالياً</div>`;
        } else {
          let html = "";
          list.slice(0, 20).forEach((n) => {
            const timeStr = n.ts ? new Date(n.ts).toLocaleTimeString("ar-IQ", { hour: "2-digit", minute: "2-digit" }) : "";
            html += `
              <div class="notif-row-card ${n.read ? '' : 'unread'}" onclick="openSingleNotif('${n.key}', '${n.link || "index.html"}')">
                <i class="${n.icon || 'fas fa-bell'}" style="color:#3498db; margin-left:4px;"></i>
                <span>${n.title || "إشعار جديد"}</span>
                <span style="float:left; font-size:10px; color:#5a7d9a;">${timeStr}</span>
                <div class="clear"></div>
              </div>
            `;
          });
          listBox.innerHTML = html;
        }
      }
    });
  }
});

async function uploadToImgBB(file) {
  const fd = new FormData();
  fd.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
    method: "POST",
    body: fd
  });
  const data = await res.json();
  if (data && data.success) {
    return (data.data.image && data.data.image.url) || data.data.display_url || data.data.url;
  }
  throw new Error("فشل رفع الصورة");
}

function showMsg(txt, isErr = false) {
  const b = document.getElementById("statusBox");
  if (!b) return alert(txt);
  b.innerText = txt;
  b.className = "msg-alert " + (isErr ? "err" : "ok");
  b.style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => { b.style.display = "none"; }, 4500);
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
