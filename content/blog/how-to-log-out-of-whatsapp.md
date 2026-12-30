---
title: "How to Log Out of WhatsApp (Android, iPhone, and Web) Without Losing Chats"
description: "Learn how to log out of WhatsApp on Android, iPhone, WhatsApp Web, and linked devices without losing chats — including 2026's native logout option."
date: "2026-12-30"
keywords: ["how to log out of whatsapp", "how to log out of whatsapp on iphone", "how to logout whatsapp", "log out of whatsapp without losing chats"]
faqs:
  - q: "Can you log out of WhatsApp without uninstalling it?"
    a: "On WhatsApp builds that have received the native Log out rollout, yes: look under Account settings and confirm the guided logout. Your chats and login details stay on the device. On builds without that button, logging out linked devices always works without uninstalling, while disconnecting the primary phone session traditionally requires reinstalling after a fresh backup."
  - q: "Will logging out of WhatsApp delete my messages?"
    a: "Logging out through WhatsApp’s native Log out flow keeps local chat history on the device, and logging out a linked device does not touch chats on your phone. What can permanently delete unbacked messages is clearing app storage, deleting the app without a valid backup, or choosing Delete my account — which is permanent, not a temporary logout."
  - q: "Does logging out on my phone also log out WhatsApp Web?"
    a: "No. Signing out of the phone app itself does not automatically disconnect WhatsApp Web, the desktop app, or tablets. Those run as linked devices with their own sessions. Open Linked devices on your primary phone and tap Log out on each computer or browser entry you want to close."
  - q: "Can I take a temporary break from WhatsApp without risking my chats?"
    a: "Yes. If your build has native Log out, it is designed for a temporary break and keeps local data available for sign-in later. If your build lacks it, you can often use WhatsApp’s App Lock, notification muting, or Do Not Disturb for a break instead — avoiding Clear storage or Delete my account altogether."
---

> **TL;DR:** To log out of WhatsApp without losing chats, first check whether your build has the native **Log out** option under **Account** — it keeps local chat history on your device. For laptops, tablets, or desktop apps, use **Linked devices → Log out** on your phone. Never tap **Delete my account** or clear storage just to log out.

## Which kind of WhatsApp logout do you need?

Most online confusion comes from mixing three different tasks together. Pick the row that matches your goal.

| Your goal | Right action | Effect on your chats |
|---|---|---|
| Sign your main account out of this phone | Native **Log out** (or backup + reinstall on older builds) | Kept locally with native Log out; reinstall depends on backup |
| Remove access on a shared or work computer | **Linked devices → Log out** | Safe on your phone; computer needs a fresh link next time |
| Quit WhatsApp permanently | **Delete my account** (permanent choice only) | Account and group memberships are permanently removed — not a logout |

If you are logging out **because you are switching phones**, move or back up your chats **before** signing out while your old phone session is still active.

## What should you check before logging out on your phone?

Three checks prevent most data loss:

1. **Verify a finished backup.** Open **Chat backup** (Android: **Settings → Chats → Chat backup**; iPhone: **Chats → Chat Backup**, via **Settings** or the newer **You** tab gear icon). Confirm the last backup date and account, tap **Back up now** on Wi-Fi, and wait for completion. See our [WhatsApp chat backup guide](/guides/whatsapp-chat-backup).
2. **Export vital chats.** Use **Export Chat** in a conversation to save a readable archive to Files, Downloads, or email. Note: exports cannot be re-imported as live WhatsApp chats.
3. **On Android, copy local databases before uninstalling.** Uninstalling can remove app data and backup folders inside WhatsApp’s media path. Copy `Databases` to a separate folder or PC first, then follow our [WhatsApp backup restore guide](/guides/how-to-restore-whatsapp-backup).

## How do you log out of WhatsApp on Android?

### If you see native Log out under Account

WhatsApp long had no simple primary-phone logout button, which is why older guides say to uninstall. In 2026, WhatsApp began rolling out a native flow: [WABetaInfo reported it in Android beta 2.26.21.9](https://wabetainfo.com/whatsapp-beta-for-android-2-26-21-9-whats-new/) in May 2026, with gradual expansion after that; see also [How to log out of WhatsApp on your primary device](https://faq.whatsapp.com/1421067466005147/) in WhatsApp’s Help Center.

1. Open WhatsApp on your primary phone and tap **⋮ → Settings → Account** (or **Settings → Account**).
2. If **Log out** appears, tap it and follow the confirmation screen. In the native flow, local chat history and login details stay on the device, making re-login later much simpler than a fresh install.
3. If you also want computers or tablets signed out, check **Linked devices** separately — they are separate sessions.

That screen also suggests alternatives: switching a second Android account, App Lock, muting notifications, or backing up.

### If there is no Log out button on your build

Rollout depends on app version and account. Match the method to your goal:

- **Privacy on a shared phone:** turn on WhatsApp **App Lock** under Privacy settings instead. Messages keep arriving safely.
- **A quiet weekend or break:** mute chats or use Do Not Disturb — logging out is not required to stop alerts.
- **A full disconnect or clean reinstall:** finish the backup and export steps above, uninstall WhatsApp, reinstall from Google Play, verify the **same phone number**, and tap **Restore**.

> **Two traps to avoid:** Never use Android’s **Clear storage / Clear data** just to log out — it erases local app data immediately, including chats missing from your last backup. Never use **Delete my account** as a temporary sign-out.

## How do you log out of WhatsApp on iPhone?

Use the bottom-right **Settings** tab, or the newer **You** tab’s gear icon on staged layouts.

1. **Check Account:** Open **Settings → Account** (or **You → gear → Account**). If **Log out** appears, follow its confirmation flow; cross-check [How to log out of WhatsApp on your primary device](https://faq.whatsapp.com/1421067466005147/) in WhatsApp’s Help Center.
2. **If no button appears:** Use **App Lock** for temporary privacy. For a full sign-out via reinstall, run **Chats → Chat Backup → Back Up Now** on Wi-Fi until a fresh timestamp appears, then delete and reinstall from the App Store, verify your number, and tap **Restore Chat History**. Unbacked chats without that backup will not return.

## How do you log out of WhatsApp Web, Desktop, or other linked devices?

This works on every official build and lets you remove a session even after leaving a laptop behind. Official references: [How to unlink a device](https://faq.whatsapp.com/834124628020911) and [About linked devices](https://faq.whatsapp.com/378279804439436).

### From your phone (remote logout)

1. Open WhatsApp on your main phone: **⋮ → Linked devices** on Android, or **Settings → Linked Devices** on iPhone.
2. Tap the computer, browser, or companion device you want to remove.
3. Tap **Log out** (and confirm if asked). Repeat one by one for other unfamiliar entries.

This closes only that session; your phone stays signed in and chats stay intact. If you see an unfamiliar device, log it out and check two-step verification.

### From the computer itself

- **WhatsApp Web:** menu above chat list (three dots or gear) → **Settings** → **Log out** → confirm. You return to the QR code screen.
- **Desktop app:** open **Settings** or the menu → **Log out** → confirm.

### Why does WhatsApp Web keep logging me out?

If sessions drop by themselves, check these first:

- **Inactivity:** linked devices disconnect after 30 days of inactivity.
- **Session changes:** someone removed the device remotely, or your number was re-registered on another phone.
- **Browser cleanup:** private windows or clearing cookies/extensions wipe the session, forcing a new QR scan.
- **Unofficial clients:** mods cause unstable sessions and account risk; stick to `web.whatsapp.com`.

## Switching phones? Transfer before you log out

Do not sign out of your old phone until your chats are visible on the new one. Logging out first forces extra verification steps when the source app has to reconnect.

- **Same platform:** use WhatsApp’s official cloud backup or built-in direct transfer options first.
- **Android ↔ iPhone:** Google Drive backups never restore onto iPhone, and iCloud backups never restore onto Android. Setup-window options like Move to iOS can require factory-resetting the destination phone.

For cross-platform moves that skip cloud backups and reset of an already-set-up iPhone, we built **[Toolsxsi Move](/)** — full disclosure: this is our own free Windows app. Compare options in our [Android to iPhone transfer guide](/guides/how-to-transfer-whatsapp-from-android-to-iphone), or go straight to the [download page](/get).

What our tool does and does not do:

| Toolsxsi Move can | Limits you must know |
|---|---|
| Transfer WhatsApp and Business chats **between Android and iPhone** via a Windows PC | Published scope is **Android ↔ iPhone** (not Android → Android); phone baseline **Android 8+**, Windows 10/11 (64-bit) |
| Transfer **locally via PC** with **no cloud backup** and **no factory reset on an already-set-up iPhone** | Source WhatsApp must still be accessible — run it **before** logging out |
| Handle multiple source numbers and resume interrupted transfers | **Replaces target WhatsApp data — does not merge.** Export important target chats first |
| Free download with no account required | Windows installer is unsigned; SmartScreen steps are explained on our download page |
