/* EmbLab · 路线「点开即学」运行时（learn-path.js v1.0）
 * - tracks 页：路线进度统计、继续按钮、勾选同步、#track-* 跳到直接开学面板
 * - 课程/手册页：带 ?track=&step= 时注入步骤上下文条，支持标记完成/下一课/hash 联动
 * - 首页：记住所选路线并显示「继续学习」入口
 */
(function () {
  'use strict';

  var LP_DATA = {"mcu":{"key":"mcu","letter":"A","name":"单片机 / 固件","color":"#00d4ff","sub":"主线直接用站内 15 天实操课 + 学前第 0 课 + 第 1–3 课（共 4 课），每一步点进去就是带接线图、代码和打卡清单的课程页。","steps":[{"title":"学前第 0 课 · 认识面包板、电路回路和基础名词","short":"学前准备：认识面包板、回路/GND/短路","time":"15 分钟","page":"hardware-start.html","anchor":"lesson0","hsDay":0,"count":4,"how":"不用买器材也能先看。读懂面包板是什么、电流怎么绕一圈让灯亮、什么是 GND 和短路、欧姆定律一句话，以及万用表「表笔」长什么样；弄懂后再往下接线。","goal":"不看笔记能说出面包板的作用、闭合回路是什么、为什么正负极不能直连（短路），并知道 GND 就是公共负极。","subs":[{"label":"器材采购关键词与预算","href":"hardware-start.html#kit"}]},{"title":"第 1 课 · 面包板：哪些孔在内部是连通的？","short":"面包板：哪些孔在内部是连通的？","time":"25 分钟","page":"hardware-start.html","anchor":"lesson1","hsDay":1,"count":3,"how":"打开课程后先看顶部的面包板仿真视频，弄懂中间凹槽两侧、两侧电源轨各自怎么连通，再按「5 分钟小实验」动手插一次跳线。","goal":"不看图能说清哪 5 个孔是一组，以及为什么插错一排灯就不亮。","subs":[{"label":"准备材料清单","href":"hardware-start.html#kit"}]},{"title":"第 2 课 · 接一个最小回路：先预测，再通电","short":"接一个最小回路：先预测，再通电","time":"30 分钟","page":"hardware-start.html","anchor":"lesson2","hsDay":2,"count":4,"how":"跟着「最小回路」接线图把电源、220Ω 电阻、LED 串起来（没实物就用文中推荐的在线仿真器）。通电前先回答页面提出的问题，再通电验证。","goal":"LED 正常点亮，并能说清电流路径和限流电阻为什么不能省。"},{"title":"第 3 课 · 换电阻、量电压：看见电流被限制","short":"换电阻、量电压：看见电流被限制","time":"30 分钟","page":"hardware-start.html","anchor":"lesson3","hsDay":3,"count":4,"how":"按步骤把 220Ω 换成 1kΩ 对比亮度，再用万用表分别测电阻和 LED 两端电压，记录读数。","goal":"测得的电压之和约等于电源电压，能用欧姆定律算出限流电阻阻值。","subs":[{"label":"LED 限流电阻计算器","href":"tools.html#t-led"}]},{"title":"Day 0 · 装好工具链：让电脑能“看见”芯片","short":"装好工具链：让电脑能“看见”芯片","time":"1.5~2 小时","page":"tutorial.html","anchor":"lesson-day0","tutDay":0,"count":5,"how":"照 Day 0 的分步图文安装 STM32CubeIDE 和 ST-Link 驱动，接好 4 根 SWD 线，点 Verify 烧录空工程。","goal":"控制台出现 “Found STM32F103C8”（或你的芯片型号），编译 0 报错。","subs":[{"label":"数据手册速读手册","href":"courses.html#datasheet"}]},{"title":"Day 1 · 点亮板载 LED —— 你的第一次烧录","short":"点亮板载 LED —— 你的第一次烧录","time":"40 分钟","page":"tutorial.html","anchor":"lesson-day1","tutDay":1,"count":5,"how":"按 Day 1 接线图接好 LED 和限流电阻，在 CubeMX 界面里把对应引脚设为 GPIO 输出，生成代码后在 USER CODE 区写翻转电平。","goal":"LED 按设定频率闪烁，知道代码为什么要写在 USER CODE 注释块里。"},{"title":"Day 2 · C 语言速通 —— 嵌入式只考这 6 样","short":"C 语言速通 —— 嵌入式只考这 6 样","time":"60~90 分钟","page":"tutorial.html","anchor":"lesson-day2","tutDay":2,"count":5,"how":"把页面里的指针、结构体、volatile 示例代码逐段敲进工程跑一遍，改一改参数观察现象，别只看不敲。","goal":"能解释 * 和 & 的区别，并说出寄存器变量为什么必须加 volatile。","subs":[{"label":"编程与架构手册","href":"courses.html#programming"}]},{"title":"Day 3 · 8 个 LED 跑马灯 + 一个按键换方向","short":"8 个 LED 跑马灯 + 一个按键换方向","time":"70 分钟","page":"tutorial.html","anchor":"lesson-day3","tutDay":3,"count":5,"how":"按接线图接好 8 个 LED（或电阻阵列），写出流水灯循环；再接入轻触按键实现按键切换灯序。","goal":"跑马灯按预期流动，按键切换可靠不抖动，不再靠堆 delay 硬等。"},{"title":"Day 4 · 定时器中断 + PWM 呼吸灯 + SG90 舵机","short":"定时器中断 + PWM 呼吸灯 + SG90 舵机","time":"90 分钟","page":"tutorial.html","anchor":"lesson-day4","tutDay":4,"count":5,"how":"用定时器中断替代 delay 做周期闪烁，再配置一路 PWM 输出驱动 LED 呼吸（有 SG90 舵机的可直接接舵机试角度）。","goal":"能用「预分频 + 自动重装载」公式算出定时周期，并解释占空比含义。","subs":[{"label":"定时器参数计算器","href":"tools.html#t-timer"}]},{"title":"Day 5 · UART 串口：让单片机第一次开口说话","short":"UART 串口：让单片机第一次开口说话","time":"90 分钟","page":"tutorial.html","anchor":"lesson-day5","tutDay":5,"count":5,"how":"用 USB 转 TTL 模块接好 PA9/PA10（TX 接 RX、共地），在电脑串口助手里收发字符，再用串口中断回调解析简单指令。","goal":"电脑发指令板子能回包并执行（如 LED ON/OFF），理解 8N1 帧格式。","subs":[{"label":"UART 协议图解","href":"protocols.html#uart"},{"label":"波特率误差计算","href":"tools.html#t-baud"}]},{"title":"Day 6 · I²C + OLED：给单片机装一块会说话的屏","short":"I²C + OLED：给单片机装一块会说话的屏","time":"120 分钟","page":"tutorial.html","anchor":"lesson-day6","tutDay":6,"count":5,"how":"按 Day 6 接好 0.96 寸 OLED（SCL/SDA），跑通初始化与显存刷新函数，在屏上显示文字和计数。","goal":"屏幕稳定显示不花屏，能画出 I²C 起始位、地址位和 ACK 的时序。","subs":[{"label":"I²C 协议图解","href":"protocols.html#i2c"},{"label":"上拉电阻计算","href":"tools.html#t-i2c"}]},{"title":"Day 7 · ADC 采样：把连续的世界切成 4096 份","short":"ADC 采样：把连续的世界切成 4096 份","time":"80 分钟","page":"tutorial.html","anchor":"lesson-day7","tutDay":7,"count":5,"how":"用电位器或分压电阻接 ADC 引脚，配置 ADC 采样并把原始值（0–4095）换算成实际电压显示出来。","goal":"旋钮转动时电压读数线性变化，能和万用表读数对上（误差 < 3%）。","subs":[{"label":"ADC 电压换算","href":"tools.html#t-adc"},{"label":"驱动手册 · ADC","href":"drivers.html#adc"}]},{"title":"Day 8 · 外部中断 + 按键防抖 + 状态机","short":"外部中断 + 按键防抖 + 状态机","time":"120 分钟","page":"tutorial.html","anchor":"lesson-day8","tutDay":8,"count":5,"how":"给按键配置外部中断（EXTI），先观察按键抖动造成的多次触发，再按 Day 8 的方法加消抖处理。","goal":"按一次按键只进一次有效逻辑，知道为什么中断函数里不能写长延时。","subs":[{"label":"驱动手册 · 中断/EXTI","href":"drivers.html#exti"}]},{"title":"Day 9 · DMA 连续采集：请一个不要工资的搬运工","short":"DMA 连续采集：请一个不要工资的搬运工","time":"150 分钟","page":"tutorial.html","anchor":"lesson-day9","tutDay":9,"count":5,"how":"用 DMA 把 ADC 连续采样自动搬进数组，CPU 主循环只管处理搬好的数据。","goal":"能解释 DMA 解决了什么问题，并让数组持续刷新不丢采样点。"},{"title":"Day 10 · FreeRTOS 入门：让一个芯片同时干三件事","short":"FreeRTOS 入门：让一个芯片同时干三件事","time":"2 小时","page":"tutorial.html","anchor":"lesson-day10","tutDay":10,"count":5,"how":"在 CubeMX 里开启 FreeRTOS，创建两个不同优先级的任务（一个闪灯、一个计数或串口打印），观察运行现象。","goal":"两个任务并发运行互不阻塞，能说出任务栈和优先级的基本规则。","subs":[{"label":"RTOS 专题手册","href":"courses.html#rtos"}]},{"title":"Day 11 · 队列、信号量、互斥锁：三个任务怎么说话","short":"队列、信号量、互斥锁：三个任务怎么说话","time":"2 小时","page":"tutorial.html","anchor":"lesson-day11","tutDay":11,"count":5,"how":"用消息队列在任务间传递采集到的数据，再用二值信号量让中断去唤醒处理任务。","goal":"数据传递不丢不错乱，能用自己的话说清队列和全局变量的区别。"},{"title":"Day 12 · Stop 模式 + RTC 定时唤醒：让电池撑一年","short":"Stop 模式 + RTC 定时唤醒：让电池撑一年","time":"1.5 小时","page":"tutorial.html","anchor":"lesson-day12","tutDay":12,"count":5,"how":"按教程配置低功耗休眠与唤醒源（按键或 RTC 唤醒），对比休眠前后的电流或功耗表现。","goal":"芯片能正常休眠并被设定的事件唤醒，理解唤醒后为什么要恢复时钟配置。"},{"title":"Day 13 · Bootloader + OTA：让设备自己升级固件","short":"Bootloader + OTA：让设备自己升级固件","time":"2.5 小时","page":"tutorial.html","anchor":"lesson-day13","tutDay":13,"count":5,"how":"看懂 Flash 分区图，按教程跑通串口接收固件数据并写入 Flash、跳转执行的最小流程。","goal":"能画出 Bootloader 和 App 的地址分布，说清楚 OTA 为什么要做校验。"},{"title":"Day 14 · 智能小夜灯：把 14 天学的东西焊成一个产品","short":"智能小夜灯：把 14 天学的东西焊成一个产品","time":"3 小时","page":"tutorial.html","anchor":"lesson-day14","tutDay":14,"count":5,"how":"把前面学的 ADC、PWM、按键、状态机整合成毕业小项目，按页面验收清单逐项自测。","goal":"独立完成完整小作品并能给别人讲清主程序流程；到这里 A 路线核心实操全部完成。","subs":[{"label":"继续挑战：项目库实战","href":"projects.html#projects"}]}]},"linux":{"key":"linux","letter":"B","name":"嵌入式 Linux","color":"#a78bfa","sub":"前 5 步先用站内 Linux 专题手册建立全局认知并跑通第一个驱动模块；没有开发板也能用电脑虚拟机/WSL 先把命令和交叉编译概念学明白。","steps":[{"title":"先搞懂：嵌入式 Linux 和单片机到底差在哪","short":"嵌入式 Linux 与单片机的区别","time":"20 分钟","page":"linux.html","anchor":"l1","how":"通读第 1 节，对照表格列出「裸机/RTOS」和「Linux」在启动方式、内存管理、驱动模型上的三点核心差异。","goal":"能一句话说清为什么 Linux 需要 MMU 和根文件系统，判断自己的目标岗位是否需要走 Linux 路线。"},{"title":"跑通 Ubuntu 环境 + 掌握 30 个高频终端命令","short":"Linux 命令与终端环境","time":"40 分钟","page":null,"ext":true,"url":"https://www.runoob.com/linux/linux-command-manual.html","hostNote":"菜鸟教程 Linux 命令手册（中文）","how":"电脑装好 WSL2 Ubuntu（或任意 Linux 虚拟机），打开左侧手册按「文件目录 / 权限 / 查找 / 压缩 / 进程」分类，每类亲手敲 3 个命令。","goal":"不看笔记完成：新建目录、改权限 chmod 755、用 grep 在文件里找关键词、用 ps 查进程。"},{"title":"看懂启动全流程：Bootloader → 内核 → 根文件系统","short":"从通电到 Shell 的启动流程","time":"25 分钟","page":"linux.html","anchor":"l2","how":"对照第 2 节流程图，用自己的话把「上电后谁先跑、谁把内核搬进内存、根文件系统挂载失败会怎样」讲一遍。","goal":"能默画出 U-Boot → Kernel → rootfs → init/shell 四步链条，知道 U-Boot 的 bootargs 是干嘛的。"},{"title":"选定一块板子并配好串口终端连接","short":"开发板选型与串口登录","time":"30 分钟","page":"linux.html","anchor":"l3","how":"读第 3 节选型建议，确定手头或准备买的板子（如 STM32MP1 / 全志 / 瑞芯微 RK3568 等）；拿到板子后用 USB 转 TTL 接调试串口（注意电压电平 3.3V），用 MobaXterm 或 PuTTY 打开串口看到登录提示。","goal":"串口终端能进入 Linux shell 并执行 ls / uname -a 看到内核版本。"},{"title":"彻底搞懂交叉编译：写第一个 ARM 可执行程序","short":"交叉编译是怎么回事","time":"40 分钟","page":"linux.html","anchor":"l4","how":"读第 4 节理解「为什么在 x86 电脑编译、拿到 ARM 板子上跑」，安装对应架构的交叉工具链，写一个 hello.c 交叉编译后用 scp/U 盘拷到板子运行。","goal":"用 file a.out 能看到 ELF 32-bit/64-bit ARM 字样（而不是 x86-64），并在板子上成功打印。"},{"title":"写出人生第一个内核模块（字符设备驱动）","short":"第一个字符设备驱动","time":"60 分钟","page":"linux.html","anchor":"l5","how":"照第 5 节代码写 module_init/module_exit 和 file_operations，写好 Makefile 交叉编译出 .ko，用 insmod 加载、dmesg 看打印。","goal":"insmod 后 dmesg 出现你的初始化日志，lsmod 能看到模块名，rmmod 能干净卸载。","subs":[{"label":"驱动开发站内专题","href":"drivers.html"}]},{"title":"看懂设备树（Device Tree）：节点、属性与匹配","short":"设备树入门","time":"35 分钟","page":"linux.html","anchor":"l6","how":"读第 6 节搞清 compatible 怎么把设备树节点和驱动里的 of_match_table 对上；在板子的 /proc/device-tree 目录里用 ls/cat 找到真实节点。","goal":"能在 .dts 文件里指出一个 GPIO 或串口节点的 status、reg、compatible 分别是什么意思。"},{"title":"点亮一颗 GPIO LED：从查原理图到驱动控制","short":"GPIO 控制与原理图对照","time":"45 分钟","page":"hardware.html","anchor":"p6","how":"先在板子原理图里找到 LED 接的是哪个引脚/哪路 GPIO（看不懂封装先看硬件篇），再用 sysfs/libgpiod（gpioset/gpioget）在命令行点亮熄灭，理解前面字符驱动如何落到引脚。","goal":"能在终端用命令控制板载 LED 亮灭，不再把驱动寄存器地址和原理图网络标号混为一谈。","subs":[{"label":"最小系统与原理图符号","href":"hardware.html#p2"}]},{"title":"理解根文件系统：BusyBox 与最小系统目录","short":"构建根文件系统","time":"40 分钟","page":"linux.html","anchor":"l7","how":"按第 7 节读 BusyBox 的作用，搞清 /bin /sbin /etc /dev /proc 各自放什么，以及为什么嵌入式根文件系统能做得很小。","goal":"能说出 /dev 下的设备节点文件是怎么来的，知道烧录镜像里哪一部分是 rootfs。"},{"title":"学会驱动与系统调试：dmesg、printk 级别与定位思路","short":"调试与故障排查方法","time":"30 分钟","page":"linux.html","anchor":"l8","how":"通读第 8 节 troubleshooting 清单，把你前面实验遇到过的报错（insmod 失败、设备树没生效等）对照排查流程走一遍。","goal":"遇到驱动加载失败时知道先看 dmesg 尾部日志、再查内核版本匹配和设备树 status。"},{"title":"打通第一门通信协议：UART / I²C 在 Linux 下怎么用","short":"Linux 下的 UART 与协议基础","time":"45 分钟","page":"protocols.html","anchor":"uart","how":"先用站内协议图解把 UART 帧结构看懂（每根线干嘛、波特率是什么），再到 Linux 下用 stty 配置串口参数、用 cat/echo 或小程序收发数据。","goal":"能解释波特率不一致为什么会出现乱码，并在 shell 里通过串口设备文件收发字符串。","subs":[{"label":"协议总手册","href":"protocols.html#protocols"}]},{"title":"实战整合：网络配置 + 跑通一个完整小项目","short":"网络配置与 Linux 项目实战","time":"60 分钟","page":"linux.html","anchor":"l8","how":"给板子配好 IP（ifconfig / ip addr）ping 通电脑，然后挑一个项目库里的 Linux 项目按需求拆解并动手复现。","goal":"板子和电脑能互相 ping 通并完成一个可演示的联网/控制小功能。","subs":[{"label":"嵌入式 Linux 项目库","href":"projects.html#projects"},{"label":"网络协议专题","href":"protocols.html#mqtt"}]}]},"iot":{"key":"iot","letter":"C","name":"物联网 / ESP32","color":"#22c55e","sub":"全部优先链接乐鑫官方中文文档（已实测国内秒开）与站内课程；代码示例在装好 ESP-IDF 后本机 examples 目录里直接就有，不用去 GitHub 硬拉。","steps":[{"title":"跑通第一个物联网视频课：认识 ESP32 与开发环境","short":"ESP32 入门视频课跟学","time":"40 分钟","url":"https://www.bilibili.com/video/BV1w4411B7a4","hostNote":"B站 ESP32/嵌入式视频合集（精选中文课）","ext":true,"how":"点开 B 站视频合集，找到 ESP32 / 物联网单片机相关分 P（如「ESP32 入门」选集）看前两集，先把「乐鑫芯片 + ESP-IDF 或 Arduino」两条开发路线分清楚。","goal":"能说出 ESP32 相比普通 STM32 多了什么（Wi-Fi/蓝牙集成），选定自己用 ESP-IDF 官方框架作为主路线。","subs":[{"label":"站内 ESP32 与协议速览","href":"protocols.html#mqtt"}]},{"title":"30 分钟看懂物联网全貌：传感器 → MCU → 云端","short":"物联网三层架构与 MQTT 概念","time":"20 分钟","page":"protocols.html","anchor":"mqtt","how":"先看站内 MQTT 协议图解，搞懂「发布/订阅、Broker、Topic、QoS」四个词；再画一张你家智能开关的数据流向图。","goal":"能画出「设备端 Pub → Broker → 手机/服务器 Sub」的链路，并说出 QoS 0 和 1 的区别。"},{"title":"安装 ESP-IDF 并编译烧录官方 Hello World","short":"ESP-IDF 环境搭建与 Hello World","time":"60 分钟","url":"https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/get-started/index.html","hostNote":"乐鑫官方中文指南 · 快速入门","ext":true,"how":"严格按乐鑫官方中文「快速入门」页安装 ESP-IDF（Windows 用官方离线安装器最省事），然后跟着「Hello World」章节编译、烧录、打开串口监视器。","goal":"串口监视器里看到 “Hello world!” 打印和芯片重启日志（Ctrl+] 能退出监视）。"},{"title":"GPIO 点灯与按键：用官方 API 控制外设","short":"ESP32 GPIO 驱动与 Blink 示例","time":"45 分钟","url":"https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/api-reference/peripherals/gpio.html","hostNote":"乐鑫官方中文文档 · GPIO API","ext":true,"how":"读官方 GPIO 文档里的「功能概述」和「GPIO 配置」两节；然后在你电脑安装目录下的 esp-idf/examples/get-started/blink 文件夹里，按示例 README 修改为你开发板的 LED 引脚号并烧录。","goal":"板载或外接 LED 闪烁；能说出 gpio_reset_pin、gpio_set_direction、gpio_set_level 各自的作用。","subs":[{"label":"UART 与串口打印对照","href":"protocols.html#uart"}]},{"title":"连上 Wi-Fi 路由器：Station 模式获取 IP","short":"Wi-Fi Station 联网与事件循环","time":"50 分钟","url":"https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/api-guides/wifi.html","hostNote":"乐鑫官方中文文档 · Wi-Fi 指南","ext":true,"how":"读官方 Wi-Fi 指南中「Wi-Fi 基本场景 / Station 场景」部分，重点理解事件组（Event Group）和 IP 事件；打开本地 esp-idf/examples/wifi/getting_started/station，在 menuconfig 或代码里填入你家 Wi-Fi 名和密码烧录。","goal":"串口日志打印出 got ip 事件和分配到的局域网 IP，并能 ping 通这个 IP。"},{"title":"定时器与 PWM：做一个呼吸灯或舵机控制","short":"ESP32 定时与 PWM（LEDC）","time":"40 分钟","page":"tutorial.html","anchor":"lesson-day4","how":"先学站内 Day 4 把定时器中断、PWM 频率与占空比概念吃透；再回到 ESP-IDF 文档查 LEDC（LED 控制器）章节，用 ledc_set_duty 实现 LED 呼吸渐变。","goal":"能用通用定时/软件定时器周期任务让 LED 平滑呼吸，不被 delay 卡住其他逻辑。","subs":[{"label":"定时器参数计算器","href":"tools.html#t-timer"}]},{"title":"驱动传感器：I²C 读取温湿度并打印","short":"I²C 传感器驱动实战","time":"50 分钟","page":"protocols.html","anchor":"i2c","how":"先用站内 I²C 图解搞懂设备地址、寄存器地址、写后读（Repeated Start）；再拿一个 I²C 传感器（如 SHT30/AHT20/BMP280）查它的中文数据手册寄存器表，用 ESP-IDF i2c_master 读写寄存器。","goal":"串口每隔 1 秒稳定打印一次合理的温湿度数值（如 25.3℃ / 48%RH），不返回超时错误。","subs":[{"label":"数据手册怎么查","href":"courses.html#datasheet"}]},{"title":"MQTT 上云：把传感器数据发到公共 Broker 并用手机查看","short":"ESP-MQTT 客户端上云","time":"60 分钟","url":"https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/api-reference/protocols/mqtt.html","hostNote":"乐鑫官方中文文档 · ESP-MQTT","ext":true,"how":"读官方 ESP-MQTT 文档的配置项（broker.address、client_id、用户名密码）和事件说明；本地打开 esp-idf/examples/protocols/mqtt，填入公共测试 Broker（如 broker.emqx.io，仅限测试勿传隐私）和你的 Topic 烧录，用电脑或手机 MQTT 客户端订阅同一 Topic。","goal":"设备每隔几秒 publish 一条 JSON 数据（如温度），手机/电脑客户端实时收到。"},{"title":"蓝牙 BLE：用手机给 ESP32 发一条控制指令","short":"低功耗蓝牙 BLE 入门与广播","time":"50 分钟","url":"https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/api-guides/ble/overview.html","hostNote":"乐鑫官方中文文档 · 低功耗蓝牙概览","ext":true,"how":"读官方 BLE 概览搞懂 GAP（广播/连接）和 GATT（服务/特征值）分层；打开本地 esp-idf/examples/bluetooth/nimble 下的示例（如 bleprph），烧录后用手机 nRF Connect（或「蓝牙调试助手」App）搜索连接并读写特征值。","goal":"手机 App 能搜到你的 ESP32 广播名，连接后能读到一个特征值或写入数据触发串口打印。"},{"title":"FreeRTOS 任务调度：Wi-Fi、采集、显示三条线同时跑","short":"ESP32 上的 FreeRTOS 多任务","time":"45 分钟","page":"tutorial.html","anchor":"lesson-day10","how":"先用站内 Day 10 把任务创建、优先级、栈深度和队列原理学扎实（ESP-IDF 底层原生就是 FreeRTOS）；然后在 ESP32 工程里用 xTaskCreatePinnedToCore / xTaskCreate 拆出「传感器采集」和「MQTT 上报」两个任务，用队列传数据。","goal":"采集周期不受网络发送耗时影响，两个任务通过队列通信无内存溢出重启。","subs":[{"label":"队列与任务同步","href":"tutorial.html#lesson-day11"}]},{"title":"OTA 远程升级：给设备无线下发新固件","short":"OTA 升级原理与乐鑫实现","time":"50 分钟","url":"https://docs.espressif.com/projects/esp-idf/zh_CN/latest/esp32s3/api-reference/system/ota.html","hostNote":"乐鑫官方中文文档 · OTA API","ext":true,"how":"先读乐鑫官方 OTA API 文档理解「双 App 分区（ota_0 / ota_1）+ otadata 切换启动标志」机制；本地打开 esp-idf/examples/system/ota/native_ota_example（或 advanced_https_ota），搭一个本地 HTTP 服务放新 .bin 测试升级流程。","goal":"设备联网下载新固件后自动重启进入新版本，并能说清升级失败为什么不会变砖（回滚机制）。"},{"title":"毕业实战：从需求到打样，独立完成一个物联网产品原型","short":"物联网完整项目实战","time":"2~4 周","page":"projects.html","anchor":"projects","how":"在站内项目库里挑一个物联网方向项目（如智能环境监测/远程控制开关），按页面给出的「需求 → 硬件选型 → 固件 → 联调」步骤独立完成，记录问题清单。","goal":"做出一个能连续稳定运行 1 小时以上、可现场演示的作品，并整理成自己的简历项目描述。","subs":[{"label":"硬件打样：立创EDA 官方教程","url":"https://prodocs.lceda.cn/cn/","ext":true}]}]},"hw":{"key":"hw","letter":"D","name":"硬件电路 / PCB","color":"#f59e0b","sub":"前半程用站内 学前第 0 课 + 第 1–3 课（共 4 课）和硬件/模电手册打底，后半程用立创EDA 官方中文图文教程一步步画原理图、画 PCB、下单打样。","steps":[{"title":"学前第 0 课 · 认识面包板、电路回路和基础名词","short":"学前准备：认识面包板、回路/GND/短路","time":"15 分钟","page":"hardware-start.html","anchor":"lesson0","hsDay":0,"count":4,"how":"不用买器材也能先看。读懂面包板是什么、电流怎么绕一圈让灯亮、什么是 GND 和短路、欧姆定律一句话，以及万用表「表笔」长什么样；弄懂后再往下接线。","goal":"不看笔记能说出面包板的作用、闭合回路是什么、为什么正负极不能直连（短路），并知道 GND 就是公共负极。","subs":[{"label":"器材采购关键词与预算","href":"hardware-start.html#kit"}]},{"title":"第 1 课 · 面包板：哪些孔在内部是连通的？","short":"面包板：哪些孔在内部是连通的？","time":"30 分钟","page":"hardware-start.html","anchor":"lesson1","hsDay":1,"count":3,"how":"先看面包板仿真视频理解内部连通关系，再按小实验在面包板上插拔跳线；没有面包板就用仿真器拖器件。","goal":"能独立在面包板上搭出不被短路的供电轨，并检查出别人电路里「跨错凹槽」的毛病。","subs":[{"label":"工具与器件采购清单","href":"hardware.html#p7"}]},{"title":"第 2 课 · 接一个最小回路：先预测，再通电","short":"接一个最小回路：先预测，再通电","time":"30 分钟","page":"hardware-start.html","anchor":"lesson2","hsDay":2,"count":4,"how":"按最小回路实验连接电源、开关/电阻和 LED，先画出电路原理图符号再对应实物插线。","goal":"能把实物连线一一对应到原理图符号（电池、电阻、二极管、接地符号）。"},{"title":"第 3 课 · 换电阻、量电压：看见电流被限制","short":"换电阻、量电压：看见电流被限制","time":"30 分钟","page":"hardware-start.html","anchor":"lesson3","hsDay":3,"count":4,"how":"换不同阻值电阻并用万用表实测电压，理解分压与限流。","goal":"给定 5V 电源和 LED 压降，能独立算出限流电阻并选出最接近的标准阻值。","subs":[{"label":"电阻色环/分压计算工具","href":"tools.html#t-div"}]},{"title":"电源设计必读：LDO 与 DC-DC 怎么选、去耦电容放哪","short":"电源方案与去耦设计","time":"35 分钟","page":"hardware.html","anchor":"p5","how":"通读第 5 节「电源设计必读」，对比 LDO（线性稳压）和 DC-DC（开关电源）的效率、发热和纹波适用场景；找出常见开发板上 AMS1117 周围为什么各放一个 10uF 和 0.1uF 电容。","goal":"给定 12V 转 5V/2A 和 5V 转 3.3V/100mA 两个场景，能正确选出 DC-DC 还是 LDO，并说明去耦电容为什么必须靠近芯片引脚。"},{"title":"看懂最小系统：电源、复位、晶振、下载口缺一不可","short":"单片机最小系统四要素","time":"35 分钟","page":"hardware.html","anchor":"p2","how":"对照第 2 节最小系统框图和 STM32 典型最小系统原理图，逐个模块找到对应器件：退耦电容、复位 RC 电路、8MHz 晶振与负载电容、BOOT 启动配置电阻、SWD 4 线接口。","goal":"给你一张最小系统原理图，能指出哪部分负责供电滤波、哪部分决定上电启动模式、SWD 烧录口是哪几根线。"},{"title":"模电核心补课：三极管/MOSFET 开关、运放与分压采样","short":"模电基础与常用电路","time":"45 分钟","page":"courses.html","anchor":"electronics","how":"进站内电子电路基础手册，重点看二极管单向导电、三极管/MOS 管做电子开关（驱动继电器/电机）、上拉下拉电阻三节；结合第 6 步的 ADC 分压理解输入阻抗。","goal":"能画出用单片机 GPIO 通过三极管或 MOS 管驱动 12V 小风扇的电路，并说出续流二极管的作用。","subs":[{"label":"常见传感器接口原理","href":"hardware.html#p3"}]},{"title":"看懂通信接口硬件：UART / I²C / SPI 电平与接线规范","short":"通信接口电气特性与接线","time":"40 分钟","page":"protocols.html","anchor":"spi","how":"看 SPI 协议图解并横向对比 UART、I²C 页签，重点关注硬件层：需要几根线、全双工还是半双工、能不能多挂载、电平标准（3.3V/5V 要不要电平转换）、上拉电阻加在哪。","goal":"画得出 SPI 一主两从（两根 CS 片选线）和 I²C 一主两从的接线对比图，知道 I²C 为什么必须上拉而 SPI 不用。","subs":[{"label":"UART 电气规范对照","href":"protocols.html#uart"}]},{"title":"立创EDA 专业版入门：安装/网页打开与界面基本操作","short":"立创EDA 专业版入门教程","time":"30 分钟","url":"https://prodocs.lceda.cn/cn/quick-start/","hostNote":"立创EDA 官方专业版教程（若子页调整可从首页进）","ext":true,"how":"打开立创EDA 官方教程首页，在左侧目录找「快速入门 / 新手入门」章节，从创建工程、放置元器件、连线、网络标签、电气规则检查（ERC）一路跟做画出一个 LED 点灯小原理图。","goal":"在立创EDA 里独立新建一个工程并画出「电源→开关→电阻→LED→地」原理图，ERC 检查 0 错误。"},{"title":"封装与 PCB 布局：原理图转 PCB、元件摆放原则","short":"封装匹配与 PCB 布局规范","time":"50 分钟","url":"https://prodocs.lceda.cn/cn/","hostNote":"立创EDA 官方教程 · PCB 设计章节","ext":true,"how":"在立创EDA 官方教程左侧目录进入「PCB 设计 / 布局布线」部分，学习给原理图器件绑定正确封装（0603/0805/SOP-8 别选错间距）、把元件更新到 PCB、按「信号流向 + 电源先过」原则摆位。","goal":"能把第 8 步的原理图转成 PCB 视图，元件不重叠、丝印不压焊盘，电源和去耦电容紧挨芯片。","subs":[{"label":"站内 PCB 布线规则","href":"hardware.html#p6"}]},{"title":"PCB 走线、铺铜与 DRC 检查：完成第一块双层板","short":"布线、铺铜与 DRC 规则检查","time":"60 分钟","url":"https://prodocs.lceda.cn/cn/","hostNote":"立创EDA 官方教程 · 布线与铺铜","ext":true,"how":"继续跟官方教程学习线宽设置（电源线加粗到 20~30mil 以上，信号线默认 10mil）、过孔放置、底层/顶层铺铜（GND）、丝印调整，最后点「设计规则检查 DRC」把所有报错清零。","goal":"双层板顶层+底层走线无交叉未连、无飞线残留，DRC 检查 0 错误，能预览 3D 模型。"},{"title":"下单打样与焊接：Gerber 导出、工艺参数怎么填","short":"Gerber 导出、打样参数与焊接","time":"40 分钟","page":"hardware.html","anchor":"p7","how":"先看站内采购清单了解常用工具（电烙铁、焊锡丝、助焊剂、镊子、万用表），再在立创EDA 里点「一键下单 / 导出 Gerber」，了解板厚 1.6mm、绿油白字、有铅/无铅喷锡、拼板选项，以及贴片（SMT）和只打裸板的区别。","goal":"能独立导出 Gerber 压缩包并看懂下单页面各项工艺参数含义（新手第一次打样选默认免费参数即可），说出焊接直插和贴片的基本顺序。"},{"title":"硬件调试方法论：上电前先测短路，分段上电排查","short":"上电前检查与故障定位流程","time":"40 分钟","page":"hardware.html","anchor":"p6","how":"复习站内布线规范与硬件篇排障要点，结合万用表蜂鸣档检查 5V 对 GND、3.3V 对 GND 是否短路；制定「先空板目检 → 测阻抗 → 限流上电 → 测电源轨电压 → 测晶振/复位 → 下载程序」的检查表。","goal":"能独立说出新焊好的板子为什么不能直接插 USB 强上电，并按检查表把一块板子点亮运行起来。"}]}};
  var ORDER = ['mcu', 'linux', 'iot', 'hw'];
  var LS_MANUAL = 'emblab_path_manual_v1';
  var LS_CHOSEN = 'emblab_chosen_track';
  var LS_LAST = 'emblab_last_step_v1';

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 隐私模式忽略 */ }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) { /* 忽略 */ }
  }
  function lsGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function isAutoStep(st) {
    return st.tutDay !== null && st.tutDay !== undefined || st.hsDay !== null && st.hsDay !== undefined;
  }

  // 自动课：直接读课程页打卡存储（与课程顶部总进度完全同源）
  function lessonStorageKey(st) {
    return st.tutDay !== null && st.tutDay !== undefined
      ? 'emblab_tutorial_checks_v5'
      : 'emblab_hardware_start_checks_v2';
  }
  function lessonDayNum(st) {
    return st.tutDay !== null && st.tutDay !== undefined ? st.tutDay : st.hsDay;
  }

  function isDone(trackKey, i) {
    var st = LP_DATA[trackKey].steps[i];
    if (isAutoStep(st)) {
      var arr = readJSON(lessonStorageKey(st), []);
      if (!Array.isArray(arr) || !st.count) return false;
      var set = new Set(arr.map(String));
      var day = lessonDayNum(st);
      for (var k = 0; k < st.count; k++) {
        if (!set.has(day + ':' + k)) return false;
      }
      return true;
    }
    var m = readJSON(LS_MANUAL, {});
    return !!(m[trackKey] && Object.prototype.hasOwnProperty.call(m[trackKey], i) && m[trackKey][i]);
  }

  function syncDomChecks(st, val) {
    if (!st || !st.anchor) return;
    var box = document.getElementById(st.anchor);
    if (!box) return;
    var inputs = box.querySelectorAll('.tc-check');
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].checked !== val) {
        inputs[i].checked = val;
        try { inputs[i].dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { /* 忽略 */ }
      }
    }
  }

  function setDone(trackKey, i, val) {
    var st = LP_DATA[trackKey].steps[i];
    if (isAutoStep(st)) {
      var skey = lessonStorageKey(st);
      var arr = readJSON(skey, []);
      if (!Array.isArray(arr)) arr = [];
      var set = new Set(arr.map(String));
      var day = lessonDayNum(st);
      for (var k = 0; k < st.count; k++) {
        var id = day + ':' + k;
        if (val) set.add(id); else set.delete(id);
      }
      writeJSON(skey, Array.from(set));
      syncDomChecks(st, !!val);
      return;
    }
    var m = readJSON(LS_MANUAL, {});
    m[trackKey] = m[trackKey] || {};
    m[trackKey][i] = !!val;
    writeJSON(LS_MANUAL, m);
  }

  function stepHref(key, i) {
    var st = LP_DATA[key].steps[i];
    if (st.url) return st.url;
    return st.page + '?track=' + key + '&step=' + (i + 1) + '#' + st.anchor;
  }
  function isExtHref(st) {
    return !!st.ext || /^https?:\/\//i.test(st.url || '');
  }
  function applyExtAttrs(a, st) {
    if (!a || !st) return false;
    var ext = isExtHref(st);
    if (ext) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer'); }
    else { a.removeAttribute('target'); a.removeAttribute('rel'); }
    return ext;
  }
  function bindStepClick(a, key, idx) {
    if (!a || a.getAttribute('data-lp-bound')) return;
    a.setAttribute('data-lp-bound', '1');
    a.addEventListener('click', function () {
      lsSet(LS_CHOSEN, key);
      writeJSON(LS_LAST, { track: key, step: idx, ts: Date.now() });
    });
  }
  function shortTitle(s, max) {
    s = String(s || '');
    return s.length > max ? s.slice(0, max) + '…' : s;
  }
  function nextIdxOf(key) {
    var steps = LP_DATA[key].steps;
    for (var i = 0; i < steps.length; i++) if (!isDone(key, i)) return i;
    return -1;
  }
  function doneCountOf(key) {
    var steps = LP_DATA[key].steps;
    var n = 0;
    for (var i = 0; i < steps.length; i++) if (isDone(key, i)) n++;
    return n;
  }

  // 若本页就是某条路线的自动课步骤，把当前 URL 的 step 对齐到 hash 对应的课
  function syncUrlStep(key, stepNum) {
    try {
      var u = new URL(window.location.href);
      u.searchParams.set('track', key);
      u.searchParams.set('step', String(stepNum));
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) { /* file:// 等忽略 */ }
  }

  function trackProgressText(key) {
    var t = LP_DATA[key];
    var total = t.steps.length;
    var done = doneCountOf(key);
    var ni = nextIdxOf(key);
    if (ni < 0) return { txt: '已完成 ' + total + ' / ' + total + ' 步 · 全部通关', btn: '🎉 全部学完 · 重温第 1 课', idx: 0 };
    if (done === 0) return { txt: '已完成 0 / ' + total + ' 步 · 从第 1 课开始', btn: '▶ 开始第 1 步', idx: 0 };
    return { txt: '已完成 ' + done + ' / ' + total + ' 步 · 正在学第 ' + (ni + 1) + ' 步', btn: '▶ 继续第 ' + (ni + 1) + ' 步', idx: ni };
  }

  function rememberChosen(key) {
    if (LP_DATA[key]) lsSet(LS_CHOSEN, key);
    syncChosenHighlight();
  }

  function syncChosenHighlight() {
    var chosen = lsGet(LS_CHOSEN);
    document.querySelectorAll('[data-lp-qcard]').forEach(function (c) {
      c.classList.toggle('is-chosen', c.getAttribute('data-lp-qcard') === chosen);
    });
  }

  // ---------- 1. tracks 页增强 ----------
  function refreshTrackUI() {
    ORDER.forEach(function (key) {
      var t = LP_DATA[key];
      var info = trackProgressText(key);
      var total = t.steps.length;
      document.querySelectorAll('[data-lp-prog-txt="' + key + '"]').forEach(function (el) { el.textContent = info.txt; });
      document.querySelectorAll('[data-lp-fill="' + key + '"]').forEach(function (el) { el.style.width = (total ? doneCountOf(key) / total * 100 : 0).toFixed(1) + '%'; });
      document.querySelectorAll('[data-lp-prog="' + key + '"]').forEach(function (el) { el.setAttribute('aria-valuenow', String(doneCountOf(key))); });
      document.querySelectorAll('[data-lp-continue="' + key + '"]').forEach(function (a) {
        var stC = t.steps[info.idx];
        var extC = applyExtAttrs(a, stC);
        a.textContent = info.btn + (extC ? ' ↗' : '');
        a.href = stepHref(key, info.idx);
        bindStepClick(a, key, info.idx);
      });
      document.querySelectorAll('[data-lp-mini="' + key + '"]').forEach(function (el) {
        var ni = nextIdxOf(key);
        var base = '共 ' + total + ' 步 · 已学 ' + doneCountOf(key) + ' 步 · ';
        el.textContent = ni < 0 ? base + '已通关（点击可复习）' : base + '下一步：' + shortTitle(t.steps[ni].short, 12);
      });
      document.querySelectorAll('[data-lp-qgo="' + key + '"]').forEach(function (a) {
        var ni = nextIdxOf(key);
        var idx = ni < 0 ? 0 : ni;
        var stQ = t.steps[idx];
        var extQ = applyExtAttrs(a, stQ);
        a.textContent = (ni < 0 ? '复习第 1 步' : (doneCountOf(key) === 0 ? '开始第 1 步' : '继续第 ' + (idx + 1) + ' 步')) + (extQ ? ' ↗' : '');
        a.href = stepHref(key, idx);
        bindStepClick(a, key, idx);
      });
      document.querySelectorAll('.lp-step[data-track="' + key + '"]').forEach(function (li) {
        var i = parseInt(li.getAttribute('data-step-idx'), 10);
        var d = isDone(key, i);
        li.classList.toggle('is-done', d);
        li.classList.toggle('is-next', !d && i === info.idx);
        var cb = li.querySelector('.lp-chk-box');
        if (cb && document.activeElement !== cb) cb.checked = d;
        var go = li.querySelector('.lp-step-go');
        if (go) {
          var st = t.steps[i];
          go.textContent = st && isExtHref(st) ? '打开教程去学 ↗' : (d ? '再学一遍' : '开始学这一步');
          applyExtAttrs(go, st);
          bindStepClick(go, key, i);
        }
      });
    });
    syncChosenHighlight();
  }

  function stickyOffset() {
    var maxB = 0;
    var els = document.querySelectorAll('.navbar, .tpl-progress, .tr-toc, .tg-filter-wrap');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var cs = window.getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
      var h = el.offsetHeight;
      if (!h) continue;
      if (cs.position === 'fixed') {
        var r = el.getBoundingClientRect();
        maxB = Math.max(maxB, r.bottom > 0 ? r.bottom : h);
      } else {
        var top = parseFloat(cs.top);
        if (isNaN(top)) top = 0;
        maxB = Math.max(maxB, top + h);
      }
    }
    return maxB;
  }

  function scrollToEl(el) {
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - stickyOffset() - 12;
    window.scrollTo({ top: Math.max(0, Math.round(y)), left: 0, behavior: 'auto' });
  }

  var userTookOver = false;
  window.addEventListener('wheel', function () { userTookOver = true; }, { passive: true });
  window.addEventListener('touchstart', function () { userTookOver = true; }, { passive: true });

  function scrollToPanelFromHash() {
    if (document.body.dataset.page !== 'tracks') return;
    var m = /^#(?:track|start)-(mcu|linux|iot|hw)$/.exec(location.hash || '');
    if (!m) return;
    var key = m[1];
    rememberChosen(key);
    var panel = document.getElementById('start-' + key);
    if (panel) scrollToEl(panel);
  }

  function handleInitialTrackHash() {
    if (document.body.dataset.page !== 'tracks') return;
    var m = /^#(?:track|start)-(mcu|linux|iot|hw)$/.exec(location.hash || '');
    if (!m) return;
    scrollToPanelFromHash();
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { if (!userTookOver) scrollToPanelFromHash(); });
    }
  }

  // ---------- 2. 课程页上下文条 ----------
  function currentStepFromQuery() {
    try {
      var sp = new URLSearchParams(location.search);
      var key = sp.get('track');
      var step = parseInt(sp.get('step'), 10);
      if (key && LP_DATA[key] && step >= 1 && step <= LP_DATA[key].steps.length) return { track: key, step: step - 1 };
    } catch (e) { /* 忽略 */ }
    return null;
  }

  var ctx = { wrap: null, key: null, idx: null, dismissed: false };

  function placeCtxBar(wrap, target) {
    if (!target) { (document.querySelector('main') || document.body).prepend(wrap); return; }
    var hasContainerChild = false;
    for (var c = 0; c < target.children.length; c++) {
      if (target.children[c].classList.contains('container')) { hasContainerChild = true; break; }
    }
    if (target.tagName === 'SECTION' && hasContainerChild) {
      target.querySelector(':scope > .container').prepend(wrap);
    } else if (target.classList.contains('driver-card') || target.classList.contains('proto-card') || target.classList.contains('project-card')) {
      target.prepend(wrap);
      wrap.style.marginBottom = '14px';
    } else if (target.classList.contains('tpl-lesson') || target.tagName === 'ARTICLE') {
      // 课程正文：上下文条放进课文顶部，锚点落到课文时它就在标题上方，不留下空白带
      target.prepend(wrap);
    } else if (target.parentElement) {
      target.parentElement.insertBefore(wrap, target);
    } else {
      document.body.prepend(wrap);
    }
  }

  function ctxNextInfo(key, idx) {
    var t = LP_DATA[key];
    var nextStep = idx + 1 < t.steps.length ? t.steps[idx + 1] : null;
    if (!nextStep) return null;
    var curFile = location.pathname.split('/').pop() || 'index.html';
    var ext = isExtHref(nextStep);
    var label, plain;
    if (ext) {
      var url = nextStep.url || '';
      if (/bilibili\.com|b23\.tv/i.test(url) || /B 站|B站/i.test(nextStep.title || '')) { label = '去 B 站看 ↗'; plain = '去 B 站看'; }
      else { label = '打开网页 ↗'; plain = '打开网页'; }
    } else if (nextStep.page === curFile) { label = '下一节 →'; plain = '下一节'; }
    else { label = '下一页 →'; plain = '下一页'; }
    return { step: nextStep, label: label, plain: plain, ext: ext };
  }

  function renderCtxContent(bar, key, idx) {
    var t = LP_DATA[key];
    var st = t.steps[idx];
    var total = t.steps.length;
    var d = isDone(key, idx);
    var nextInfo = ctxNextInfo(key, idx);
    var nextStep = nextInfo ? nextInfo.step : null;
    var prevStep = idx > 0 ? t.steps[idx - 1] : null;

    bar.style.setProperty('--lp-color', t.color);
    bar.innerHTML = '';

    var info = document.createElement('div');
    info.className = 'lp-ctx-info';
    var kick = document.createElement('div');
    kick.className = 'lp-ctx-kicker';
    kick.textContent = '路线 ' + t.letter + ' · ' + t.name + ' ｜ 第 ' + (idx + 1) + ' / ' + total + ' 步' + (d ? ' · 本步已完成 ✓' : '');
    var title = document.createElement('div');
    title.className = 'lp-ctx-title';
    title.textContent = st.title;
    var hint = document.createElement('div');
    hint.className = 'lp-ctx-hint';
    hint.textContent = isAutoStep(st)
      ? '下方就是这一课的完整教学内容；把本步 ' + st.count + ' 个学习打卡项全部勾选后，本步会自动点亮为已完成。'
      : '看完或跟做完这一步的内容后，点「标记本步完成」' + (nextInfo ? '，再点「' + nextInfo.plain + '」继续。' : '即可。');
    info.appendChild(kick);
    info.appendChild(title);
    info.appendChild(hint);

    var acts = document.createElement('div');
    acts.className = 'lp-ctx-actions';
    if (prevStep) {
      var aPrev = document.createElement('a');
      aPrev.className = 'lp-btn lp-btn-s lp-ctx-prev';
      aPrev.href = stepHref(key, idx - 1);
      applyExtAttrs(aPrev, prevStep);
      aPrev.textContent = '← 上一步';
      aPrev.title = '上一步：第 ' + idx + ' 步 · ' + (prevStep.title || prevStep.short);
      aPrev.setAttribute('aria-label', aPrev.title);
      acts.appendChild(aPrev);
    }
    var btnDone = document.createElement('button');
    btnDone.type = 'button';
    btnDone.className = 'lp-ctx-done' + (d ? ' is-done' : '');
    btnDone.setAttribute('aria-pressed', d ? 'true' : 'false');
    btnDone.textContent = d ? '✓ 已完成本步' : '✓ 标记本步完成';
    btnDone.addEventListener('click', function () {
      var now = !isDone(key, idx);
      setDone(key, idx, now);
      renderCtxContent(bar, key, idx);
    });
    acts.appendChild(btnDone);
    if (nextStep) {
      var aNext = document.createElement('a');
      aNext.className = 'lp-btn lp-btn-p lp-ctx-next';
      aNext.href = stepHref(key, idx + 1);
      applyExtAttrs(aNext, nextStep);
      aNext.textContent = nextInfo.label;
      aNext.title = '下一步：第 ' + (idx + 2) + ' 步 · ' + (nextStep.title || nextStep.short);
      aNext.setAttribute('aria-label', aNext.title);
      acts.appendChild(aNext);
    } else {
      var aBack = document.createElement('a');
      aBack.className = 'lp-btn lp-btn-p';
      aBack.href = 'tracks.html#track-' + key;
      aBack.textContent = '🎉 全部完成 · 看路线总览';
      acts.appendChild(aBack);
    }
    var map = document.createElement('a');
    map.className = 'lp-ctx-map';
    map.href = 'tracks.html#start-' + key;
    map.textContent = '全部步骤';
    acts.appendChild(map);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'lp-ctx-close';
    close.setAttribute('aria-label', '收起学习步骤导航');
    close.title = '收起（本页不再显示）';
    close.textContent = '×';
    close.addEventListener('click', function () {
      ctx.dismissed = true;
      if (ctx.wrap && ctx.wrap.parentNode) ctx.wrap.parentNode.removeChild(ctx.wrap);
      ctx.wrap = null;
      try {
        var u = new URL(window.location.href);
        u.searchParams.delete('track');
        u.searchParams.delete('step');
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) { /* 忽略 */ }
    });
    acts.appendChild(close);

    bar.appendChild(info);
    bar.appendChild(acts);
  }

  function mountCtxBar(key, idx, doScroll) {
    if (ctx.dismissed || !LP_DATA[key]) return;
    var st = LP_DATA[key].steps[idx];
    var target = st.anchor ? document.getElementById(st.anchor) : null;
    if (!target) {
      // 锚点缺失时退到正文顶部，不阻断学习
      target = document.querySelector('.section .container, main, .container');
    }
    if (!ctx.wrap) {
      ctx.wrap = document.createElement('div');
      ctx.wrap.className = 'lp-ctx-wrap';
      ctx.wrap.id = 'lp-here';
      var bar = document.createElement('div');
      bar.className = 'lp-ctx';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', '路线学习步骤导航');
      ctx.wrap.appendChild(bar);
      placeCtxBar(ctx.wrap, target);
    } else {
      placeCtxBar(ctx.wrap, target);
    }
    ctx.key = key;
    ctx.idx = idx;
    renderCtxContent(ctx.wrap.querySelector('.lp-ctx'), key, idx);

    lsSet(LS_CHOSEN, key);
    writeJSON(LS_LAST, { track: key, step: idx, ts: Date.now() });

    if (doScroll) {
      // 条已放进课文顶部时直接滚到课文；否则滚到条，保证目标/标题不被吸顶栏压住
      var scrollTarget = target && target.contains(ctx.wrap) ? target : ctx.wrap;
      scrollToEl(scrollTarget);
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(function () {
          if (!userTookOver && !ctx.dismissed) scrollToEl(scrollTarget);
        });
      }
    }
  }

  function initCtxBar() {
    var q = currentStepFromQuery();
    if (!q || ctx.dismissed) return;
    mountCtxBar(q.track, q.step, true);

    // 勾选课程自带打卡项 → 上下文条自动变绿
    document.addEventListener('change', function (e) {
      if (!e.target || !e.target.classList || !e.target.classList.contains('tc-check')) return;
      if (!ctx.wrap || ctx.key === null) return;
      setTimeout(function () {
        if (ctx.wrap && ctx.key !== null) renderCtxContent(ctx.wrap.querySelector('.lp-ctx'), ctx.key, ctx.idx);
      }, 40);
    }, true);

    // 点课程页自带的锚点链接 → 换步骤并滚到目标本身；已收起则不再复活
    window.addEventListener('hashchange', function () {
      if (ctx.dismissed || !ctx.key) return;
      var id = (location.hash || '').slice(1);
      if (!id) return;
      var steps = LP_DATA[ctx.key].steps;
      var curFile = location.pathname.split('/').pop() || 'index.html';
      for (var i = 0; i < steps.length; i++) {
        if (steps[i].anchor === id && steps[i].page === curFile) {
          if (i !== ctx.idx) {
            userTookOver = false;
            syncUrlStep(ctx.key, i + 1);
            mountCtxBar(ctx.key, i, true);
          } else {
            var sameTarget = document.getElementById(id);
            if (sameTarget) scrollToEl(sameTarget);
          }
          return;
        }
      }
    });
  }

  // ---------- 3. 首页「继续学习」提示条 ----------
  function initHomeResume() {
    if (document.body.dataset.page !== 'home') return;
    var sec = document.getElementById('home-tracks');
    if (!sec) return;
    var grid = sec.querySelector('.tr-tracks');
    if (!grid) return;
    var key = lsGet(LS_CHOSEN);
    var last = readJSON(LS_LAST, null);
    if (last && last.track && LP_DATA[last.track] && (Date.now() - (last.ts || 0) < 45 * 864e5)) {
      key = last.track;
    }
    if (!key || !LP_DATA[key]) return;
    var t = LP_DATA[key];
    var info = trackProgressText(key);
    var wrap = document.createElement('div');
    wrap.className = 'lp-home-resume';
    var txt = document.createElement('div');
    txt.className = 'lp-home-resume-txt';
    var strong = document.createElement('strong');
    strong.textContent = '路线 ' + t.letter + ' · ' + t.name;
    txt.appendChild(strong);
    txt.appendChild(document.createTextNode('　' + info.txt + '。接着上次的地方继续：'));
    var btns = document.createElement('div');
    btns.className = 'lp-home-resume-btns';
    var aGo = document.createElement('a');
    aGo.className = 'lp-btn lp-btn-p';
    aGo.href = stepHref(key, info.idx);
    var stGo = t.steps[info.idx];
    if (isExtHref(stGo)) { aGo.target = '_blank'; aGo.rel = 'noopener noreferrer'; }
    aGo.textContent = info.btn + (isExtHref(stGo) ? ' ↗' : '');
    btns.appendChild(aGo);
    var aPanel = document.createElement('a');
    aPanel.className = 'lp-link-quiet';
    aPanel.href = 'tracks.html#track-' + key;
    aPanel.textContent = '查看全部 ' + t.steps.length + ' 步';
    btns.appendChild(aPanel);
    wrap.appendChild(txt);
    wrap.appendChild(btns);
    grid.parentNode.insertBefore(wrap, grid);

    // 刷新进度时同步首页条文字
    window.__lpRefreshHome = function () {
      var i2 = trackProgressText(key);
      txt.childNodes[1].textContent = '　' + i2.txt + '。接着上次的地方继续：';
      var e2 = applyExtAttrs(aGo, t.steps[i2.idx]);
      aGo.textContent = i2.btn + (e2 ? ' ↗' : '');
      aGo.href = stepHref(key, i2.idx);
    };
  }

  // ---------- 全局事件 ----------
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var m = /(?:^|\/)tracks\.html#track-(mcu|linux|iot|hw)$/.exec(href) || /^#track-(mcu|linux|iot|hw)$/.exec(href);
    if (m) {
      rememberChosen(m[1]);
      if (href.charAt(0) === '#') {
        e.preventDefault();
        var panel = document.getElementById('start-' + m[1]);
        if (panel) scrollToEl(panel);
        try { history.pushState(null, '', '#track-' + m[1]); } catch (err) { /* 忽略 */ }
      }
      return;
    }
    var jump = a.closest('[data-lp-jump]');
    if (jump) {
      var k = jump.getAttribute('data-lp-jump');
      e.preventDefault();
      rememberChosen(k);
      scrollToEl(document.getElementById('start-' + k));
      try { history.replaceState(null, '', '#track-' + k); } catch (err) { /* 忽略 */ }
    }
  });

  document.addEventListener('change', function (e) {
    var cb = e.target;
    if (!cb || !cb.classList || !cb.classList.contains('lp-chk-box')) return;
    var key = cb.getAttribute('data-track');
    var i = parseInt(cb.getAttribute('data-idx'), 10);
    if (!LP_DATA[key]) return;
    setDone(key, i, cb.checked);
    refreshTrackUI();
    if (window.__lpRefreshHome) window.__lpRefreshHome();
  });

  // 在课程页手动改勾选后切回 tracks 页（bfcache）时刷新
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      refreshTrackUI();
      if (window.__lpRefreshHome) window.__lpRefreshHome();
    }
  });
  window.addEventListener('focus', function () {
    if (document.querySelector('[data-lp-panel]')) refreshTrackUI();
  });

  function initPanelSwitches() {
    if (document.body.dataset.page !== 'tracks') return;
    var panels = Array.prototype.slice.call(document.querySelectorAll('.lp-panel[data-lp-panel]'));
    if (!panels.length) return;
    var keys = ['mcu', 'linux', 'iot', 'hw'].filter(function (k) { return !!LP_DATA[k]; });
    panels.forEach(function (panel) {
      var current = panel.getAttribute('data-lp-panel');
      function makeBar(pos) {
        var nav = document.createElement('nav');
        nav.className = 'lp-switch lp-switch-' + pos;
        nav.setAttribute('aria-label', '切换学习路线');
        var lab = document.createElement('span');
        lab.className = 'lp-switch-label';
        lab.textContent = '切换路线';
        nav.appendChild(lab);
        keys.forEach(function (k) {
          var a = document.createElement('a');
          a.href = '#start-' + k;
          a.textContent = LP_DATA[k].letter + ' · ' + LP_DATA[k].name;
          if (k === current) { a.className = 'is-current'; a.setAttribute('aria-current', 'true'); }
          nav.appendChild(a);
        });
        return nav;
      }
      var head = panel.querySelector('.lp-panel-head');
      var top = makeBar('top');
      if (head && head.nextSibling) panel.insertBefore(top, head.nextSibling); else panel.insertBefore(top, panel.firstChild);
      panel.appendChild(makeBar('bottom'));
    });
    window.addEventListener('hashchange', function () {
      if (/^#(?:track|start)-(mcu|linux|iot|hw)$/.test(location.hash || '')) scrollToPanelFromHash();
    });
  }

  // ---------- 启动 ----------
  [refreshTrackUI, handleInitialTrackHash, initCtxBar, initHomeResume, syncChosenHighlight, initPanelSwitches].forEach(function (fn) {
    try { fn(); } catch (err) { if (window.console && console.error) console.error('[learn-path]', fn.name, err); }
  });
})();
