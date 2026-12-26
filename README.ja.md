# Agent Deck for macOS

[English](README.md) · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md)

すべての AI コーディングエージェントを 1つのウィンドウで。Agent Deck は、すべてのコンピュータで動いている Claude Code、Codex、Antigravity のセッションを一覧表示し、ライブターミナルを開けるほか、返信待ちのセッション数をメニューバーで知らせます。スマートフォンからも権限のリクエストに答えられます。

- macOS 14以降、Apple Silicon と Intel の両方に対応。
- 表示言語：繁体字中国語、英語、簡体字中国語、日本語、韓国語。
- iPhone 版は [App Store](https://apps.apple.com/app/id6849991041) で、Android 版は [Google Play](https://play.google.com/store/apps/details?id=dev.agentdeck.app) で配信中です。

## ダウンロード

ダウンロードページから、公証済みの最新版を入手できます：<https://guodong1111.github.io/agent-deck-mac/>
（または [Releases](https://github.com/guodong1111/agent-deck-mac/releases/latest) から直接入手できます）。

## インストール

1. ダウンロードしたファイルを展開し、**Agent Deck** を「アプリケーション」にドラッグします。
2. アプリを開きます。初回起動時に「**許可して開始**」を押すと、この Mac がホストとして設定され、インストール済みのエージェントが検出されます。

## 使い方

- **新規セッション：** サイドバーのコンピュータ名の横にある「＋」を押し、フォルダとエージェントを選びます。
- **ほかのデバイスを接続：** 「デバイスを招待」で招待リンクを作成（または QR コードを表示）し、両方の確認コードが一致したら Mac で「許可」を押します。
- **別のコンピュータ：** そのコンピュータで Agent Deck を開き、「別のホストに接続」を選んで招待リンクを貼り付けるか「近くのホスト」から選び、ホスト側で許可します。

詳しい手順：<https://guodong1111.github.io/agent-deck-mac/tutorial.html>

## プライバシー

アクセス解析もテレメトリもなく、開発者が運営するサーバーがあなたのデータを扱うこともありません。ネットワークをまたぐ接続で直接つながらない場合は、暗号化された通信がリレーを経由します。内容はエンドツーエンドで暗号化されているため、リレー側からは読み取れません。

## 開発者向け

アプリのソースコードは次のリリースでここに公開します。ライセンス：[`LICENSE`](LICENSE)。サードパーティのライセンス表記：[`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md)。
