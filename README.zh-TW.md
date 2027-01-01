# Agent Deck for macOS

[English](README.md) · **繁體中文** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

一個視窗管好你所有的 AI 程式助手。Agent Deck 把各台電腦上的 Claude Code、Codex、Antigravity session 集中在一起，讓你打開即時終端機，選單列告訴你有幾個在等你。在手機上也能回答權限詢問、看檔案和改動。

- macOS 14 以上，Apple Silicon 與 Intel 都可用。
- 介面語言：繁體中文、英文、簡體中文、日文、韓文。
- iPhone 版在 [App Store](https://apps.apple.com/app/id6849991041)、Android 版在 [Google Play](https://play.google.com/store/apps/details?id=dev.agentdeck.app) 都已上架。

## 下載

到下載頁取得最新的已公證版本：<https://guodong1111.github.io/agent-deck-mac/>
（或直接到 [Releases](https://github.com/guodong1111/agent-deck-mac/releases/latest)）。

## 安裝

1. 解壓縮後，把 **Agent Deck** 拖進「應用程式」。
2. 開啟。第一次啟動按「**允許並開始**」：App 會把這台 Mac 設成主機，並偵測你已安裝的助手。

## 使用

- **新增 session：** 在側邊欄電腦旁按「＋」，選資料夾與助手。
- **連接其他裝置：** 在「邀請裝置」產生邀請連結（或顯示 QR 碼），兩邊確認碼相同時，在 Mac 上按「允許」。
- **另一台電腦：** 在那台電腦打開 Agent Deck，選「連到另一台主機」，貼上邀請連結，再到主機上允許。

完整教學：<https://guodong1111.github.io/agent-deck-mac/tutorial.html>

## 隱私

沒有分析、沒有遙測，也沒有由開發者營運的伺服器經手你的資料。跨網路連線時，直連打不通的話，加密後的流量預設會經過 n0（iroh 官方）的公共中繼，內容為端對端加密。中繼看不到內容，但看得到連線雙方的網路位址與流量大小。在設定的「進階」分頁可以改用自備中繼，或選「不經中繼」：對話內容就只走直連，建立連線時仍可能透過中繼找到對方。

做為主機的 Mac，只要主機程式在執行，預設就會和 n0 的公共中繼保持一條連線，讓不同網路的裝置找得到它。沒有手機連著、直連打得通，或選了「不經中繼」時也一樣。n0 因此看得到這台 Mac 的 IP 位址和連線用的識別碼。在這台 Mac 改用自備中繼的話，連的就是你的中繼。手機 App，以及連到其他主機的 Mac App，在準備或使用跨網路連線時也會連上中繼，選「不經中繼」也一樣；Mac App 連上後會保持到你結束 App。

手機 App 1.1.0 以前的版本連到你的電腦時，為了準備跨網路連線，也會把連線用的識別碼和中繼網址送到 n0 的位址查詢服務，在同一個網路裡也可能如此。送出的內容不含對話、檔案或帳號，但 n0 看得到來源 IP 位址。手機 App 1.1.1 起不再使用這項服務。權限用途、資料存放與刪除方式、聯絡方式，見[隱私說明](https://guodong1111.github.io/agent-deck-mac/zh-TW/#privacy)。

有些功能會連到其他服務，由你的電腦或手機直接連線，不經過開發者：(1) 你自己設定的通知管道（ntfy、Telegram、Slack 或指定網址，預設關閉），送出的只有主機名稱、session 名稱、助手名稱、事件、數量與時間，不含對話內容；(2) 主機上裝了 GitHub 的 gh 工具時，用你自己的登入向 GitHub 查 PR 與檢查狀態；(3) 你預覽的網頁所引用的外部網站；(4) 更新額度：App 連著主機時，主機大約每小時用你的帳號向 AI 服務送一則很短的請求，會用掉一點額度；登入失效或不能用的帳號，每天會重新確認一次。第 (1) 到 (3) 項從 Mac 1.3.2、手機版 1.1.0 開始提供，第 (4) 項較早的版本就有。

## 開發者

App 原始碼還沒有放到這裡，之後會另外公開。授權：[`LICENSE`](LICENSE)；第三方聲明：[`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md)。
