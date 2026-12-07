const firebaseConfig = {
  apiKey: "AIzaSyAcWT6udXyxaO-NX85N1v-PFTzVJ9---NM",
  authDomain: "onchat-ef657.firebaseapp.com",
  databaseURL: "https://onchat-ef657-default-rtdb.firebaseio.com",
  projectId: "onchat-ef657",
  storageBucket: "onchat-ef657.appspot.com",
  messagingSenderId: "633382463794",
  appId: "1:633382463794:web:b400aefd8dc6c905390f2b"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.database();

const ADMIN_UID = "otdlWaB35AS5cNtnAo2VuUebadz2";
const IMGBB_KEY = "6062c1a0e81e57b4484980358921462f";
const DEFAULT_AVATAR = "https://i.imgur.com/3VuCLtW.png";

function isSuperAdmin(uid) {
  return uid === ADMIN_UID;
}

function getUserNameStyle(rank) {
  const r = (rank || "").trim();
  if (r.includes("المؤسس")) return "color:#d97706 !important; text-shadow:0 1px 2px rgba(217,119,6,0.25);";
  if (r.includes("مشرف")) return "color:#c0392b !important;";
  if (r.includes("مراقب")) return "color:#16a34a !important;";
  if (r.includes("VIP")) return "color:#8e44ad !important;";
  if (r.includes("مصمم")) return "color:#0284c7 !important;";
  return "";
}

(function loadIconsAndStyles() {
  if (!document.querySelector('link[href*="font-awesome/6"]')) {
    const fa = document.createElement("link");
    fa.rel = "stylesheet";
    fa.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
    document.head.appendChild(fa);
  }
  const st = document.createElement("style");
  st.innerHTML = `
    .f2-glass-header i, .f2-drawer-panel i, .live-alert-strip i, .notif-drop-panel i, .f2-bottom-dock i {
      font-family: "Font Awesome 6 Free" !important;
      font-weight: 900 !important;
    }

    /* الهيدر الزجاجي 3D الموزون */
    .f2-glass-header {
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.78) 0%, rgba(224, 229, 236, 0.94) 100%);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border-top: 1.5px solid #FFFFFF;
      border-left: 1.5px solid #FFFFFF;
      border-right: 1px solid #B8BFC9;
      border-bottom: 1.5px solid #B8BFC9;
      box-shadow: 6px 6px 14px rgba(166, 180, 200, 0.55), -6px -6px 14px #FFFFFF;
      position: sticky;
      top: 6px;
      z-index: 900;
      text-align: right;
    }

    .f2-logo-left {
      float: left;
      font-size: 23px;
      font-weight: 900;
      color: #1f4e79 !important;
      line-height: 36px;
      margin-left: 4px;
      letter-spacing: -0.5px;
      text-shadow: 0 1px 0 #FFFFFF;
      text-decoration: none;
    }

    .f2-right-tools {
      float: right;
      font-size: 0;
    }

    .f2-orb-btn {
      display: inline-block;
      position: relative;
      width: 36px;
      height: 36px;
      line-height: 36px;
      text-align: center;
      border-radius: 50%;
      background: #E0E5EC;
      color: #2980b9 !important;
      font-size: 14px;
      margin-left: 6px;
      border: 1.5px solid #FFFFFF;
      box-shadow: 3px 3px 7px rgba(166, 180, 200, 0.6), -3px -3px 7px #FFFFFF;
      cursor: pointer;
      vertical-align: middle;
      text-decoration: none;
    }
    .f2-orb-btn:active {
      box-shadow: inset 2px 2px 5px rgba(166, 180, 200, 0.7);
    }

    .bell-red-badge {
      position: absolute;
      top: -3px;
      right: -3px;
      background: #e74c3c;
      color: #FFFFFF !important;
      border-radius: 10px;
      padding: 1px 5px;
      font-size: 10px;
      font-weight: bold;
      line-height: 1.2;
      border: 1.5px solid #FFFFFF;
      z-index: 10;
    }

    /* القائمة الجانبية الزجاجية */
    .f2-drawer-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(26, 42, 58, 0.45);
      z-index: 9998;
      display: none;
    }
    .f2-drawer-backdrop.open { display: block; }

    .f2-drawer-panel {
      position: fixed;
      top: 0;
      right: -285px;
      width: 268px;
      height: 100%;
      background: linear-gradient(165deg, rgba(224, 229, 236, 0.97) 0%, rgba(208, 220, 234, 0.98) 100%);
      border-left: 1.5px solid #FFFFFF;
      box-shadow: -8px 0 22px rgba(0, 0, 0, 0.25);
      z-index: 9999;
      padding: 8px;
      box-sizing: border-box;
      overflow-y: auto;
      transition: right 0.28s ease;
      text-align: right;
    }
    .f2-drawer-panel.open { right: 0; }

    .f2-drawer-user-box {
      background: linear-gradient(180deg, #5dade2 0%, #3498db 48%, #2980b9 100%);
      border-radius: 6px;
      padding: 8px;
      margin-bottom: 8px;
      border: 1px solid #FFFFFF;
      box-shadow: 0 4px 10px rgba(41, 128, 185, 0.35);
      color: #FFFFFF;
    }

    .f2-drawer-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      object-fit: cover;
      float: right;
      margin-left: 8px;
      border: 2px solid #FFFFFF;
    }

    .f2-drawer-link {
      display: block;
      background: rgba(255, 255, 255, 0.88);
      color: #32383e !important;
      padding: 8px;
      margin: 6px 0;
      border-radius: 6px;
      font-size: 13px;
      font-weight: bold;
      border: 1px solid #FFFFFF;
      box-shadow: 4px 4px 8px rgba(166, 180, 200, 0.55), -2px -2px 5px #FFFFFF;
      text-align: right;
      text-decoration: none;
    }
    .f2-drawer-link i {
      float: right;
      color: #2980b9;
      width: 24px;
      height: 20px;
      line-height: 20px;
      text-align: center;
      margin-left: 8px;
      font-size: 14px;
    }

    .live-alert-strip {
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(224, 229, 236, 0.96));
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border: 1px solid #FFFFFF;
      border-right: 4px solid #e74c3c;
      box-shadow: 5px 5px 10px rgba(166, 180, 200, 0.5), -5px -5px 10px #FFFFFF;
      font-size: 12px;
      font-weight: bold;
      color: #32383e;
      cursor: pointer;
      text-align: right;
    }

    .notif-drop-panel {
      background: rgba(255, 255, 255, 0.97);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border: 1.5px solid #FFFFFF;
      box-shadow: 7px 7px 16px rgba(166, 180, 200, 0.7), -7px -7px 16px #FFFFFF;
      text-align: right;
    }

    .notif-drop-head {
      background: linear-gradient(180deg, #5dade2 0%, #2980b9 100%);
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
      cursor: pointer;
      font-size: 12px;
      font-weight: bold;
      color: #32383e;
    }
    .notif-row-card.unread {
      border-right: 4px solid #2980b9;
      background: rgba(255, 255, 255, 0.95);
    }

    .msg-alert {
      display: none;
      padding: 8px;
      margin: 6px;
      border-radius: 6px;
      font-size: 12.5px;
      font-weight: bold;
      text-align: center;
    }
    .msg-alert.ok { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
    .msg-alert.err { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }

    /* شريط التنقل السفلي الزجاجي الثابت */
    .f2-bottom-dock {
      position: fixed;
      bottom: 6px;
      left: 6px;
      right: 6px;
      max-width: 468px;
      margin: 0 auto;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.92) 0%, rgba(224, 229, 236, 0.98) 100%);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 6px;
      padding: 6px 4px;
      border-top: 1.5px solid #FFFFFF;
      border-left: 1.5px solid #FFFFFF;
      border-right: 1px solid #B8BFC9;
      border-bottom: 1.5px solid #B8BFC9;
      box-shadow: 0 -4px 16px rgba(166, 180, 200, 0.55), 0 4px 12px rgba(166, 180, 200, 0.45);
      z-index: 880;
      text-align: center;
      font-size: 0;
    }
    .f2-dock-tab {
      display: inline-block;
      width: 19.2%;
      margin: 0 0.4%;
      padding: 5px 2px;
      border-radius: 6px;
      color: #5a7d9a !important;
      font-size: 10.5px;
      font-weight: bold;
      vertical-align: middle;
      text-decoration: none;
      box-sizing: border-box;
    }
    .f2-dock-orb {
      display: block;
      width: 32px;
      height: 32px;
      line-height: 32px;
      margin: 0 auto 3px auto;
      border-radius: 50%;
      background: #E0E5EC;
      color: #2980b9;
      font-size: 13px;
      border: 1.5px solid #FFFFFF;
      box-shadow: 2px 2px 5px rgba(166, 180, 200, 0.6), -2px -2px 5px #FFFFFF;
    }
    .f2-dock-tab.active {
      background: rgba(255, 255, 255, 0.85);
      color: #1f4e79 !important;
      border: 1px solid #FFFFFF;
      box-shadow: inset 2px 2px 4px rgba(166, 180, 200, 0.45);
    }
    .f2-dock-tab.active .f2-dock-orb {
      background: linear-gradient(180deg, #5dade2 0%, #2980b9 100%);
      color: #FFFFFF;
      box-shadow: 2px 2px 6px rgba(41, 128, 185, 0.45);
    }

    .footer-box {
      text-align: center;
      font-size: 11.5px;
      color: #5a7d9a;
      padding: 10px 10px 78px 10px;
      margin: 6px;
      font-weight: bold;
    }
    .footer-box a { color: #2980b9; text-decoration: none; margin: 0 4px; }
  `;
  document.head.appendChild(st);
})();

function toggleSideDrawer() {
  const drawer = document.getElementById("f2SideDrawer");
  const backdrop = document.getElementById("f2DrawerBackdrop");
  if (drawer && backdrop) {
    drawer.classList.toggle("open");
    backdrop.classList.toggle("open");
  }
}

function logoutNow() {
  const me = auth.currentUser;
  if (me) {
    db.ref("users/" + me.uid + "/lastSeen").set(0).finally(() => auth.signOut());
  } else {
    auth.signOut();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.toLowerCase();
  const isUsers = path.includes("users") || path.includes("online");
  const isForum = path.includes("forum") || path.includes("topic");
  const isChat = path.includes("chat") || path.includes("masegs");
  const isPic = path.includes("pic");
  const isHome = !isUsers && !isForum && !isChat && !isPic && (path.includes("index") || path.endsWith("/"));

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <div id="f2DrawerBackdrop" class="f2-drawer-backdrop" onclick="toggleSideDrawer()"></div>
      <div id="f2SideDrawer" class="f2-drawer-panel">
        <div style="margin-bottom:8px;">
          <b style="font-size:17px; color:#1f4e79;">قائمة Four2</b>
          <a href="javascript:void(0)" onclick="toggleSideDrawer()" class="f2-orb-btn" style="float:left; margin-left:0;">
            <i class="fas fa-xmark"></i>
          </a>
          <div style="clear:both;"></div>
        </div>

        <div class="f2-drawer-user-box">
          <img id="drawerUserAvatar" src="${DEFAULT_AVATAR}" class="f2-drawer-avatar" />
          <div style="overflow:hidden; padding-top:4px;">
            <div id="drawerUserName" style="font-size:14.5px; font-weight:bold;">زائر Four2</div>
            <div style="margin-top:4px;">
              <span id="drawerUserRank" style="background:#f1c40f; color:#1a2a3a; padding:2px 8px; border-radius:6px; font-size:10px; font-weight:bold;">عضو</span>
            </div>
          </div>
          <div style="clear:both;"></div>
        </div>

        <a href="index.html" class="f2-drawer-link"><i class="fas fa-home"></i> الرئيسية<div style="clear:both;"></div></a>
        <a href="profile.html" class="f2-drawer-link"><i class="fas fa-user"></i> ملفي الشخصي<div style="clear:both;"></div></a>
        <a href="edit-profile.html" class="f2-drawer-link"><i class="fas fa-pen"></i> تعديل ملفي<div style="clear:both;"></div></a>
        <a href="masegs.html" class="f2-drawer-link"><i class="fas fa-envelope"></i> الرسائل الخاصة<div style="clear:both;"></div></a>
        <a href="users.html" class="f2-drawer-link"><i class="fas fa-user-group"></i> الأصدقاء والأعضاء<div style="clear:both;"></div></a>
        <a href="forum.html" class="f2-drawer-link"><i class="fas fa-comments"></i> المنتديات<div style="clear:both;"></div></a>
        <a href="chat.html" class="f2-drawer-link"><i class="fas fa-comment-dots"></i> غرفة الدردشة<div style="clear:both;"></div></a>
        <a href="pic.html" class="f2-drawer-link"><i class="fas fa-image"></i> معرض الصور 3D<div style="clear:both;"></div></a>
        <a href="online.html" class="f2-drawer-link"><i class="fas fa-users"></i> المتواجدون<div style="clear:both;"></div></a>
        <a href="javascript:void(0)" onclick="logoutNow()" class="f2-drawer-link" style="color:#e74c3c !important;">
          <i class="fas fa-right-from-bracket" style="color:#e74c3c;"></i> تسجيل خروج<div style="clear:both;"></div>
        </a>
      </div>

      <div class="f2-glass-header">
        <a href="index.html" class="f2-logo-left">Four2</a>

        <div class="f2-right-tools">
          <a href="users.html" class="f2-orb-btn" title="بحث والأعضاء"><i class="fas fa-magnifying-glass"></i></a>
          <a href="chat.html" class="f2-orb-btn" title="غرفة الدردشة"><i class="fas fa-comment-dots"></i></a>
          <a href="javascript:void(0)" onclick="toggleNotifPanel()" class="f2-orb-btn" title="الإشعارات">
            <span id="navBellCountTop" class="bell-red-badge" style="display:none;">0</span>
            <i class="fas fa-bell"></i>
          </a>
          <a href="javascript:void(0)" onclick="toggleSideDrawer()" class="f2-orb-btn" style="margin-left:0;" title="القائمة">
            <i class="fas fa-bars"></i>
          </a>
        </div>
        <div style="clear:both;"></div>
      </div>

      <div id="liveSummaryBanner" class="live-alert-strip" style="display:none;" onclick="toggleNotifPanel()"></div>

      <div id="globalNotifDrop" class="notif-drop-panel" style="display:none;">
        <div class="notif-drop-head">
          <i class="fas fa-bell" style="float:right; margin-left:6px; line-height:18px;"></i>
          <span>الإشعارات والتنبيهات</span>
          <a href="javascript:void(0)" onclick="clearAllMyNotifs()" style="float:left; color:#FFFFFF; font-size:11px; text-decoration:none;">مسح الكل</a>
          <div style="clear:both;"></div>
        </div>
        <div id="globalNotifList" style="max-height:240px; overflow-y:auto;">
          <div style="text-align:center; font-size:12px; color:#5a7d9a; padding:6px;">لا توجد إشعارات حالياً</div>
        </div>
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

  if (!document.getElementById("f2BottomDock") && !document.querySelector(".p3d-bottom-dock")) {
    const dock = document.createElement("div");
    dock.id = "f2BottomDock";
    dock.className = "f2-bottom-dock";
    dock.innerHTML = `
      <a href="users.html" class="f2-dock-tab ${isUsers ? 'active' : ''}">
        <span class="f2-dock-orb"><i class="fas fa-user-group"></i></span>
        الأعضاء
      </a><a href="forum.html" class="f2-dock-tab ${isForum ? 'active' : ''}">
        <span class="f2-dock-orb"><i class="fas fa-comments"></i></span>
        المنتديات
      </a><a href="chat.html" class="f2-dock-tab ${isChat ? 'active' : ''}">
        <span class="f2-dock-orb"><i class="fas fa-comment-dots"></i></span>
        الدردشة
      </a><a href="pic.html" class="f2-dock-tab ${isPic ? 'active' : ''}">
        <span class="f2-dock-orb"><i class="fas fa-camera"></i></span>
        الصور
      </a><a href="index.html" class="f2-dock-tab ${isHome ? 'active' : ''}">
        <span class="f2-dock-orb"><i class="fas fa-home"></i></span>
        الرئيسية
      </a>
    `;
    document.body.appendChild(dock);
  }
});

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
  }).catch(() => {});
}

function toggleNotifPanel() {
  const panel = document.getElementById("globalNotifDrop");
  if (panel) panel.style.display = (panel.style.display === "block") ? "none" : "block";
}

function openSingleNotif(key, link) {
  const me = auth.currentUser;
  if (me && key) db.ref("notifications/" + me.uid + "/" + key + "/read").set(true).catch(() => {});
  window.location.href = link || "index.html";
}

function clearAllMyNotifs() {
  const me = auth.currentUser;
  if (!me) return showMsg("يرجى تسجيل الدخول!", true);
  if (confirm("مسح جميع الإشعارات؟")) db.ref("notifications/" + me.uid).remove();
}

async function sendFriendReq(targetUid, myName, myAvatar) {
  const me = auth.currentUser;
  if (!me) return showMsg("يرجى تسجيل الدخول أولاً!", true);
  if (!targetUid || me.uid === targetUid) return;
  try {
    await db.ref("friendRequests/" + targetUid + "/" + me.uid).set({
      uid: me.uid, name: myName || "عضو", avatar: myAvatar || DEFAULT_AVATAR, ts: Date.now()
    });
    pushNotification(targetUid, `أرسل لك ${myName || "عضو"} طلب صداقة جديد`, `profile.html`, "fas fa-user-plus");
    showMsg("تم إرسال طلب الصداقة بنجاح!");
  } catch (e) { showMsg("تعذر إرسال الطلب: " + e.message, true); }
}

async function cancelFriendReq(targetUid) {
  const me = auth.currentUser;
  if (!me || !targetUid) return;
  try {
    await db.ref("friendRequests/" + targetUid + "/" + me.uid).remove();
    showMsg("تم إلغاء طلب الصداقة.");
  } catch (e) { showMsg("خطأ: " + e.message, true); }
}

async function acceptFriendReq(senderUid, myName, myAvatar, senderName, senderAvatar) {
  const me = auth.currentUser;
  if (!me || !senderUid) return;
  try {
    const now = Date.now();
    await db.ref("friends/" + me.uid + "/" + senderUid).set({ uid: senderUid, name: senderName || "عضو", avatar: senderAvatar || DEFAULT_AVATAR, ts: now });
    await db.ref("friends/" + senderUid + "/" + me.uid).set({ uid: me.uid, name: myName || "عضو", avatar: myAvatar || DEFAULT_AVATAR, ts: now });
    await db.ref("friendRequests/" + me.uid + "/" + senderUid).remove();
    pushNotification(senderUid, `وافق ${myName || "عضو"} على طلب صداقتك!`, `profile.html?uid=${me.uid}`, "fas fa-user-check");
    showMsg("أصبحتما أصدقاء الآن!");
  } catch (e) { showMsg("خطأ: " + e.message, true); }
}

async function declineFriendReq(senderUid) {
  const me = auth.currentUser;
  if (!me || !senderUid) return;
  try {
    await db.ref("friendRequests/" + me.uid + "/" + senderUid).remove();
    showMsg("تم رفض طلب الصداقة.");
  } catch (e) { showMsg("خطأ: " + e.message, true); }
}

async function removeFriend(friendUid) {
  const me = auth.currentUser;
  if (!me || !friendUid) return;
  if (!confirm("هل تريد إزالة هذا العضو من قائمة أصدقائك؟")) return;
  try {
    await db.ref("friends/" + me.uid + "/" + friendUid).remove();
    await db.ref("friends/" + friendUid + "/" + me.uid).remove();
    showMsg("تمت إزالة الصديق.");
  } catch (e) { showMsg("خطأ: " + e.message, true); }
}

let liveUnreadNotifs = 0;
let livePendingReqs = 0;
let liveUnreadMsgs = 0;

function updateLiveAlertsUI() {
  const total = liveUnreadNotifs + livePendingReqs;
  const badge = document.getElementById("navBellCountTop");
  if (badge) {
    badge.innerText = total;
    badge.style.display = total > 0 ? "inline-block" : "none";
  }

  const banner = document.getElementById("liveSummaryBanner");
  if (banner) {
    const parts = [];
    if (livePendingReqs > 0) parts.push(`${livePendingReqs} طلب صداقة`);
    if (liveUnreadMsgs > 0) parts.push(`${liveUnreadMsgs} رسالة خاصة`);
    const otherNotifs = Math.max(0, liveUnreadNotifs - livePendingReqs - liveUnreadMsgs);
    if (otherNotifs > 0) parts.push(`${otherNotifs} تنبيه`);

    if (parts.length > 0) {
      banner.style.display = "block";
      banner.innerHTML = `
        <i class="fas fa-bell" style="color:#e74c3c; float:right; margin-left:6px; line-height:18px;"></i>
        <span>لديك: <span style="color:#e74c3c;">${parts.join(" و ")}</span></span>
        <span style="float:left; color:#2980b9; font-size:11px;">عرض »</span>
        <div style="clear:both;"></div>
      `;
    } else {
      banner.style.display = "none";
    }
  }
}

auth.onAuthStateChanged((user) => {
  if (user) {
    if (!isSuperAdmin(user.uid)) {
      db.ref("banned/" + user.uid).on("value", (bSnap) => {
        if (bSnap.exists()) {
          alert("تم حظرك وطردك من موقع Four2 من قبل الإدارة!");
          db.ref("users/" + user.uid + "/lastSeen").set(0).finally(() => auth.signOut());
        }
      });
    } else {
      db.ref("users/" + user.uid + "/rank").set("المؤسس").catch(() => {});
    }

    db.ref("users/" + user.uid + "/lastSeen").set(Date.now()).catch(() => {});
    db.ref("users/" + user.uid).on("value", (s) => {
      const d = s.val();
      if (!d) return;
      const dAv = document.getElementById("drawerUserAvatar");
      const dName = document.getElementById("drawerUserName");
      const dRank = document.getElementById("drawerUserRank");
      if (dAv && d.avatar) dAv.src = d.avatar;
      if (dName && d.name) {
        dName.innerText = d.name;
        dName.style.cssText = "font-size:14.5px; font-weight:bold; " + getUserNameStyle(d.rank);
      }
      if (dRank && d.rank) dRank.innerText = d.rank;
    });

    db.ref("friendRequests/" + user.uid).on("value", (reqSnap) => {
      livePendingReqs = reqSnap.numChildren();
      updateLiveAlertsUI();
    });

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
                <i class="${n.icon || 'fas fa-bell'}" style="color:#2980b9; float:right; margin-left:6px; line-height:18px;"></i>
                <span>${n.title || "إشعار جديد"}</span>
                <span style="float:left; font-size:10px; color:#5a7d9a;">${timeStr}</span>
                <div style="clear:both;"></div>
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
