# EmbLab · 嵌入式学习实验室

一个全中文的嵌入式学习站点：从面包板、点灯开始，经 STM32、外设与通信协议，一路到嵌入式 Linux 与网卡开发。

## 在线访问

- 站点主页：<https://hhy-11.github.io/emblab/>
- 方向路线图（4 条终点路线 · 学完能做什么）：<https://hhy-11.github.io/emblab/tracks.html>
- 学习路线图（7 阶段 · 28 条出关项 · 可勾选进度）：<https://hhy-11.github.io/emblab/roadmap.html>
- 华为认证刷题库（1414 道原题，先选后核对，含答案解析）：<https://hhy-11.github.io/emblab/quiz-bank.html>
- 15 天 STM32 跟练课：<https://hhy-11.github.io/emblab/tutorial.html>
- 嵌入式 C 语言专栏（内存布局 / 位运算 / 指针与函数表 / 链接脚本 · 6 练习 + 12 自测）：<https://hhy-11.github.io/emblab/c-language.html>
- 嵌入式工程化专栏（Git / Makefile 与 CMake / 单测 / CI / 静态分析 / 可复现发布 · 6 练习 + 12 自测）：<https://hhy-11.github.io/emblab/engineering.html>
- SPI 外设跟做实验专栏（环回自测 / W25Q64 / OLED / ADC / 看门狗 / 综合排查 · 6 练习 + 12 自测）：<https://hhy-11.github.io/emblab/spi-labs.html>
- RTOS 原理深入专栏（就绪表 / PendSV / 优先级反转 / 死锁 / 栈水位 / FromISR · 6 实验 + 12 自测）：<https://hhy-11.github.io/emblab/rtos.html>
- 硬件零基础 4 课（第 0–3 课）：<https://hhy-11.github.io/emblab/hardware-start.html>
- AI 智算网络进阶路线（网卡功能测试转型 · RDMA / RoCE / PFC/ECN + HCIP 与 NVIDIA 认证 · 12 条出关自测 + 面试 10 问）：<https://hhy-11.github.io/emblab/ai-nic-roadmap.html>

> 本仓库是站点的**源码**，使用 GitHub Pages 直接发布静态页面，没有后端、没有构建步骤。

## 页面一览

| 页面 | 内容 |
| --- | --- |
| `index.html` | 首页与学习入口 |
| `tracks.html` | 方向路线图：4 条终点路线（路线 A · 单片机 / 固件、路线 B · 嵌入式 Linux、路线 C · 物联网 / ESP32、路线 D · 硬件 / 板级）的岗位、技能、学习顺序、作品集，每条附**逐周学习计划**（周次 / 学什么 / 每周动手产出 / 中文教材清单）与 24–32 周节奏；页首 `#refs` 列出所参照的公认路线与中文资料依据（带「英文站」徽标），以及全站页面地图；逐周计划可勾选完成进度（`localStorage` 本地保存）；页尾 `#faq` 回答零基础、时间、英语、买板子、找工作等常见问题 |
| `roadmap.html` | 7 阶段学习路线图：起点分流、出关清单、15 天教程与路线图的对应关系、4 条终点方向入口 |
| `tutorial.html` | 15 天 STM32 跟练课（Day 0–14） |
| `hardware-start.html` | 零基础硬件 4 课：第 0 课认识面包板与回路，再点亮 LED、用万用表 |
| `hardware.html` | 硬件速查：主控选型、最小系统、传感器、电源、PCB 与面包板布线 |
| `courses.html` / `videos.html` | 课程与视频精选（以中文资源为主） |
| `c-language.html` | 嵌入式 C 语言专栏：变量在 Flash/SRAM 的布局、位运算与寄存器、指针与函数指针表、volatile/const/static/extern、编译链接与启动、未定义行为，配 6 道动手练习与 12 道自测题 |
| `engineering.html` | 嵌入式工程化专栏：Git 工作流、Makefile / CMake 交叉编译、主机侧单元测试、GitHub Actions CI、clang-format / cppcheck / clang-tidy、版本与可复现发布，配 6 道动手练习与 12 道自测题 |
| `spi-labs.html` | SPI 外设跟做实验：Mode 0 与软件片选、环回自测、W25Q64 Flash、SSD1306 OLED、MCP3008 ADC、独立看门狗与综合排查清单，配 6 道动手练习与 12 道自测题 |
| `rtos.html` | RTOS 原理深入（FreeRTOS + Cortex-M3）：就绪表与抢占、PendSV 上下文切换、优先级反转与继承、死锁、栈水位与 FromISR 中断通信，配 6 个实验与 12 道自测题 |
| `protocols.html` / `drivers.html` / `nic.html` / `nic-dev.html` | 通信协议、外设驱动、网卡与网卡开发 |
| `projects.html` / `tools.html` / `tool-guide.html` / `resources.html` | 项目清单、在线工具、33 张工具使用指南卡、开源资源与面试资料 |
| `linux.html` | 嵌入式 Linux 专题 |
| `ai-nic-roadmap.html` | 从网卡功能测试转向 AI 智算网络：两条 AI 路对比、起点差距、4 阶段 3–6 个月路线、软 RoCE / 真实网卡实验环境、8 个常见坑排错、HCIP-Datacom 与 NVIDIA 认证组合、12 条可勾选出关标准（本地进度与清空）、实测记录模板与面试 10 问 |

## 目录结构

```
.
├── *.html            # 各页面（纯静态）
├── css/              # style.css / content.css / tutorial.css / roadmap.css / tracks.css / polish.css（统一覆盖层）/ learn-path.css（路线直学面板与上下文条）/ theme.css（双主题切换按钮）/ lab.css（首页暖纸主题）/ night-home.css（首页夜间主题补丁）/ paper.css（非首页暖纸亮色覆盖）
├── js/               # common.js（导航、页脚与主题切换）、main.js、player.js、tools.js、tutorial-init.js、tracks.js（逐周进度）、learn-path.js（路线直学步骤、打卡进度同步与继续学习）
├── favicon.svg
├── 404.html / sitemap.xml / robots.txt   # 404 页、站点地图、爬虫规则
├── script.js / styles.css   # 早期遗留文件，保留兼容
└── .trae-html-share-packages/  # 本地分享用 zip（不参与 Pages 发布）
```

## 双主题（暖纸 / 夜间）

全站右上角有一个主题切换按钮：默认是暖纸亮色主题（纸底 #f5f2e9、深绿信号色 #1f6f43，终端与代码块保留深色作视觉锚点），点一下切到原夜间主题（深底 #0a0e17 + 青色强调），再点切回。选择保存在 `localStorage` 的 `emblab_theme`（`light` / `dark`），跨标签页同步；首次访问跟随默认暖纸主题。

实现：每个页面 `<head>` 里有一小段内联引导脚本，在样式加载前先给 `<html>` 设 `data-theme`，避免闪烁；`js/common.js` 的 `initThemeToggle()` 注入按钮并切换样式表（首页切 `lab.css` 的 `media`，其余页切 `paper.css` / `night-home.css`）。改 `theme.css` / `paper.css` / `night-home.css` / `lab.css` 时记得同步 bump 对应 HTML 里的 `?v=`。

## 本地预览

无需安装依赖，任意静态服务器即可，例如：

```bash
# 在仓库根目录执行
python -m http.server 8765
# 然后打开 http://127.0.0.1:8765/index.html
```

也可以直接用浏览器打开 `index.html`（部分交互与视频需要联网）。

## 网站怎么组织（先选方向，再按路线走）

- **选方向**：`tracks.html` 给出 4 条终点路线——路线 A · 单片机 / 固件、路线 B · 嵌入式 Linux、路线 C · 物联网 / ESP32、路线 D · 硬件 / 板级，每条写清岗位、真实工作内容、核心技能、站内学习顺序、3 个作品集项目与常见误区，并提供全站页面地图。
- **按公认路线落地到每周**：`tracks.html#refs` 列出参照的公认路线（Embedded Engineering Roadmap、24-Week Embedded Engineer Roadmap、韦东山 / 正点原子 / 野火 / FreeRTOS / RT-Thread / ESP-IDF / 立创 EDA 中文文档），每条路线末尾的「📅 逐周学习计划」把周次、学什么、每周动手产出和中文教材排成表格（A 24 周、B 32 周、C 24 周、D 28 周），可按自己的节奏加快或放慢。
- **按阶段学**：`roadmap.html` 的 7 个阶段、28 条可勾选出关标准；阶段 0–4 是公共主干，阶段 5 按方向分流。
- **补 C 语言短板**：`c-language.html` 对应路线图阶段 1，按「为什么不一样 → 内存布局 → 位运算 → 指针与函数表 → 限定符 → 编译链接与启动 → 未定义行为 → 4 周计划 → 12 道自测」组织，每节配可运行代码与练习。
- **补工程化短板**：`engineering.html` 对应路线图阶段 4，按「为什么需要 → Git → Makefile / CMake → 单元测试 → CI → 规范与静态分析 → 可复现发布 → 3 周计划 → 12 道自测」组织，每节配可照抄的配置与练习。
- **选完即学（56 步直学）**：`tracks.html` 每条路线新增「开学面板」（A 19 步 / B、C、D 分别为 12、12、13 步，共 56 步；A、D 路线第 1 步为学前第 0 课），第 1 步起逐步点亮，每步直达对应课文/章节；课程页顶部出现「路线上下文条」，点「标记本步已学完」或勾完本课打卡项会自动同步进度，与 `tutorial.html`、`hardware-start.html` 的打卡 localStorage 完全同源。首页路线区显示「继续学习」入口，自动记住所选路线与最后学习位置。
- **打卡进度**：`tracks.html` 每条路线的逐周计划可逐行勾选「已完成」，每条路线有进度条，顶部有四条路线总进度；进度存在浏览器 `localStorage`（键 `emblab_tracks_progress_v1`），不上传服务器，可随时「重置本路线进度」。
- **做作品**：`projects.html` 的 8 个实战项目 + 各路线作品集的验收标准。
- 首页按「三步走 → 4 条终点路线 → 学习主线 → 专题手册 → 实战与工具」分组，不再把 14 张卡片平铺在一起。
- 顶部导航按使用意图收拢为 3 组下拉：「学习路线」（路线选择 / 全程路线图 / 15 天教程 / 零基础入门）、「知识手册」（硬件 / 协议 / 驱动 / Linux / 课程等主题速查）、「实战与资源」（项目 / 视频 / 工具箱 / 工具指南 / 术语表 / 出关自测 / 器材清单 / 进阶路线 / 调试与面试手册），外加直达「首页」。当前页所属分组高亮（`aria-current` 标在具体链接上），桌面端支持悬停、点击、方向键与 Esc，移动端为手风琴菜单；下拉分组样式与全站间距规范集中在 `css/polish.css`。

## 常见问题

`tracks.html#faq` 汇总了入门最常见的 9 个问题：零基础从哪开始、学完要多久、能否保证就业、英语不好怎么办、要不要买开发板、先学 STM32 还是 Linux、每天学多久、能找什么工作、进度存在哪。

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

## 术语表与学习顺序
- 看不懂数据手册或教程里的缩写？用 [嵌入式术语表](https://hhy-11.github.io/emblab/glossary.html) 按 7 阶段查一句话解释，并直接跳到对应页面；支持中文 / 英文 / 缩写即时筛选。
- 主要内容页底部都有「上一页 / 下一步 / 相关阅读」导航条，按路线图阶段顺序把 27 个页面串起来。
- `glossary.html` | 嵌入式术语表：电路、单片机、C 语言、外设、协议、RTOS、工程化与 Linux 常用名词与缩写（175 条），配一句话解释与站内跳转。

## 电路补强与 Linux 实操链

- `analog-digital.html` | 模电数电最小够用：限流分压、RC、二极管与续流、MOS 开关、逻辑电平、万用表与示波器，配 6 道练习与 12 道自测：<https://hhy-11.github.io/emblab/analog-digital.html>
- `linux-labs.html` | Linux 实操链：Shell、交叉编译、启动链、设备树、字符设备驱动、strace/dmesg 排查，配 6 道练习与 12 道自测：<https://hhy-11.github.io/emblab/linux-labs.html>

## 出关自测与起点器材

- 每阶段出关自测（7 阶段 28 项可勾选标准 + 14 个现场演示 + 12 道自测，与路线图共用本机进度）：<https://hhy-11.github.io/emblab/stage-checks.html>
- 最小器材清单与选路小测验（8 题选路测验 + 仿真/入门/进阶三档 BOM + 避坑清单 + 12 道自测）：<https://hhy-11.github.io/emblab/starter-kit.html>
- `stage-checks.html` | 每阶段出关自测：与 7 阶段路线图同步的 28 项出关清单、每阶段 2 个现场演示与 12 道自测题
- `starter-kit.html` | 最小器材清单与选路小测验：8 题路线推荐、三档预算 BOM、6 个采购避坑与第一周实验安排
