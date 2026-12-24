/* =========================================================
   云服务接入（WorkBuddy Cloud Service）
   站点内容（个人资料 / 联系方式 / 精选作品）存于云数据库
   site_content 表（公开只读），页面打开后从云端读取并渲染；
   云端不可用时自动保留 site-data.js 的本地默认内容。
   ========================================================= */
(function () {
  "use strict";

  /* 由云服务 publicConfig 提供的公开配置（可随前端发布） */
  var PUBLIC_CONFIG = {
    endpoint: "https://jianghuayan-portfolio.app.workbuddy.host",
    oauthRelayBaseUrl: "https://www.workbuddy.cn/v2/as/genie-baas/oauth",
    publishableKey: "wbpk_Tho1O3EJtVLtfK6wguiTjV_tSAk38CxENxUCHc9tbftUHq4TkrsQEma"
  };

  var SDK_URL = "https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-cloud-sdk@dev/lib/index.global.js";
  var sdkPromise = null;
  var client = null;

  /* 按需加载 SDK（不阻塞首屏渲染） */
  function loadSdk() {
    if (window.WorkBuddyCloud) return Promise.resolve();
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = SDK_URL;
      script.async = true;
      script.onload = function () {
        if (window.WorkBuddyCloud) resolve();
        else reject(new Error("cloud_sdk_unavailable"));
      };
      script.onerror = function () { reject(new Error("cloud_sdk_load_failed")); };
      document.head.appendChild(script);
    });
    return sdkPromise;
  }

  /* 初始化一次，数据库模块复用同一个客户端 */
  function getClient() {
    if (client) return client;
    client = window.WorkBuddyCloud.createWorkBuddyCloud({
      endpoint: PUBLIC_CONFIG.endpoint,
      oauthRelayBaseUrl: PUBLIC_CONFIG.oauthRelayBaseUrl,
      publishableKey: PUBLIC_CONFIG.publishableKey
    });
    return client;
  }

  /* 读取站点内容：返回 { profile, contact, featured, updatedAt } */
  function fetchSiteContent() {
    return loadSdk().then(function () {
      return getClient()
        .database.from("site_content")
        .select("section, payload, updated_at");
    }).then(function (result) {
      if (result && result.error) {
        var err = new Error(result.error.message || "cloud_query_failed");
        err.code = result.error.code;
        throw err;
      }
      var rows = (result && result.data) || [];
      var out = { profile: null, contact: null, featured: null, updatedAt: null };
      rows.forEach(function (row) {
        if (row.section === "profile") out.profile = row.payload;
        else if (row.section === "contact") out.contact = row.payload;
        else if (row.section === "featured" && Array.isArray(row.payload)) out.featured = row.payload;
        if (row.updated_at && (!out.updatedAt || row.updated_at > out.updatedAt)) {
          out.updatedAt = row.updated_at;
        }
      });
      return out;
    });
  }

  window.SITE_CLOUD = {
    publicConfig: PUBLIC_CONFIG,
    fetchSiteContent: fetchSiteContent
  };
})();
