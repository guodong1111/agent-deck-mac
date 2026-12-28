# Third-party licenses

Agent Deck itself is MIT-licensed (see `LICENSE`). It bundles or links the following.
This list covers the Mac app. The app source code is not in this repository yet, so the paths in the "Where" column refer to the source tree. The license texts are inside the app: `Contents/Resources/Licenses/` and `Contents/Resources/Fonts/`.

| Component | Where | License | Notes |
| --- | --- | --- | --- |
| SwiftTerm v1.20.0 (commit `5d14406`) | `Vendor/SwiftTerm/` | MIT | Embedded and modified (macOS only; extra drawing hooks, see `Vendor/SwiftTerm/AGENTDECK.md`). Copyright (c) 2019-2026 Miguel de Icaza; portions Copyright (c) 2017-2019 The xterm.js authors, (c) 2014-2016 SourceLair Private Company, (c) 2012-2013 Christopher Jeffrey. Full text: `Vendor/SwiftTerm/LICENSE`. The built app also carries it as `Contents/Resources/Licenses/SwiftTerm-LICENSE.txt`. |
| JetBrains Mono (variable) | `Resources/Fonts/JetBrainsMono-Variable.ttf` | SIL OFL 1.1 | Copyright 2020 The JetBrains Mono Project Authors. Text: `Resources/Fonts/OFL-JetBrainsMono.txt` |
| Noto Sans TC (variable) | `Resources/Fonts/NotoSansTC-Variable.ttf` | SIL OFL 1.1 | Copyright 2014-2021 Adobe, with Reserved Font Name "Source". Text: `Resources/Fonts/OFL-NotoSansTC.txt` |

Apple frameworks (SwiftUI, AppKit, CryptoKit, Network, Security) are system components and are not redistributed.

Not covered by this file: the host program `deckd`, the cross-network connection component, and the mobile apps. Official release builds from 1.3.2 on that bundle the first two carry their notices inside the app, generated from the packages actually compiled in: `Contents/Resources/Licenses/deckd-THIRD-PARTY.txt` (Go) and `Contents/Resources/Licenses/deckd-iroh-THIRD-PARTY.txt` (Rust).

---

# 第三方授權（繁中）

Agent Deck 本身為 MIT。內含：SwiftTerm（MIT，已修改的內嵌版）、JetBrains Mono 與 Noto Sans TC 字型（SIL OFL 1.1）。App 原始碼還沒有放到這個 repo，上表的路徑是原始碼裡的位置；授權全文在 App 的 `Contents/Resources/Licenses/` 與 `Contents/Resources/Fonts/`。主機程式 `deckd`、跨網路連線元件與手機 App 不在本檔範圍；1.3.2 起的官方版內建前兩者時，聲明檔放在 App 的 `Contents/Resources/Licenses/`。
