/* =========================================================
   交互逻辑：主题切换、内容渲染、联系方式复制、锚点跳转
   ========================================================= */
(function () {
  "use strict";

  document.body.setAttribute("data-theme", "home");

  var data = window.SITE_DATA || {};
  var profile = data.profile || {};
  var contact = data.contact || {};
  var featured = Array.isArray(data.featured) ? data.featured : [];
  var VIEWS = ["home", "works", "grad", "me"];

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var ICONS = {
    qq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5c-4 0-7 2.7-7 6.3 0 1.8.7 3.4 1.9 4.6-.3 1.3-1.1 2.3-2 2.9 1.5.2 2.9-.1 4-.8.9.3 2 .5 3.1.5 4 0 7-2.7 7-6.3s-3-7.2-7-7.2z"/><circle cx="9.6" cy="9.8" r=".8" fill="currentColor" stroke="none"/><circle cx="14.4" cy="9.8" r=".8" fill="currentColor" stroke="none"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.8h3l1.4 3.6-1.9 1.5a11 11 0 0 0 5 5l1.5-1.9 3.6 1.4v3c0 .9-.7 1.6-1.6 1.6A14.5 14.5 0 0 1 5 5.4c0-.9.7-1.6 1.6-1.6z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>'
  };

  function contactHref(item) {
    if (item.href) return item.href;
    if (String(item.value || "").indexOf("@") > -1 && String(item.value).indexOf(" ") === -1) {
      return "mailto:" + item.value;
    }
    return "";
  }

  function contactIcon(label) {
    var l = String(label || "").toLowerCase();
    if (l.indexOf("qq") > -1) return ICONS.qq;
    if (l.indexOf("电话") > -1 || l.indexOf("手机") > -1 || l.indexOf("phone") > -1) return ICONS.phone;
    return ICONS.mail;
  }

  function renderHome() {
    document.getElementById("home-avatar").innerHTML = profile.avatar
      ? '<img src="' + esc(profile.avatar) + '" alt="' + esc(profile.name) + '" />'
      : "";
    document.getElementById("home-name").textContent = profile.name || "姓名";
    document.getElementById("home-role").textContent = profile.role || "职业 / 身份";
    document.getElementById("home-intro").textContent = profile.intro || "";
    document.getElementById("home-skills").innerHTML = (profile.skills || [])
      .map(function (s) { return '<span class="skill-chip">' + esc(s) + "</span>"; })
      .join("");
    document.getElementById("home-tags").innerHTML = (profile.tags || [])
      .map(function (t) { return '<span class="pill">' + esc(t) + "</span>"; })
      .join("");
    document.getElementById("home-contacts").innerHTML = (contact.items || [])
      .map(function (item) {
        var href = contactHref(item);
        var inner = '<span class="chip-icon">' + contactIcon(item.label) + "</span><span>" + esc(item.label) + " · " + esc(item.value) + "</span>";
        if (item.copy) {
          return '<button class="contact-chip" type="button" data-copy-value="' + esc(item.value) + '">' + inner + "</button>";
        }
        var style = href.indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener"';
        return href
          ? '<a class="contact-chip" href="' + esc(href) + '"' + style + ">" + inner + "</a>"
          : '<span class="contact-chip">' + inner + "</span>";
      })
      .join("");

    document.getElementById("home-featured").innerHTML = featured.map(function (f) {
      var target = f.view || (f.anchor === "graduation" ? "grad" : "works");
      var anchorAttr = target === "works" ? ' data-anchor="' + esc(f.anchor || "") + '"' : "";
      return (
        '<button class="featured-item" type="button" data-go="' + target + '"' + anchorAttr + '>' +
        '<div class="cover"><img src="' + esc(f.poster) + '" alt="' + esc(f.title) + '" />' +
        (f.badge ? '<span class="featured-badge">' + esc(f.badge) + "</span>" : "") +
        '<span class="play-badge">▶ 查看作品</span></div>' +
        '<div class="featured-body">' +
        '<div class="featured-item-title">' + esc(f.title) + "</div>" +
        '<span class="featured-item-sub">' + esc(f.sub) + "</span>" +
        "</div></button>"
      );
    }).join("");
  }

  function renderMe() {
    var meAvatar = profile.avatar;
    document.getElementById("me-avatar").innerHTML = meAvatar
      ? '<img src="' + esc(meAvatar) + '" alt="' + esc(profile.name) + ' 的头像" />'
      : "";
    document.getElementById("me-name").textContent = profile.name || "姓名";
    document.getElementById("me-role").textContent = profile.role || "学生";
    document.getElementById("me-account").textContent = profile.account || "@账号名称";
    document.getElementById("me-status").textContent = profile.status || "在校学习中";
    document.getElementById("me-intro").textContent = profile.intro || "";
    document.getElementById("me-tags").innerHTML = (profile.tags || [])
      .map(function (t) { return '<span class="pill">' + esc(t) + "</span>"; })
      .join("");
    document.getElementById("me-skills").innerHTML = (profile.skills || [])
      .map(function (s) { return '<span class="skill-chip">' + esc(s) + "</span>"; })
      .join("");

    var link = document.getElementById("me-contact-link");
    link.textContent = "发邮件 →";
    link.setAttribute("href", contact.email ? "mailto:" + contact.email : "#");

    document.getElementById("me-contacts").innerHTML = (contact.items || [])
      .map(function (item) {
        var href = contactHref(item);
        var icon = '<span class="contact-ico">' + contactIcon(item.label) + "</span>";
        var info = '<span class="contact-info"><small>' + esc(item.label) + "</small><b>" + esc(item.value) + "</b></span>";
        var action = item.copy
          ? '<span class="contact-copy" data-copy-value="' + esc(item.value) + '" role="button" tabindex="0">复制</span>'
          : "";
        var cls = "contact-item" + (href ? " is-link" : "");
        return href
          ? '<a class="' + cls + '" href="' + esc(href) + '"' + (href.indexOf("mailto:") === 0 ? "" : ' target="_blank" rel="noopener"') + ">" + icon + info + "</a>"
          : '<div class="' + cls + '">' + icon + info + action + "</div>";
      })
      .join("");

    var meta = [
      { label: "职业 / 身份", value: profile.role },
      { label: "擅长领域", value: (profile.skills || []).join(" · ") },
      { label: "当前状态", value: profile.status },
      { label: "作品方向", value: "Unity · Blender · Scratch 3" }
    ];
    document.getElementById("me-meta").innerHTML = meta.filter(function (m) { return m.value; })
      .map(function (m) {
        return '<div class="meta-item"><dt>' + esc(m.label) + "</dt><dd>" + esc(m.value) + "</dd></div>";
      })
      .join("");
  }

  /* ---------- 云端内容同步（WorkBuddy 云服务 · 数据库） ---------- */
  var cloudStatusEl = document.getElementById("cloud-status");

  function setCloudStatus(state, text) {
    if (!cloudStatusEl) return;
    cloudStatusEl.hidden = false;
    cloudStatusEl.setAttribute("data-state", state);
    cloudStatusEl.textContent = text;
  }

  function mergeObject(local, remote) {
    var out = {};
    Object.keys(local || {}).forEach(function (k) { out[k] = local[k]; });
    Object.keys(remote || {}).forEach(function (k) {
      if (remote[k] !== null && remote[k] !== undefined) out[k] = remote[k];
    });
    return out;
  }

  function applyRemoteContent(remote) {
    if (!remote) return false;
    var applied = false;
    if (remote.profile && typeof remote.profile === "object") {
      profile = mergeObject(profile, remote.profile);
      applied = true;
    }
    if (remote.contact && typeof remote.contact === "object") {
      contact = mergeObject(contact, remote.contact);
      applied = true;
    }
    if (Array.isArray(remote.featured) && remote.featured.length) {
      featured = remote.featured;
      applied = true;
    }
    return applied;
  }

  function syncCloudContent() {
    if (!window.SITE_CLOUD) {
      setCloudStatus("local", "当前显示本地内容");
      return;
    }
    setCloudStatus("loading", "正在从云端同步内容…");

    var timeout = new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error("cloud_timeout")); }, 8000);
    });

    Promise.race([window.SITE_CLOUD.fetchSiteContent(), timeout])
      .then(function (remote) {
        if (!applyRemoteContent(remote)) {
          setCloudStatus("local", "云端暂无内容，当前显示本地内容");
          return;
        }
        renderHome();
        renderMe();
        var current = readHash();
        document.title =
          document.getElementById("view-" + current).getAttribute("data-title") +
          " · " + (profile.name || "个人主页");
        setCloudStatus("synced", "内容已从云端同步");
      })
      .catch(function (err) {
        setCloudStatus("local", "云端暂不可用，当前显示本地内容");
        if (err && err.code) {
          console.warn("[cloud] 读取云端内容失败：" + err.code);
        }
      });
  }

  /* ---------- 路由与标签切换 ---------- */
  var pendingAnchor = null;
  function setView(name, updateHash, anchorId) {
    if (VIEWS.indexOf(name) === -1) name = "home";
    VIEWS.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      var active = v === name;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });
    document.querySelectorAll(".tab").forEach(function (btn) {
      var active = btn.getAttribute("data-view") === name;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    var title = document.getElementById("view-" + name).getAttribute("data-title");
    document.body.setAttribute("data-theme", name);
    document.getElementById("page-title").textContent = title;
    document.title = title + " · " + (profile.name || "个人主页");
    if (updateHash && window.location.hash !== "#/" + name) {
      pendingAnchor = anchorId || null;
      window.location.hash = "#/" + name;
    }
    if (anchorId) {
      var target = document.getElementById(anchorId);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function readHash() {
    var m = /^#\/(home|works|grad|me)$/.exec(window.location.hash || "");
    return m ? m[1] : "home";
  }

  /* ---------- 提示与复制 ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 2400);
  }

  function copyText(text, label) {
    function done() { showToast((label || "内容") + "已复制：" + text); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { showToast("复制失败，请手动复制：" + text); }
      document.body.removeChild(ta);
    }
  }

  /* ---------- 事件绑定 ---------- */
  document.addEventListener("click", function (e) {
    var copyEl = e.target.closest("[data-copy-value]");
    if (copyEl) {
      e.preventDefault();
      e.stopPropagation();
      copyText(copyEl.getAttribute("data-copy-value"), copyEl.classList.contains("copy-btn") ? "提取码" : "QQ号");
      return;
    }

    var pending = e.target.closest("[data-pending-link]");
    if (pending) {
      e.preventDefault();
      showToast((pending.getAttribute("data-pending-link") || "链接") + "待补充，稍后更新");
      return;
    }

    var tab = e.target.closest(".tab");
    if (tab) { setView(tab.getAttribute("data-view"), true); return; }

    var go = e.target.closest("[data-go]");
    if (go) { setView(go.getAttribute("data-go"), true, go.getAttribute("data-anchor")); return; }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      var copyEl = e.target.closest(".contact-copy[data-copy-value]");
      if (copyEl) { e.preventDefault(); copyText(copyEl.getAttribute("data-copy-value"), "QQ号"); }
    }
  });
  window.addEventListener("hashchange", function () {
    setView(readHash(), false, pendingAnchor);
    pendingAnchor = null;
  });

  renderHome();
  renderMe();
  setView(readHash(), false);
  syncCloudContent();
})();
