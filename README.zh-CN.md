# Agent Deck for macOS

[English](README.md) · [繁體中文](README.zh-TW.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

一个窗口管好你所有的 AI 编程助手。Agent Deck 把各台电脑上的 Claude Code、Codex、Antigravity 会话集中在一起，让你打开实时终端，菜单栏会告诉你有几个在等你。在手机上也能回答权限请求、查看文件和改动。

- macOS 14 及以上，Apple Silicon 与 Intel 均可使用。
- 界面语言：繁体中文、英文、简体中文、日文、韩文。
- iPhone 版在 [App Store](https://apps.apple.com/app/id6849991041)、Android 版在 [Google Play](https://play.google.com/store/apps/details?id=dev.agentdeck.app) 均已上架。

## 下载

到下载页获取最新的已公证版本：<https://guodong1111.github.io/agent-deck-mac/>
（或直接前往 [Releases](https://github.com/guodong1111/agent-deck-mac/releases/latest)）。

## 安装

1. 解压后，把 **Agent Deck** 拖入“应用程序”。
2. 打开 App。首次启动时点“**允许并开始**”：App 会把这台 Mac 设为主机，并检测你已安装的助手。

## 使用

- **新建会话：** 在侧边栏的电脑旁点“＋”，选择文件夹和助手。
- **连接其他设备：** 在“邀请设备”中生成邀请链接（或显示二维码），两边确认码一致时，在 Mac 上点“允许”。
- **另一台电脑：** 在那台电脑上打开 Agent Deck，选择“连接到另一台主机”，粘贴邀请链接，再到主机上允许。

完整教程：<https://guodong1111.github.io/agent-deck-mac/tutorial.html>

## 隐私

没有分析、没有遥测，也没有由开发者运营的服务器经手你的数据。跨网络连接时，如果直连不通，加密后的流量默认会经过 n0（iroh 官方）的公共中继，内容为端到端加密。中继看不到内容，但能看到连接双方的网络地址和流量大小。在设置的“高级”分页可以改用自备中继，或选择“不经中继”：对话内容就只走直连，建立连接时仍可能通过中继找到对方。

作为主机的 Mac，只要主机程序在运行，默认就会和 n0 的公共中继保持一条连接，让不同网络的设备能找到它。没有手机连着、直连能通，或选择了“不经中继”时也一样。n0 因此能看到这台 Mac 的 IP 地址和连接用的标识符。在这台 Mac 上改用自备中继的话，连的就是你的中继。手机 App，以及连接其他主机的 Mac App，在准备或使用跨网络连接时也会连上中继，选择“不经中继”也一样；Mac App 连上后会保持到你退出 App。

手机 App 1.1.0 及更早版本连接你的电脑时，为了准备跨网络连接，也会把连接用的标识符和中继网址发到 n0 的地址查询服务，在同一个网络里也可能如此。发出的内容不含对话、文件或账号，但 n0 能看到来源 IP 地址。手机 App 从 1.1.1 起不再使用这项服务。权限用途、数据存放与删除方式、联系方式，见[隐私说明](https://guodong1111.github.io/agent-deck-mac/zh-CN/#privacy)。

有些功能会连接其他服务，由你的电脑或手机直接连接，不经过开发者：(1) 你自己设置的通知渠道（ntfy、Telegram、Slack 或指定网址，默认关闭），发出的只有主机名称、会话名称、助手名称、事件、数量和时间，不含对话内容；(2) 主机上装了 GitHub 的 gh 工具时，用你自己的登录向 GitHub 查询 PR 与检查状态；(3) 你预览的网页所引用的外部网站；(4) 更新额度：App 连接主机期间，主机大约每小时用你的账号向 AI 服务发一条很短的请求，会用掉一点额度；登录失效或不能用的账号，每天会重新确认一次。第 (1) 到 (3) 项从 Mac 1.3.2、手机版 1.1.0 开始提供，第 (4) 项更早的版本就有。

## 开发者

App 源代码还没有放到这里，之后会另外公开。许可证：[`LICENSE`](LICENSE)；第三方声明：[`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md)。
