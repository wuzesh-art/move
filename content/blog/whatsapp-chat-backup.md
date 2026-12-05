---
title: "WhatsApp Chat Backup: How It Works and How to Back Up Properly"
description: "What a WhatsApp chat backup includes (and what it never does), how to back up to Google Drive or iCloud, and the settings to check before you switch phones."
date: "2026-12-03"
keywords: ["whatsapp chat backup", "backup whatsapp chats", "whatsapp backup to google drive", "whatsapp backup to icloud"]
faqs:
  - q: "What does a WhatsApp chat backup include?"
    a: "Your chat text history and optionally your photos, videos, and other media. It never includes call logs, and it only contains messages that existed at the moment the backup ran."
  - q: "How often does WhatsApp back up automatically?"
    a: "Whatever you set: daily, weekly, monthly, or only when you tap Back up. On Android the snapshot goes to Google Drive plus a local copy; on iPhone it goes to iCloud."
  - q: "Are WhatsApp backups encrypted?"
    a: "Yes — backups are encrypted in transit and at rest, and you can turn on end-to-end encrypted backups with a separate password or 64-digit key. Don't lose that password: WhatsApp can't recover it for you."
  - q: "Does backing up before switching phones move my chats to the new phone?"
    a: "Only if the new phone is the same platform. Android→Android via Google Drive or iPhone→iPhone via iCloud restores normally. Android→iPhone needs a transfer tool or Move to iOS — backups don't cross platforms."
---

**TL;DR:** A WhatsApp chat backup is a snapshot of your message history stored in the cloud — Google Drive on Android, iCloud on iPhone. Text is always included; media is optional. Call logs are never backed up. Before switching phones, do a **manual backup on Wi-Fi**, confirm the account, and remember: backups restore only on the **same platform**.

## What a Chat Backup Is — and Isn't

"Chat backup" is WhatsApp's term for its cloud snapshot. The precise boundaries matter, because most bad surprises come from assuming it covers more than it does:

- **Included:** your message text history, group memberships, and (optionally) photos, videos, voice messages, and documents.
- **Never included:** call logs, messages that had already been deleted when the backup ran, and (obviously) anything sent after it.
- **Platform-locked:** a Google Drive backup restores only on Android; an iCloud backup restores only on iPhone. There is no official cross-platform restore.

One more thing that trips people up: media files count against your Google or iCloud storage. A chat-heavy user with "include videos" on can burn through gigabytes fast.

## How to Back Up WhatsApp on Android (Google Drive)

1. Open WhatsApp → **Settings → Chats → Chat backup**.
2. Tap **Back up to Google Drive** and pick a frequency: daily, weekly, monthly, or "Only when I tap Back up."
3. Choose the **Google account** — this choice decides where (and whether) your restore will work later.
4. Decide whether to **Include videos** (they're the storage hogs).
5. Tap **Back up** to run one now. Stay on Wi-Fi; large backups will wait for it.

Android also keeps local copies automatically (about the last 7 days) in the WhatsApp/Databases folder — useful as a fallback and for restoring older snapshots.

## How to Back Up WhatsApp on iPhone (iCloud)

1. Open WhatsApp → **Settings → Chats → Chat backup** → **Back Up Now**.
2. Make sure iCloud Drive is on for your Apple ID (iPhone Settings → [your name] → iCloud → WhatsApp).
3. Optionally toggle **Auto Backup** and choose a frequency.

The backup lives in your iCloud account and counts against your iCloud storage. If "Back Up Now" stalls at a percentage, the usual cause is insufficient iCloud space or weak Wi-Fi.

## End-to-End Encrypted Backups (Optional but Worth It)

By default your backup is encrypted by Google/Apple's storage security. WhatsApp also offers **end-to-end encrypted backups**, which even Google or Apple can't read:

- WhatsApp → Settings → Chats → Chat backup → **End-to-end encrypted backup** → turn on.
- Choose a password or a 64-digit encryption key.

**Hard rule:** if you set a password, store it somewhere safe. No one — not WhatsApp, not Google, not Apple — can recover an E2E backup without it. Forgetting it means the backup is permanently unreadable.

## The Pre-Switch Checklist

Before changing phones, spend two minutes on this:

1. **Run a manual backup** on the old phone while on Wi-Fi, and wait for it to finish.
2. **Confirm the account**: the Google account (Android) or Apple ID (iPhone) shown on the backup screen is one you control on the new phone.
3. **Note the backup date and size** — this is your proof of what exists and your baseline if the restore fails.
4. **Keep the old phone alive** until the new one shows your chats. The backup is your safety net, not the primary plan.

## If You're Switching Platforms

Everything above assumes same-platform restore. If your new phone is a different platform — the classic Android-to-iPhone move — your cloud backup can't follow you. The official option is Move to iOS (factory reset, setup window only); the practical alternative is a desktop transfer tool that moves chats directly between the phones. We compare both in our [Android to iPhone transfer guide](/guides/how-to-transfer-whatsapp-from-android-to-iphone). If your real question is restoring a **Google Drive backup onto an iPhone**, read that guide first — the short answer is it's not possible natively.

## Frequently Asked Questions

The four most common backup questions — what's included, how often backups run, whether they're encrypted, and whether a backup helps when switching platforms — are answered in the FAQ block above.
