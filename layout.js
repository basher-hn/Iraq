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

    /* الهيدر العلوي الشفاف المطابق للصورة الثانية */
    .f2-glass-header {
      background: rgba(244, 248, 253, 0.85);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      padding: 10px 8px 6px 8px;
      margin: 0 6px;
      position: sticky;
      top: 0;
      z-index: 900;
      text-align: center;
    }

    .f2-left-tools {
      float: left;
      font-size: 0;
      padding-top: 6px;
    }

    .f2-orb-btn {
      display: inline-block;
      position: relative;
      width: 36px;
      height: 36px;
      line-height: 36px;
      text-align: center;
      color: #0b2447 !important;
      font-size: 20px;
      margin-right: 8px;
      cursor: pointer;
      vertical-align: middle;
      text-decoration: none;
    }
    .f2-orb-btn:active {
      opacity: 0.7;
    }

    .f2-brand-center {
      display: inline-block;
      line-height: 1.05;
      vertical-align: middle;
      text-decoration: none;
      padding-top: 2px;
    }
    .f2-brand-logo-wrap {
      display: inline-block;
      vertical-align: middle;
      margin-left: 6px;
      width: 34px;
      height: 34px;
      line-height: 34px;
      border-radius: 6px;
      background: linear-gradient(180deg, #163a70 0%, #0b2447 100%);
      color: #FFFFFF !important;
      font-size: 18px;
      font-weight: 900;
      box-shadow: 0 3px 8px rgba(11, 36, 71, 0.25);
    }
    .f2-brand-text-wrap {
      display: inline-block;
      vertical-align: middle;
      text-align: right;
    }
    .f2-brand-main {
      display: block;
      font-size: 22px;
      font-weight: 900;
      color: #0b2447 !important;
      letter-spacing: -0.5px;
    }
    .f2-brand-sub {
      display: block;
      font-size: 8.5px;
      font-weight: 800;
      color: #0b2447;
      letter-spacing: 3px;
    }

    .f2-header-profile-wrap {
      float: right;
      position: relative;
      width: 46px;
      height: 46px;
      cursor: pointer;
    }
    .f2-header-profile-wrap img {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #FFFFFF;
      box-shadow: 0 3px 10px rgba(11, 36, 71, 0.16);
      display: block;
    }
    .f2-crown-badge {
      position: absolute;
      bottom: 0;
      left: -2px;
      width: 18px;
      height: 18px;
      line-height: 18px;
      text-align: center;
      border-radius: 50%;
      background: linear-gradient(180deg, #e2c08d, #b88c4a);
      color: #FFFFFF;
      font-size: 9px;
      border: 1.5px solid #FFFFFF;
    }

    .bell-red-badge {
      position: absolute;
      top: 1px;
      right: 1px;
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

    /* القائمة الجانبية */
    .f2-drawer-backdrop {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(11, 36, 71, 0.45);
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
      background: #f4f7fb;
      border-left: 1px solid #dce5f0;
      box-shadow: -8px 0 22px rgba(0, 0, 0, 0.2);
      z-index: 9999;
      padding: 8px;
      box-sizing: border-box;
      overflow-y: auto;
      transition: right 0.28s ease;
      text-align: right;
    }
    .f2-drawer-panel.open { right: 0; }

    .f2-drawer-user-box {
      background: linear-gradient(180deg, #163a70 0%, #0b2447 100%);
      border-radius: 6px;
      padding: 8px;
      margin-bottom: 8px;
      border: 1px solid #0b2447;
      box-shadow: 0 4px 10px rgba(11, 36, 71, 0.25);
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
      background: #FFFFFF;
      color: #0b2447 !important;
      padding: 8px;
      margin: 6px 0;
      border-radius: 6px;
      font-size: 13px;
      font-weight: bold;
      border: 1px solid #e6edf5;
      box-shadow: 0 2px 6px rgba(11, 36, 71, 0.04);
      text-align: right;
      text-decoration: none;
    }
    .f2-drawer-link i {
      float: right;
      color: #0b2447;
      width: 24px;
      height: 20px;
      line-height: 20px;
      text-align: center;
      margin-left: 8px;
      font-size: 14px;
    }

    .live-alert-strip {
      background: #FFFFFF;
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border: 1px solid #e6edf5;
      border-right: 4px solid #e74c3c;
      box-shadow: 0 2px 8px rgba(11, 36, 71, 0.05);
      font-size: 12px;
      font-weight: bold;
      color: #0b2447;
      cursor: pointer;
      text-align: right;
    }

    .notif-drop-panel {
      background: #FFFFFF;
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border: 1px solid #dce5f0;
      box-shadow: 0 12px 28px rgba(11, 36, 71, 0.14);
      text-align: right;
    }

    .notif-drop-head {
      background: #0b2447;
      color: #FFFFFF;
      padding: 6px 8px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 6px;
    }

    .notif-row-card {
      background: #f4f7fb;
      border-radius: 6px;
      padding: 8px;
      margin: 6px 0;
      border: 1px solid #e6edf5;
      cursor: pointer;
      font-size: 12px;
      font-weight: bold;
      color: #0b2447;
    }
    .notif-row-card.unread {
      border-right: 4px solid #0b2447;
      background: #eaf2ff;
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

    /* شريط التنقل السفلي يتوسطه زر (+) الدائري البارز */
    .f2-bottom-dock {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      max-width: 480px;
      margin: 0 auto;
      background: #FFFFFF;
      border-top: 1px solid #e6edf5;
      box-shadow: 0 -6px 20px rgba(11, 36, 71, 0.08);
      padding: 6px 4px 8px 4px;
      z-index: 880;
      text-align: center;
      font-size: 0;
    }
    .f2-dock-tab {
      display: inline-block;
      width: 19%;
      padding: 4px 2px;
      color: #475569 !important;
      font-size: 11px;
      font-weight: 700;
      vertical-align: bottom;
      text-decoration: none;
      box-sizing: border-box;
    }
    .f2-dock-tab i {
      display: block;
      font-size: 18px;
      margin-bottom: 4px;
    }
    .f2-dock-tab.active {
      color: #0b2447 !important;
    }
    .f2-dock-tab.active .f2-active-bar {
      display: block;
      width: 34px;
      height: 3px;
      background: #0b2447;
      border-radius: 3px;
      margin: 4px auto 0 auto;
    }

    .f2-dock-center-wrap {
      display: inline-block;
      width: 22%;
      vertical-align: bottom;
      position: relative;
    }
    .f2-dock-plus-orb {
      display: block;
      width: 54px;
      height: 54px;
      line-height: 48px;
      margin: -26px auto 2px auto;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #163a70, #0b2447);
      color: #FFFFFF !important;
      font-size: 24px;
      border: 4px solid #eef3f9;
      box-shadow: 0 6px 16px rgba(11, 36, 71, 0.35);
      text-decoration: none;
    }

    .footer-box {
      text-align: center;
      font-size: 11.5px;
      color: #64748b;
      padding: 10px 10px 84px 10px;
      margin: 6px;
      font-weight: bold;
    }
    .footer-box a { color: #0b2447; text-decoration: none; margin: 0 4px; }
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
  const isProfile = path.includes("profile") || path.includes("users");
  const isForum = path.includes("forum") || path.includes("topic");
  const isOnline = path.includes("online") || path.includes("pic");
  const isHome = !isProfile && !isForum && !isOnline && (path.includes("index") || path.endsWith("/"));

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <div id="f2DrawerBackdrop" class="f2-drawer-backdrop" onclick="toggleSideDrawer()"></div>
      <div id="f2SideDrawer" class="f2-drawer-panel">
        <div style="margin-bottom:8px;">
          <b style="font-size:17px; color:#0b2447;">قائمة Four2</b>
          <a href="javascript:void(0)" onclick="toggleSideDrawer()" class="f2-orb-btn" style="float:left; margin-right:0;">
            <i class="fas fa-xmark"></i>
          </a>
          <div style="clear:both;"></div>
        </div>

        <div class="f2-drawer-user-box">
          <img id="drawerUserAvatar" src="${DEFAULT_AVATAR}" class="f2-drawer-avatar" />
          <div style="overflow:hidden; padding-top:4px;">
            <div id="drawerUserName" style="font-size:14.5px; font-weight:bold;">زائر Four2</div>
            <div style="margin-top:4px;">
              <span id="drawerUserRank" style="background:#facc15; color:#0b2447; padding:2px 8px; border-radius:6px; font-size:10px; font-weight:bold;">عضو</span>
            </div>
          </div>
          <div style="clear:both;"></div>
        </div>

        <a href="index.html" class="f2-drawer-link"><i class="fas fa-home"></i> الرئيسية<div style="clear:both;"></div></a>
        <a href="profile.html" class="f2-drawer-link"><i class="fas fa-user"></i> ملفي الشخصي<div style="clear:both;"></div></a>
        <a href="edit-profile.html" class="f2-drawer-link"><i class="fas fa-pen"></i> تعديل ملفي<div style="clear:both;"></div></a>
        <a href="masegs.html" class="f2-drawer-link"><i class="fas fa-envelope"></i> الرسائل الخاصة<div style="clear:both;"></div></a>
        <a href="users.html" class="f2-drawer-link"><i class="fas fa-user-group"></i> الأعضاء والأصدقاء<div style="clear:both;"></div></a>
        <a href="forum.html" class="f2-drawer-link"><i class="fas fa-comments"></i> المنتديات<div style="clear:both;"></div></a>
        <a href="chat.html" class="f2-drawer-link"><i class="fas fa-comment-dots"></i> غرفة الدردشة<div style="clear:both;"></div></a>
        <a href="pic.html" class="f2-drawer-link"><i class="fas fa-image"></i> معرض الصور<div style="clear:both;"></div></a>
        <a href="online.html" class="f2-drawer-link"><i class="fas fa-users"></i> المتواجدون<div style="clear:both;"></div></a>
        <a href="javascript:void(0)" onclick="logoutNow()" class="f2-drawer-link" style="color:#e74c3c !important;">
          <i class="fas fa-right-from-bracket" style="color:#e74c3c;"></i> تسجيل خروج<div style="clear:both;"></div>
        </a>
      </div>

      <div class="f2-glass-header">
        <div class="f2-left-tools">
          <a href="javascript:void(0)" onclick="toggleNotifPanel()" class="f2-orb-btn" title="الإشعارات">
            <span id="navBellCountTop" class="bell-red-badge" style="display:none;">0</span>
            <i class="fas fa-bell"></i>
          </a>
          <a href="chat.html" class="f2-orb-btn" title="غرفة الدردشة"><i class="fas fa-comment-dots"></i></a>
        </div>

        <a href="index.html" class="f2-brand-center">
          <span class="f2-brand-logo-wrap">F2</span><span class="f2-brand-text-wrap">
            <span class="f2-brand-main">فور تو</span>
            <span class="f2-brand-sub">FOUR2</span>
          </span>
        </a>

        <div class="f2-header-profile-wrap" onclick="toggleSideDrawer()" title="القائمة وحسابي">
          <img id="headerTopAvatar" src="${DEFAULT_AVATAR}" />
          <span class="f2-crown-badge"><i class="fas fa-crown"></i></span>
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
          <div style="text-align:center; font-size:12px; color:#64748b; padding:6px;">لا توجد إشعارات حالياً</div>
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
      <a href="profile.html" class="f2-dock-tab ${isProfile ? 'active' : ''}">
        <i class="far fa-user"></i>
        حسابي
        ${isProfile ? '<span class="f2-active-bar"></span>' : ''}
      </a><a href="forum.html" class="f2-dock-tab ${isForum ? 'active' : ''}">
        <i class="fas fa-user-group"></i>
        المنتديات
        ${isForum ? '<span class="f2-active-bar"></span>' : ''}
      </a><div class="f2-dock-center-wrap">
        <a href="index.html" class="f2-dock-plus-orb" title="إضافة منشور"><i class="fas fa-plus"></i></a>
      </div><a href="online.html" class="f2-dock-tab ${isOnline ? 'active' : ''}">
        <i class="far fa-compass"></i>
        المتواجدين
        ${isOnline ? '<span class="f2-active-bar"></span>' : ''}
      </a><a href="index.html" class="f2-dock-tab ${isHome ? 'active' : ''}">
        <i class="fas fa-home"></i>
        الرئيسية
        ${isHome ? '<span class="f2-active-bar"></span>' : ''}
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
        <span style="float:left; color:#0b2447; font-size:11px;">عرض »</span>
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
      const hAv = document.getElementById("headerTopAvatar");
      const dName = document.getElementById("drawerUserName");
      const dRank = document.getElementById("drawerUserRank");
      if (dAv && d.avatar) dAv.src = d.avatar;
      if (hAv && d.avatar) hAv.src = d.avatar;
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
          listBox.innerHTML = `<div style="text-align:center; font-size:12px; color:#64748b; padding:6px;">لا توجد إشعارات حالياً</div>`;
        } else {
          let html = "";
          list.slice(0, 20).forEach((n) => {
            const timeStr = n.ts ? new Date(n.ts).toLocaleTimeString("ar-IQ", { hour: "2-digit", minute: "2-digit" }) : "";
            html += `
              <div class="notif-row-card ${n.read ? '' : 'unread'}" onclick="openSingleNotif('${n.key}', '${n.link || "index.html"}')">
                <i class="${n.icon || 'fas fa-bell'}" style="color:#0b2447; float:right; margin-left:6px; line-height:18px;"></i>
                <span>${n.title || "إشعار جديد"}</span>
                <span style="float:left; font-size:10px; color:#64748b;">${timeStr}</span>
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
