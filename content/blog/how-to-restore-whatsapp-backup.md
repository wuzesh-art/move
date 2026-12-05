---
title: "How to Restore WhatsApp Backup on Android and iPhone (2026 Guide)"
description: "Restore WhatsApp from Google Drive, iCloud, or a local backup — step by step for Android and iPhone, plus what to do when the restore prompt never appears."
date: "2026-12-02"
keywords: ["how to restore whatsapp backup", "restore whatsapp backup", "whatsapp backup restore android", "whatsapp backup restore iphone"]
faqs:
  - q: "How do I restore my WhatsApp backup from Google Drive?"
    a: "Reinstall WhatsApp, verify the same phone number, tap Restore when prompted, and select the Google account that owns the backup. The restore prompt only appears if a backup exists for that number and account."
  - q: "Why does WhatsApp say no backup found?"
    a: "Almost always one of three causes: you're signed into the wrong Google account (Android) or wrong Apple ID (iPhone), the backup was made under a different phone number, or no backup was ever created on the old phone."
  - q: "Can I restore WhatsApp to an already-set-up iPhone?"
    a: "Yes for iCloud backups — deleting and reinstalling WhatsApp triggers the restore prompt without resetting the phone. Cross-platform restores (Android backup to iPhone) need a transfer tool instead."
  - q: "Will restoring a backup recover messages I deleted before the backup was made?"
    a: "No. A backup only contains what existed when it was created. Deletions made before the backup are gone from the backup too — see our guide on recovering deleted messages for what is and isn't possible."
---

**TL;DR:** On Android, restore from Google Drive by reinstalling WhatsApp and tapping **Restore** during number verification — or fall back to a local backup file. On iPhone, restore from iCloud the same way (reinstall, verify, restore). The golden rule: same phone number, same Google account / Apple ID, and don't create a new backup before restoring the old one.

## What "Restoring a Backup" Actually Does

A WhatsApp backup is a snapshot of your chats taken at a specific moment. Restoring means loading that snapshot into a fresh WhatsApp installation. It never merges with what's currently on the phone — it **replaces** it. That's why the restore prompt only shows up right after a fresh install, before WhatsApp has anything to lose.

## Restore on Android (Google Drive Backup)

This is the standard path when you're reinstalling WhatsApp or setting up a new Android phone:

1. Make sure the backup exists: on the old phone, WhatsApp → **Settings → Chats → Chat backup** shows the last backup time and which Google account it uses.
2. Install WhatsApp and open it.
3. Verify your **same phone number**.
4. When asked, tap **Restore** and pick the correct Google account if prompted.
5. Wait for the restore, then enter your name and finish setup.

**Check before you start:** the phone must be signed into the Google account that owns the backup, and you need the same number — backups are tied to the number, not the Google account alone.

## Restore on Android (Local Backup, No Drive)

Android always keeps local backup copies on the phone itself (usually the last 7 days). If Google Drive restore isn't an option — say, no Wi-Fi, or the Drive backup is newer than you want:

1. Use a file manager to find `WhatsApp/Databases` (on the internal storage; on newer Androids it may be under `Android/media/com.whatsapp/WhatsApp/Databases`).
2. You'll see files like `msgstore-2026-11-28.1.db.crypt15`. Rename the one you want to restore to simply `msgstore.db.crypt15`.
3. Reinstall WhatsApp, verify your number, and tap **Restore** when prompted.

This is also the trick to restore an **older** backup than the current Drive one — the local copies hold up to a week of history.

## Restore on iPhone (iCloud Backup)

1. Confirm the backup exists: WhatsApp → **Settings → Chats → Chat Backup** (or iPhone Settings → [your name] → iCloud → WhatsApp toggled on).
2. Delete WhatsApp and reinstall it from the App Store. (You don't need to erase the iPhone — reinstalling the app is enough.)
3. Verify your **same number** and Apple ID.
4. Tap **Restore Chat History** when prompted.

No restore prompt? The usual causes: the iPhone's iCloud account differs from the backup's, iCloud Drive is off, or the backup was made under a different number.

## Restoring Across Platforms: Android Backup → iPhone (or Reverse)

You can't. An Android Google Drive backup will never restore onto an iPhone, and an iCloud backup will never restore onto Android — the formats and storage systems are incompatible. The official bridge is Move to iOS (Android→iPhone, factory reset required, setup window only). If that window has closed or you want to skip the reset, a desktop transfer tool is the practical route — see our [Android to iPhone transfer guide](/guides/how-to-transfer-whatsapp-from-android-to-iphone) for the path comparison.

## When the Restore Prompt Never Appears

Work through this in order:

1. **Wrong account.** Android: check which Google account the backup lives under (drive.google.com → Backups). iPhone: check the Apple ID with iCloud Drive on.
2. **Wrong number.** The backup is keyed to the phone number. A new SIM with a new number = no backup found, even on the same Google account.
3. **Backup overwritten.** A new phone that already backed up under the same account may have replaced the old snapshot. Local copies on the old phone may still exist (see local backup section).
4. **Corrupted or partial backup.** Retry on stable Wi-Fi; very large backups sometimes time out and need a second attempt.

## Restore vs. Recover: Know the Difference

Restoring works from a backup that **already exists**. If your real problem is "I deleted messages and I never had a backup," that's a different — and harder — situation. Read our [honest guide to recovering deleted WhatsApp messages without a backup](/guides/recover-deleted-whatsapp-messages-without-backup) before paying anyone for "recovery" software.

## Frequently Asked Questions

The FAQ block above answers the four restore questions we see most — including the "no backup found" causes and whether a restore can bring back deleted messages (it can't, if the deletion predates the backup).
