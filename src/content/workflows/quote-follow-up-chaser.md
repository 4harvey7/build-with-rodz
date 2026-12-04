---
title: Quote Follow-up Chaser
summary: Every weekday at 9am, AI writes and sends a friendly follow-up email to customers who haven't answered your quote, then tells you on Telegram who it chased.
tags: [Gmail, Google Sheets, Gemini AI, Telegram, Beginner]
file: /workflows/quote-follow-up-chaser.json
image: /workflows/quote-follow-up-chaser.png
setupTime: 1 hour
date: 2026-12-04
---

## What this bot does

You send a quote, the customer goes quiet, and you're too busy to chase them. Lots of quotes are lost not because of the price, but because nobody followed up.

This bot follows up for you. You list your quotes in a Google Sheet. Every weekday at 9am, it checks the sheet and emails anyone who hasn't answered:

| Follow-up | When | Tone |
|---|---|---|
| 1 | 2 days after the quote | A light check-in |
| 2 | 5 days after | "Any questions? Happy to adjust." |
| 3 | 10 days after | A polite last note: "we'll close the file for now" |

Each email is written by AI, so it uses the customer's name, the job and the price. It never emails the same person two days in a row. Change a quote's status to `won`, `lost` or `replied` and the chasing stops at once.

**Good for:** contractors, designers, agencies, caterers, event suppliers, anyone who sends quotes.

## See it working

The customer gets an email like this (written by AI, sent from your Gmail):

![A follow-up email about a $1,200 kitchen repaint quote, asking if the customer had a chance to review it](/workflows/quote-follow-up-chaser-email.png)

And you get a Telegram summary of who was chased:

![Two Telegram messages from Quote Follow Up Bot, each saying "Sent 1 quote follow-up(s) today" with the customer's name and "follow-up 1"](/workflows/quote-follow-up-chaser-telegram.png)

## How it works (in plain words)

This workflow has 12 boxes:

1. **Weekdays 9am**: an alarm clock. It starts everything, Monday to Friday.
2. **Config**: your name and business name, used to sign the emails.
3. **Read Quotes**: reads every row of your quotes sheet.
4. **Pick Quotes to Chase**: keeps only the quotes that are due a follow-up today.
5. **AI: Write Follow-up**: writes a short, friendly email for each one.
6. **Gemini Chat Model**: the AI "brain" that box 5 uses.
7. **Read AI Email**: pulls out the email's subject and text.
8. **Send Follow-up**: sends the email from your Gmail.
9. **Mark Followed Up**: notes which follow-up was sent, and when.
10. **Save Progress**: writes that back to your sheet.
11. **Daily Summary**: makes a short list of who was chased.
12. **Tell Owner**: sends you that list on Telegram.

## Before you start

- [ ] **n8n.** New to n8n? Use **[n8n Cloud](https://n8n.io)**. Want it free on your laptop? Follow my **[Install n8n guide](/guides/install-n8n)** first.
- [ ] A **Google account** with Gmail. The emails are sent from it.
- [ ] **Telegram** on your phone.
- [ ] **About 1 hour.**

## Step 1: Collect your secrets

The Telegram and Gemini parts are the same as in the Morning Briefing Bot. Follow its steps, then come back:

- [Make your Telegram bot](/workflows/morning-briefing#1a-make-your-telegram-bot-gives-you-a-bot-token) → **bot token**
- [Say hi to your bot](/workflows/morning-briefing#1b-say-hi-to-your-bot-important) (don't skip this!)
- [Find your chat ID](/workflows/morning-briefing#1c-find-your-chat-id) → **chat ID**
- [Get your free Gemini AI key](/workflows/morning-briefing#1d-get-your-free-gemini-ai-key) → **Gemini key**

✅ **You should have:** bot token, chat ID and Gemini key in your notepad.

## Step 2: Make your quotes sheet

1. Download the **[sheet template](/workflows/quote-follow-up-chaser-sheet.csv)**.
2. Go to **[sheets.new](https://sheets.new)** to make a new sheet.
3. **File → Import → Upload**, pick the template, choose **Replace current sheet**, and click **Import data**.
4. At the bottom, right-click the tab name → **Rename** → type `Quotes` exactly.
5. Look at the address bar. The sheet ID is the long code between `/d/` and `/edit`:
   `docs.google.com/spreadsheets/d/`**`1AbC...xyz`**`/edit`
   Copy it into your notepad.

The sheet has one example row. Here's what each column means:

| Column | What to put |
|---|---|
| **quote_id** | Any unique code, e.g. `Q-1001`. **Every row needs a different one.** |
| **customer_name** | The customer's name. The email greets them with it. |
| **email** | Where to send the follow-ups. |
| **service** | What the quote is for, e.g. `Kitchen repaint`. |
| **amount** | The price, e.g. `$1,200`. |
| **sent_date** | The day you sent the quote, like `2026-12-01` (year-month-day). |
| **status** | `sent` while you're waiting. Change it to `won`, `lost` or `replied` to stop the chasing. |
| **followups_sent** | Start at `0`. The bot counts up for you. |
| **last_followup** | Leave empty. The bot fills it in. |

> **Before testing:** change the example row's **email** to **your own** address, so the test email comes to you, not a stranger.

## Step 3: Put the workflow into n8n

1. Click the **Download workflow (.json)** button at the top of this page.
2. In n8n, click **Build a workflow** (or **+**).
3. Click **⋯** next to the workflow name → **Import JSON** (older versions: **Import from File**).
4. Pick `quote-follow-up-chaser.json`.

✅ **You should see:** 12 boxes and a yellow **Setup** note. Some boxes have a **red ⚠**. That's normal.

## Step 4: Connect each box

**Open a box:** double-click it. **Close it:** press `Esc`.

### Config (your name)

1. Double-click **Config**.
2. Change `Your Name` to your name, and `Your Business` to your business name.

### Google Sheets (2 boxes)

1. Double-click **Read Quotes**.
2. **Credential** → **Create new credential**.
   - **n8n Cloud:** click **Sign in with Google** and click **Allow**.
   - **Self-hosted:** follow [Google on self-hosted n8n](/workflows/morning-briefing#google-calendar-on-self-hosted-n8n), but in Part 3 enable **Google Sheets API**, **Google Drive API** and **Gmail API**.
3. In **Document**, delete `PASTE_YOUR_GOOGLE_SHEET_ID` and paste your **sheet ID**.
4. Do the same in **Save Progress**: pick the Google credential and paste the sheet ID.

### Gmail (Send Follow-up)

1. Double-click **Send Follow-up**.
2. **Credential** → **Create new credential** → **Sign in with Google**, the same way as Sheets. Pick the Gmail account you want the emails sent from.

### Gemini Chat Model (your AI key)

1. Double-click **Gemini Chat Model** (the round box under the others).
2. **Credential** → **Create new credential**. Paste your **Gemini key**. Click **Save**.

### Tell Owner (Telegram)

1. Double-click **Tell Owner**.
2. **Credential** → **Create new credential**. Paste your **bot token** into **Access Token**. Click **Save**.
3. In **Chat ID**, delete `PASTE_YOUR_TELEGRAM_CHAT_ID` and paste your **chat ID**.

✅ **You should see:** no red ⚠ on any box.

## Step 5: Test it

The example quote was sent on `2026-12-01`, so it's already due for follow-up 1.

1. Check the example row's **email** is **your own** address (see Step 2).
2. Click **Execute workflow** at the bottom of the screen.
3. Watch the boxes turn **green ✓**.

✅ **You should see:**
- A follow-up email in your inbox.
- A Telegram message: `📨 Sent 1 quote follow-up(s) today`.
- In your sheet, **followups_sent** is now `1` and **last_followup** is today's date.

> **Nothing happened, and the boxes stopped after "Pick Quotes to Chase"?** That means no quote was due today, which is correct. Check that **status** is `sent` and **sent_date** is at least 2 days ago.

## Step 6: Turn it on

1. Click **Publish** at the top right (older versions: the **Active** switch).
2. It now runs every weekday at 9am.

**Daily use:** each time you send a quote, add a row with status `sent` and `followups_sent` = `0`. When the customer answers, change their status to `replied`, `won` or `lost`.

> **Self-hosted users:** n8n can only send emails if your computer is **on** and n8n is **running** at 9am.

## Problems & fixes

| What you see | What to do |
|---|---|
| Sheets: **"Sheet with name Quotes not found"** | Rename the tab at the bottom of your sheet to exactly `Quotes`. |
| Same person emailed again the next day | It won't: it waits at least 2 days. If it happened, check that the **quote_id** column has a different code on every row. |
| Email signed **"Your Name, Your Business"** | You didn't fill in **Config**. Do [Config](#config-your-name) again. |
| A quote is never chased | Its **status** must be exactly `sent`, and **sent_date** must be a real date like `2026-12-01`. |
| Gemini: **"model not found"** | Double-click **Gemini Chat Model**, open **Model**, pick any model with **flash** in its name. |
| Read AI Email: **"Unexpected token"** | The AI sent back something odd. Click **Execute workflow** again. |
| Telegram: **"chat not found"** | You didn't message your bot first. [Say hi to it](/workflows/morning-briefing#1b-say-hi-to-your-bot-important). |

## Good to know

- **It doesn't read your inbox.** When a customer replies, set their status to `replied` yourself, or they'll get the next follow-up.
- After follow-up 3, the bot sets the status to `no response` and stops.
- No quotes due today? No emails and no Telegram message. That's normal.
