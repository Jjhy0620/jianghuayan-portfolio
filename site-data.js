/* =========================================================
   个人网站内容配置（本地默认内容 / 云端不可用时的兜底）
   页面打开后会优先从云数据库 site_content 表读取最新内容，
   读取成功后自动覆盖这里的资料、联系方式与精选作品；
   这里的值保证首屏秒开，也保证离线或云端异常时页面照常显示。
   ========================================================= */
window.SITE_DATA = {
  profile: {
    name: "蒋华炎",
    account: "@蒋华炎",
    role: "学生",
    avatar: "assets/avatar.jpg",
    qq: "2658145186",
    intro:
      "我是一名普通的大学生，日子大多在教室、图书馆和宿舍之间来回。上课、赶作业、准备考试，偶尔也会发呆，想想以后想成为什么样的人。\n平时喜欢拍照、散步，也慢慢学着写点代码、记下生活里的小事。不急着给自己贴标签，只想把眼下的每一天过得踏实一点。",
    location: "",
    status: "在校学习中",
    skills: ["课堂学习", "摄影记录", "阅读"],
    tags: ["学生", "日常"]
  },

  contact: {
    email: "2658145186@qq.com",
    // 联系方式主链接（对应「我」页面里的蓝色「联系方式」）
    primaryLabel: "联系方式",
    items: [
      { label: "QQ", value: "2658145186", href: "", copy: true },
      { label: "电话", value: "18477390360", href: "tel:18477390360" },
      { label: "邮箱", value: "2658145186@qq.com", href: "mailto:2658145186@qq.com", copy: true }
    ]
  },

  // 首页精选作品：点击后跳转到作品页对应区块
  featured: [
    { title: "毕业设计 · 铜鼓工坊", sub: "完整毕设页 · 演示 07:29 · 含程序下载", poster: "assets/graduation-poster.jpg", anchor: "graduation", view: "grad", badge: "毕业设计" },
    { title: "像素冒险闯关", sub: "Scratch 3 · 演示视频 01:13", poster: "assets/scratch-poster.jpg", anchor: "scratch-project", badge: "Scratch 3" },
    { title: "茶叶工艺交互体验", sub: "Unity · 演示视频 02:09", poster: "assets/tea-poster.jpg", anchor: "tea-project", badge: "课程作品" },
    { title: "草地派对", sub: "Blender · 动画短片 00:22", poster: "assets/party-poster.jpg", anchor: "party-project", badge: "期末作业" }
  ]
};
