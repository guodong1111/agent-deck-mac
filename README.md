# Agent Deck for macOS

**English** · [繁體中文](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

One window for all your AI coding agents. Agent Deck shows your Claude Code, Codex and Antigravity sessions across your computers, lets you open the live terminal, and the menu bar tells you how many are waiting for you. On your phone you can answer permission prompts and look at files and changes too.

- macOS 14 or later, Apple Silicon and Intel.
- Languages: Traditional Chinese, English, Simplified Chinese, Japanese, Korean.
- The iPhone app is on the [App Store](https://apps.apple.com/app/id6849991041) and the Android app is on [Google Play](https://play.google.com/store/apps/details?id=dev.agentdeck.app).

## Download

Get the latest notarized build from the download page: <https://guodong1111.github.io/agent-deck-mac/>
(or directly from [Releases](https://github.com/guodong1111/agent-deck-mac/releases/latest)).

## Install

1. Unzip the download and drag **Agent Deck** into Applications.
2. Open it. On first launch press **Allow and start**: the app sets up this Mac as a host and detects the agents you have installed.

## Use

- **New session:** press the "+" next to a computer in the sidebar and pick a folder and an agent.
- **Connect another device:** in **Invite a device** create an invite link (or show the QR code), then press **Allow** on the Mac when the confirmation codes match.
- **Another computer:** open Agent Deck there, choose "Connect to another host", paste the invite link, and allow it on the host.

Step-by-step guide: <https://guodong1111.github.io/agent-deck-mac/tutorial.html>

## Privacy

No analytics, no telemetry, and no server run by the developer handles your data. By default, when a direct connection is not possible, encrypted traffic goes through n0's public relay (the official iroh relay). The content is end-to-end encrypted. The relay cannot read the content, but it can see the network addresses of both sides and how much data is sent. In the Advanced tab of the settings you can use your own relay, or choose "No relay": content then travels over direct connections only, although a relay may still be used to help the two devices find each other.

On a Mac used as a host, the host program by default keeps a connection open to n0's public relay for as long as it is running, so that devices on other networks can find the Mac. This is the case even when no phone is connected, when direct connections work, or when you choose "No relay". n0 can therefore see this Mac's IP address and its connection identifier. If you set this Mac to use your own relay, it connects to yours instead. The phone app, and the Mac app when it connects to other hosts, also connect to a relay while preparing or using a connection across networks, even with "No relay"; once connected, the Mac app stays connected until you quit it.

When phone app 1.1.0 or earlier connects to your computer, it also prepares for connecting across networks by sending connection identifiers and the relay address to n0's address lookup service, sometimes even on the same network. No conversations, files or accounts are sent, but n0 can see the IP address the request comes from. From 1.1.1, the phone app no longer uses this service. For permissions, where data is stored, how to delete it and how to get in touch, see the [privacy section](https://guodong1111.github.io/agent-deck-mac/#privacy).

Some features connect to other services, directly from your computer or phone and not through the developer: (1) notification channels you set up yourself (ntfy, Telegram, Slack or your own web address; off by default), which receive only the host name, session name, agent name, event, counts and time, never the conversation; (2) if GitHub's gh tool is installed on the host, GitHub is asked for pull request and check status with your own sign-in; (3) external sites used by a web page you preview; (4) quota updates: while an app is connected, the host sends a very short request to the AI service with your account about once an hour, which uses a little of your quota; accounts that are signed out or unusable are checked again once a day. Items (1) to (3) start with Mac 1.3.2 and phone app 1.1.0; item (4) is also in earlier versions.

## For developers

The app source code is not in this repository yet; it will be published separately later. License: [`LICENSE`](LICENSE); third-party notices: [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md).
