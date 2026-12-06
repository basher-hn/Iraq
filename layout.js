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

const ADMIN_UID = "otdlWaB35AS5cNtnAo2VuUebadz2";
const IMGBB_KEY = "6062c1a0e81e57b4484980358921462f";
const DEFAULT_AVATAR = "https://i.imgur.com/3VuCLtW.png";

function isSuperAdmin(uid) {
  return uid === ADMIN_UID;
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
    .f2-classic-header i, .f2-drawer-panel i, .f2-top-grid i {
      font-family: "Font Awesome 6 Free" !important;
      font-weight: 900 !important;
    }

    .f2-classic-header {
      background: linear-gradient(180deg, #5dade2 0%, #3498db 48%, #2980b9 52%, #2471a3 100%);
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border-top: 1.5px solid rgba(255, 255, 255, 0.85);
      border-bottom: 1.5px solid #1b4f72;
      box-shadow: 0 5px 12px rgba(41, 128, 185, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.6);
    }

    .f2-brand-row {
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.25);
      margin-bottom: 8px;
    }

    .f2-header-icon-btn {
      display: inline-block;
      position: relative;
      width: 38px;
      height: 38px;
      line-height: 38px;
      text-align: center;
      background: linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 100%);
      color: #FFFFFF !important;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.65);
      font-size: 16px;
      box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);
      cursor: pointer;
    }

    .f2-logo-title {
      font-size: 21px;
      font-weight: 900;
      color: #FFFFFF;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
      line-height: 38px;
      margin-right: 8px;
    }

    .bell-red-badge {
      position: absolute;
      top: -4px;
      left: -4px;
      background: #e74c3c;
      color: #FFFFFF !important;
      border-radius: 6px;
      padding: 1px 5px;
      font-size: 10px;
      font-weight: bold;
      line-height: 1.2;
      border: 1.5px solid #FFFFFF;
      box-shadow: 0 2px 5px rgba(231, 76, 60, 0.6);
      z-index: 10;
    }

    .f2-top-grid {
      width: 100%;
      border-collapse: separate;
      border-spacing: 4px 0;
    }

    .f2-top-cell {
      width: 20%;
      text-align: center;
    }

    .f2-sq-btn {
      display: block;
      position: relative;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.08) 100%);
      color: #FFFFFF !important;
      padding: 6px 2px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.55);
      box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);
      font-size: 10.5px;
      font-weight: bold;
    }

    .f2-sq-btn.active {
      background: #E0E5EC;
      color: #2980b9 !important;
      border: 1px solid #FFFFFF;
      box-shadow: inset 2px 2px 5px #B8BFC9;
    }

    .f2-sq-btn i {
      display: block;
      font-size: 15px;
      margin-bottom: 3px;
    }

    .f2-drawer-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(26, 42, 58, 0.45);
      z-index: 9998;
      display: none;
    }

    .f2-drawer-backdrop.open {
      display: block;
    }

    .f2-drawer-panel {
      position: fixed;
      top: 0;
      right: -285px;
      width: 268px;
      height: 100%;
      background: linear-gradient(165deg, rgba(224, 229, 236, 0.96) 0%, rgba(198, 214, 232, 0.97) 50%, rgba(52, 152, 219, 0.92) 100%);
      border-left: 1.5px solid #FFFFFF;
      box-shadow: -8px 0 22px rgba(0, 0, 0, 0.28);
      z-index: 9999;
      padding: 8px;
      box-sizing: border-box;
      overflow-y: auto;
      transition: right 0.28s ease;
    }

    .f2-drawer-panel.open {
      right: 0;
    }

    .f2-drawer-user-box {
      background: linear-gradient(180deg, #5dade2 0%, #3498db 48%, #2980b9 52%, #2471a3 100%);
      border-radius: 6px;
      padding: 8px;
      margin-bottom: 8px;
      border: 1px solid #FFFFFF;
      box-shadow: 0 4px 10px rgba(41, 128, 185, 0.35);
      color: #FFFFFF;
    }

    .f2-drawer-avatar {
      width: 54px;
      height: 54px;
      border-radius: 6px;
      object-fit: cover;
      float: right;
      margin-left: 8px;
      border: 2px solid #FFFFFF;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
    }

    .f2-drawer-link {
      display: block;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(224, 229, 236, 0.96) 100%);
      color: #32383e !important;
      padding: 8px;
      margin: 6px 0;
      border-radius: 6px;
      font-size: 13px;
      font-weight: bold;
      border: 1px solid #FFFFFF;
      box-shadow: 4px 4px 8px rgba(184, 191, 201, 0.85), -2px -2px 5px #FFFFFF;
      text-align: right;
    }

    .f2-drawer-link i {
      float: right;
      color: #3498db;
      width: 24px;
      height: 20px;
      line-height: 20px;
      text-align: center;
      margin-left: 8px;
      font-size: 15px;
    }

    .f2-drawer-admin-btn {
      background: linear-gradient(180deg, #f7dc6f 0%, #f1c40f 100%) !important;
      color: #1a2a3a !important;
      border: 1px solid #FFFFFF !important;
    }

    .live-alert-strip {
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(224, 229, 236, 0.96));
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
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(224, 229, 236, 0.98));
      border-radius: 6px;
      padding: 8px;
      margin: 6px;
      border: 1.5px solid #FFFFFF;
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
      background: rgba(255, 255, 255, 0.92);
    }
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
  const path = window.location.pathname;
  const isAct = (page) => path.includes(page) ? "active" : "";
  const homeAct = (path.endsWith("/") || path.includes("index.html")) ? "active" : "";

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <div id="f2DrawerBackdrop" class="f2-drawer-backdrop" onclick="toggleSideDrawer()"></div>
      <div id="f2SideDrawer" class="f2-drawer-panel">
        <div style="text-align:left; margin-bottom:6px;">
          <a href="javascript:void(0)" onclick="toggleSideDrawer()" class="f2-header-icon-btn" style="background:#3498db; width:34px; height:34px; line-height:34px;">
            <i class="fas fa-xmark"></i>
          </a>
        </div>

        <div class="f2-drawer-user-box">
          <img id="drawerUserAvatar" src="${DEFAULT_AVATAR}" class="f2-drawer-avatar" />
          <div style="padding-top:4px;">
            <div id="drawerUserName" style="font-size:15px; font-weight:bold;">زائر Four2</div>
            <div style="margin-top:4px;">
              <span id="drawerUserRank" style="background:#f1c40f; color:#1a2a3a; padding:2px 8px; border-radius:6px; font-size:10px; font-weight:bold;">عضو</span>
            </div>
          </div>
          <div class="clear"></div>
        </div>

        <!-- زر لوحة الإدارة يظهر فقط للأدمن العام -->
        <a href="admin.html" id="drawerAdminLink" class="f2-drawer-link f2-drawer-admin-btn hidden">
          <i class="fas fa-shield-halved" style="color:#1a2a3a;"></i> لوحة تحكم الإدارة
        </a>

        <a href="index.html" class="f2-drawer-link"><i class="fas fa-home"></i> الرئيسية</a>
        <a href="profile.html" class="f2-drawer-link"><i class="fas fa-user"></i> ملفي الشخصي</a>
        <a href="edit-profile.html" class="f2-drawer-link"><i class="fas fa-pen"></i> تعديل ملفي</a>
        <a href="masegs.html" class="f2-drawer-link"><i class="fas fa-envelope"></i> الرسائل الخاصة</a>
        <a href="users.html" class="f2-drawer-link"><i class="fas fa-user-group"></i> الأصدقاء</a>
        <a href="forum.html" class="f2-drawer-link"><i class="fas fa-comments"></i> المنتديات</a>
        <a href="chat.html" class="f2-drawer-link"><i class="fas fa-comment-dots"></i> غرفة الدردشة</a>
        <a href="pic.html" class="f2-drawer-link"><i class="fas fa-image"></i> <span style="unicode-bidi:embed;">معرض الصور 3D</span></a>
        <a href="online.html" class="f2-drawer-link"><i class="fas fa-users"></i> المتواجدون</a>
        <a href="javascript:void(0)" onclick="logoutNow()" class="f2-drawer-link" style="color:#e74c3c !important;">
          <i class="fas fa-right-from-bracket" style="color:#e74c3c;"></i> تسجيل خروج
        </a>
      </div>

      <div class="f2-classic-header">
        <div class="f2-brand-row">
          <a href="javascript:void(0)" onclick="toggleSideDrawer()" class="f2-header-icon-btn" style="float:right;" title="القائمة">
            <i class="fas fa-bars"></i>
          </a>
          <a href="index.html" class="f2-logo-title" style="float:right;">Four2</a>

          <a href="javascript:void(0)" onclick="toggleNotifPanel()" class="f2-header-icon-btn" style="float:left;" title="الإشعارات">
            <span id="navBellCountTop" class="bell-red-badge hidden">0</span>
            <i class="fas fa-bell"></i>
          </a>
          <div class="clear"></div>
        </div>

        <table class="f2-top-grid">
          <tr>
            <td class="f2-top-cell">
              <a href="index.html" class="f2-sq-btn ${homeAct}"><i class="fas fa-home"></i> الرئيسية</a>
            </td>
            <td class="f2-top-cell">
              <a href="online.html" class="f2-sq-btn ${isAct("online.html")}"><i class="fas fa-users"></i> المتواجدين</a>
            </td>
            <td class="f2-top-cell">
              <a href="pic.html" class="f2-sq-btn ${isAct("pic.html")}"><i class="fas fa-cloud-arrow-up"></i> الرفع</a>
            </td>
            <td class="f2-top-cell">
              <a href="chat.html" class="f2-sq-btn ${isAct("chat.html")}"><i class="fas fa-comments"></i> الدردشة</a>
            </td>
            <td class="f2-top-cell">
              <a href="javascript:void(0)" onclick="toggleNotifPanel()" class="f2-sq-btn" id="navBellBtn">
                <span id="navBellCount" class="bell-red-badge hidden">0</span>
                <i class="fas fa-bell"></i> الإشعارات
              </a>
            </td>
          </tr>
        </table>
      </div>

      <div id="liveSummaryBanner" class="live-alert-strip hidden" onclick="toggleNotifPanel()"></div>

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
  if (panel) panel.classList.toggle("hidden");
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
  ["navBellCount", "navBellCountTop"].forEach((id) => {
    const badge = document.getElementById(id);
    if (badge) {
      badge.innerText = total;
      if (total > 0) badge.classList.remove("hidden");
      else badge.classList.add("hidden");
    }
  });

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
    // فحص إذا كان العضو محظوراً من الإدارة (طرد فوري)
    if (!isSuperAdmin(user.uid)) {
      db.ref("banned/" + user.uid).on("value", (bSnap) => {
        if (bSnap.exists()) {
          alert("تم حظرك وطردك من موقع Four2 من قبل الإدارة!");
          db.ref("users/" + user.uid + "/lastSeen").set(0).finally(() => auth.signOut());
        }
      });
    } else {
      // تفعيل زر لوحة الإدارة للأدمن العام تلقائياً
      const admBtn = document.getElementById("drawerAdminLink");
      if (admBtn) admBtn.classList.remove("hidden");
      db.ref("users/" + user.uid + "/rank").set("المؤسس 👑").catch(() => {});
    }

    db.ref("users/" + user.uid + "/lastSeen").set(Date.now()).catch(() => {});
    db.ref("users/" + user.uid).on("value", (s) => {
      const d = s.val();
      if (!d) return;
      const dAv = document.getElementById("drawerUserAvatar");
      const dName = document.getElementById("drawerUserName");
      const dRank = document.getElementById("drawerUserRank");
      if (dAv && d.avatar) dAv.src = d.avatar;
      if (dName && d.name) dName.innerText = d.name;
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
