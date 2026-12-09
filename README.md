# PERSONAL ARCHIVE — 王子扬个人作品集

档案阅览终端风格的个人主页:暖灰白底 · 墨色文字 · 杏金选中信号 · 流动记录带 · 抽卡式档案。

纯 HTML/CSS/JS,无需构建工具,部署在 GitHub Pages:
**https://g025g7002.github.io/portfolio/**

```
portfollo/
├── index.html      ← 主页:経歴 / 企画書 / 戦歴入口 / 連絡
├── games.html      ← ゲーム戦歴アーカイブ(40 作·筛选)
├── css/style.css   ← 配色、字体、动效(含 playlog 样式)
├── js/main.js      ← 接入动画、轮播头衔、阵列传播波等交互
├── js/playlog.js   ← games.html 筛选逻辑
├── assets/         ← 项目缩略图 + games/ 游戏封面
└── deploy.ps1      ← 一键提交并推送部署
```

## 日常更新

| 要改什么 | 在哪里 |
|---|---|
| 轮播头衔 | `js/main.js` 顶部 `ROLES` 数组 |
| 接入流程文本 | `js/main.js` 顶部 `BOOT_LINES` |
| 企画书卡片 | `index.html` 的 `#projects` 内复制 `<article class="proj-card">` 增删 |
| 战历条目 | `games.html` 按年份分组,复制 `<article class="pl-row">` 增删;`data-stat` 填 plat/clear/unclear/live,挚爱加 `fav` 类 + `data-fav="1"` 和 `<span class="pl-fav-mark">` |
| 游戏封面 | 放 `assets/games/`,Steam 封面图地址为 `https://cdn.cloudflare.steamstatic.com/steam/apps/{appid}/header.jpg` |
| 主色 | `css/style.css` 顶部 `--gold` / `--paper` / `--ink` |

## 部署

```
.\deploy.ps1        # 一键:add + commit + push
```

或手动 `git add -A; git commit -m "..."; git push`,GitHub Pages 约 1 分钟后更新。

游戏封面图来自各 Steam 商店页,权利归各发行商所有。
