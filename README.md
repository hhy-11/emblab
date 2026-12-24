# EmbLab · 嵌入式学习实验室

一个全中文的嵌入式学习站点：从面包板、点灯开始，经 STM32、外设与通信协议，一路到嵌入式 Linux 与网卡开发。

## 在线访问

- 站点主页：<https://hhy-11.github.io/emblab/>
- 学习路线图（7 阶段 · 28 条出关项 · 可勾选进度）：<https://hhy-11.github.io/emblab/roadmap.html>
- 15 天 STM32 速通营：<https://hhy-11.github.io/emblab/tutorial.html>
- 硬件零基础 3 课：<https://hhy-11.github.io/emblab/hardware-start.html>

> 本仓库是站点的**源码**，使用 GitHub Pages 直接发布静态页面，没有后端、没有构建步骤。

## 页面一览

| 页面 | 内容 |
| --- | --- |
| `index.html` | 首页与学习入口 |
| `roadmap.html` | 7 阶段学习路线图：起点分流、出关清单、15 天教程与路线图的对应关系 |
| `tutorial.html` | 15 天 STM32 速通营（Day 0–14） |
| `hardware-start.html` | 零基础硬件 3 课：认识元件、点亮 LED、万用表 |
| `hardware.html` | 硬件速查：主控选型、最小系统、传感器、电源、PCB 与面包板布线 |
| `courses.html` / `videos.html` | 课程与视频精选（以中文资源为主） |
| `protocols.html` / `drivers.html` / `nic.html` / `nic-dev.html` | 通信协议、外设驱动、网卡与网卡开发 |
| `projects.html` / `tools.html` / `resources.html` | 项目清单、在线工具、开源资源与面试资料 |
| `linux.html` | 嵌入式 Linux 专题 |

## 目录结构

```
.
├── *.html            # 各页面（纯静态）
├── css/              # style.css / content.css / tutorial.css / roadmap.css
├── js/               # common.js（导航与页脚）、main.js、player.js、tools.js、tutorial-init.js
├── favicon.svg
├── script.js / styles.css   # 早期遗留文件，保留兼容
└── .trae-html-share-packages/  # 本地分享用 zip（不参与 Pages 发布）
```

## 本地预览

无需安装依赖，任意静态服务器即可，例如：

```bash
# 在仓库根目录执行
python -m http.server 8765
# 然后打开 http://127.0.0.1:8765/index.html
```

也可以直接用浏览器打开 `index.html`（部分交互与视频需要联网）。

## 中文优先约定

- 站内页面、导航、按钮全部为中文。
- 外部学习资源优先链接中文页面；无法避免的英文原站（如 GitHub 开源仓库）会在链接旁标注「英文站」，并在所在页面提供对应的中文学习入口。
- 学习路线图的延伸阅读只列中文页面。

## 更新与发布

修改源码后提交并推送到 `main` 分支，GitHub Pages 会自动重新构建，通常 1–2 分钟内生效：

```bash
git add -A
git commit -m "描述你的改动"
git push origin main
```

若修改了 `js/` 或 `css/`，请同步更新 HTML 中的 `?v=` 查询参数以刷新浏览器缓存。

## 反馈

发现链接失效、内容错误或有想补充的中文资源，欢迎在仓库提 Issue。
