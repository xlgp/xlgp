# 心灵的孤僻 · xlgp

**把细碎的问题，做成趁手的工具。**

浏览器扩展 · 音视频工具 · 戏曲字幕工具链

[GitHub](https://github.com/xlgp) · [Gitee](https://gitee.com/xlgp) · [戏曲字幕服务中心](https://xiquzimu-doc.pages.dev/)

---

## 关于我

你好，我是**心灵的孤僻**，网上常用的 ID 是 **xlgp**。

我的作品大多围绕两条线展开：

- **浏览器里的日常体验**：更安静的新标签页、更顺手的视频控制、独立的多屏流媒体播放器。
- **戏曲的数字化表达**：让唱词可以被制作、被整理、被自动发送，让更多人在直播间和视频页里看懂一出戏。

这个仓库既是我 GitHub 的个人主页，也包含一份纯静态的个人作品集网页源码。

---

## 项目

| 项目 | 简介 | 入口 |
| --- | --- | --- |
| **戏曲字幕** | 面向戏曲直播的自动发送字幕软件。选择唱段后按时间自动发送唱词，适配抖音、抖音火山版、抖音极速版与微信视频号，支持 Android 与 HarmonyOS 3.0。 | [服务中心](https://xiquzimu-doc.pages.dev/) · [下载](https://xiquzimu-doc.pages.dev/download) |
| **闲窗 xtab** | 静心向的 Chrome 新标签页：秒级时钟、实时天气、当日诗词、农历干支、昼夜天空与轮换壁纸。纯前端、原生 JavaScript、零构建的 MV3 扩展。 | [在线浏览](https://xlgptab.pages.dev/) · [GitHub](https://github.com/xlgp/xtab) · [Gitee](https://gitee.com/xlgp/xtab) |
| **M3U8 抓取助手** | 自动捕获网页请求中的 M3U8 流地址，在内置 hls.js 与 DPlayer 的独立多屏播放器中直接播放，链接保存在本地，不经过第三方解析服务。 | [GitHub](https://github.com/xlgp/m3u8-extensions) · [Gitee](https://gitee.com/xlgp/m3u8-extensions) |
| **多屏视频播放器** | 可直接在浏览器打开的纯前端多屏流媒体播放器：输入 M3U8 地址同时播放多路流，支持拖拽缩放、横竖屏混排、方向自适应与视频模糊背景，内置 hls.js 与 DPlayer。 | [在线使用](https://xlgp-player.pages.dev/) · [GitHub](https://github.com/xlgp/m3u8-extensions) · [Gitee](https://gitee.com/xlgp/m3u8-extensions) |
| **戏曲字幕唱词制作** | 在浏览器里播放本地或网络音视频，跟着画面打时间点、录入唱词，生成带剧种、剧目、选段、版本、时差与关键词等元信息的 LRC，支持预览与一键复制。 | [在线使用](https://xlgp.github.io/opera-lyrics-builder/) · [GitHub](https://github.com/xlgp/opera-lyrics-builder) · [Gitee](https://gitee.com/xlgp/opera-lyrics-builder) |
| **戏曲字幕提取插件** | Chrome 插件：在网页视频上边看边打轴，一键记录当前播放时间并整理为可复制的 LRC，可填写唱段元信息，也能回到某一行的时间点试听。 | [下载插件](https://gitee.com/xlgp/XiquZimuExtensions/releases) · [源码](https://gitee.com/xlgp/XiquZimuExtensions) |
| **戏曲唱词库** | 以 LRC 格式整理保存的戏曲唱词库，覆盖 9 个分类、共 645 份唱词文件，统一记录剧种、剧目、版本、时差、关键词等元信息，多平台同步托管。 | [GitHub](https://github.com/xlgp/opera-lyrics) · [Gitee](https://gitee.com/xlgp/opera-lyrics) · [GitLab](https://gitlab.com/xlgp/opera-lyrics) |
| **视频事件处理器** | 为没有原生快进 / 快退功能的视频网站补上方向键控制，并把当前帧模糊后作为视频背景。步长 1–60 秒可调，设置通过 `chrome.storage.local` 实时同步。 | [Gitee](https://gitee.com/xlgp/webvideoextensions) |

---

## 戏曲字幕工具链

戏曲字幕不是单一软件，而是一套从唱词制作、内容沉淀到直播自动发送与网页呈现的完整工具链：

```text
制作                    沉淀                      发送                    呈现
唱词制作工具    →    戏曲唱词库（645 份 LRC）    →    戏曲字幕 App    →    网页打轴插件 / 服务中心
```

| 阶段 | 项目 | 作用 |
| --- | --- | --- |
| 制作 | [opera-lyrics-builder](https://xlgp.github.io/opera-lyrics-builder/) | 导入音视频，打时间轴，生成带元信息的 LRC 唱词 |
| 沉淀 | [opera-lyrics](https://github.com/xlgp/opera-lyrics) | 整理保存 645 份唱词，覆盖 9 个分类 |
| 发送 | [戏曲字幕](https://xiquzimu-doc.pages.dev/) | 直播间自动发送唱词，支持 Android / HarmonyOS 3.0 |
| 呈现 | [XiquZimuExtensions](https://gitee.com/xlgp/XiquZimuExtensions) · [服务中心](https://xiquzimu-doc.pages.dev/) | 在网页视频上提取时间点；提供下载、教程与制作入口 |

唱词库分类包括：黄梅戏、越剧、京剧、歌曲、黄梅歌、小曲、当涂民歌、花鼓戏、锡剧。其中黄梅戏 531 份、歌曲 73 份、黄梅歌 26 份，其余分类 14 份，另有 1 份 `all.lrc` 汇总文件。

---

## 个人作品集网页

本仓库的 `index.html` 是个人作品集单页，零外部依赖，可直接打开或部署。

### 页面内容

- **首屏**：个人介绍、闲窗新标签页实时时钟预览、悬浮项目卡片与数据概览
- **项目**：8 张项目卡片，支持按「全部 / 戏曲字幕 / 浏览器扩展 / 音视频」筛选
- **戏曲字幕生态**：四步工具链、唱词库构成柱状图与服务中心入口
- **关于**：常用工具、GitHub / Gitee / 戏曲字幕服务中心
- **其他**：深浅主题切换并记住选择、移动端菜单、实时时钟、滚动显现、回到顶部

### 目录结构

```text
.
├── index.html                  # 作品集主页
├── assets/
│   ├── base.css                # 变量、基础样式、导航、首屏、数据条
│   ├── projects.css            # 项目卡片与预览插画
│   ├── sections.css            # 戏曲字幕生态、关于、页脚
│   ├── main.js                 # 主题、筛选、时钟、菜单、回到顶部、滚动显现
│   └── xiquzimu-logo.png       # 戏曲字幕 Logo
├── README.md
└── .gitignore
```

### 本地预览

直接双击 `index.html` 即可打开，也可以启动任意静态文件服务器：

```bash
python -m http.server 8080
# 然后访问 http://localhost:8080
```

### 部署

页面为纯静态站点，无需构建步骤，可直接部署到 GitHub Pages、Gitee Pages 或 Cloudflare Pages，入口为 `index.html`，静态资源均使用 `assets/` 相对路径。

### 修改指引

- 新增或修改项目卡片：编辑 `index.html` 中的 `#projectGrid`，卡片通过 `data-categories` 控制筛选分类
- 调整主题、布局与动画：编辑 `assets/base.css`、`assets/projects.css`、`assets/sections.css`
- 调整交互行为：编辑 `assets/main.js`
- 替换戏曲字幕 Logo：替换 `assets/xiquzimu-logo.png`

---

## 常用工具

`Chrome Extension MV3` · `JavaScript` · `Vue 3` · `TypeScript` · `Vite` · `Element Plus` · `Vant` · `hls.js` · `DPlayer` · `Canvas` · `Android` · `LRC`

---

## 找到我

- **GitHub**：<https://github.com/xlgp>
- **Gitee**：<https://gitee.com/xlgp>
- **戏曲字幕服务中心**：<https://xiquzimu-doc.pages.dev/>
- **闲窗在线浏览**：<https://xlgptab.pages.dev/>
- **多屏视频播放器**：<https://xlgp-player.pages.dev/>

如果这些项目刚好解决了你的问题，欢迎点个 Star，或者把戏曲字幕推荐给身边唱戏、听戏的朋友。
