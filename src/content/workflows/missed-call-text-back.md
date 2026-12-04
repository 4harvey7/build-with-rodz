---
title: Missed-Call Text-Back + AI Lead Catcher
summary: When you miss a business call, the caller gets a text within seconds. When they reply, AI works out what they need, answers them, saves the lead to Google Sheets and alerts you on Telegram.
tags: [Twilio, Google Sheets, Gemini AI, Telegram, Intermediate]
file: /workflows/missed-call-text-back.json
image: /workflows/missed-call-text-back.jpg
setupTime: 1–2 hours
date: 2026-12-04
---

## What this bot does

Small businesses miss a lot of calls (about 44% of them, in Invoca's 2026 data on 70 million calls). Most missed callers don't wait for a callback. They call the next business on Google.

This bot stops that. When a customer calls and you can't pick up:

1. Their call rings **your real phone** for 20 seconds.
2. If you don't answer, they get a text within seconds:
   > Hi! This is Rodz Plumbing - sorry we missed your call. How can we help? Reply here and we'll get right back to you.
3. When they text back, **AI reads the message**, works out what they need and how urgent it is, and sends a friendly reply. It never quotes prices or promises a booking.
4. Every lead is saved to **Google Sheets**, and your phone gets a **Telegram** alert like this:
   > 💬 New lead (high) +15551234567\
   > Customer has a leaking pipe under the kitchen sink and wants someone today.\
   > They said: "pipe under my sink is leaking everywhere can someone come today"

**Good for:** plumbers, salons, clinics, repair shops, any business that answers its own phone.

## How it works (in plain words)

This workflow has **3 rows** of boxes. Each row starts when Twilio (your business phone number) sends n8n a message.

**Row 1: a call comes in**

1. **Incoming Call**: Twilio tells n8n someone is calling.
2. **Forward to Your Phone**: tells Twilio to ring your real phone for 20 seconds.

**Row 2: the call ends**

1. **Call Status**: Twilio tells n8n how the call ended.
2. **Ack Call Status**: says "got it" back to Twilio.
3. **Missed Call?**: stops here if you answered, or if the number was hidden.
4. **Log Missed Call**: adds a row to your Google Sheet.
5. **Text Caller Back**: sends the caller the "sorry we missed you" text.
6. **Tell Owner (Missed Call)**: sends you a Telegram alert.

**Row 3: the customer texts back**

1. **SMS Reply**: Twilio tells n8n a text came in.
2. **Ack SMS**: says "got it" back to Twilio.
3. **AI: Understand Message**: Gemini AI reads the text and writes a reply.
4. **Read AI Answer**: tidies up what the AI said.
5. **Log Lead**: adds the lead to your Google Sheet.
6. **Send AI Reply**: texts the AI's reply to the customer.
7. **Tell Owner (New Lead)**: sends you a Telegram alert with a summary.

## Words you'll see

| Word | What it means |
|---|---|
| **Twilio** | A company that rents you a phone number that software can control. This is your new business number. |
| **Webhook** | A web address n8n gives you. When Twilio "calls" that address, the workflow starts. |
| **Credential** | A saved login inside n8n, so a box can use your account. |
| **API key / token** | A long secret password that lets n8n use a service for you. **Never share it or post it online.** |
| **Chat ID** | Your Telegram "address" (a number), so the bot knows who to message. |

## Before you start

- [ ] **n8n Cloud** (recommended). Twilio has to reach your n8n over the internet, and n8n Cloud already has a public address. Self-hosted works too, but you need a tunnel: see [Self-hosted n8n: give it a public address](#self-hosted-n8n-give-it-a-public-address).
- [ ] A **Twilio account** with a phone number that can make calls **and** send texts. **This costs money** (a few dollars a month for the number, plus a small fee per call and text). A free trial works for testing.
- [ ] **Telegram** on your phone.
- [ ] A **Google account** for the sheet.
- [ ] **About 1–2 hours** with no rush.

> **Tip:** Keep a notepad open. You'll copy several things in Step 1 and paste them later.

## Step 1: Collect your secrets

### 1a. Telegram bot token, chat ID and Gemini key

These are the same as in the Morning Briefing Bot. Follow its steps, then come back:

- [Make your Telegram bot](/workflows/morning-briefing#1a-make-your-telegram-bot-gives-you-a-bot-token) → **bot token**
- [Say hi to your bot](/workflows/morning-briefing#1b-say-hi-to-your-bot-important) (don't skip this!)
- [Find your chat ID](/workflows/morning-briefing#1c-find-your-chat-id) → **chat ID**
- [Get your free Gemini AI key](/workflows/morning-briefing#1d-get-your-free-gemini-ai-key) → **Gemini key**

✅ **You should have:** bot token, chat ID and Gemini key in your notepad.

### 1b. Twilio number and keys

1. Sign up at **[twilio.com](https://www.twilio.com)**.
2. Buy a phone number: **Phone Numbers → Manage → Buy a number**. Tick **Voice** and **SMS**, pick one, and click **Buy**.
3. Copy the number into your notepad, in the `+` format (e.g. `+15557654321`).
4. Go back to the Twilio **Console** home page. Copy your **Account SID** and **Auth Token** into your notepad.

✅ **You should have:** your Twilio number, Account SID and Auth Token.

> **On a free trial?** Twilio only lets you call and text numbers you've verified (**Phone Numbers → Manage → Verified Caller IDs**). Add the phone you'll test with.

### 1c. Make your Google Sheet

1. Download the **[sheet template](/workflows/missed-call-text-back-sheet.csv)**.
2. Go to **[sheets.new](https://sheets.new)** to make a new sheet.
3. **File → Import → Upload**, pick the template, choose **Replace current sheet**, and click **Import data**.
4. At the bottom, right-click the tab name → **Rename** → type `Leads` exactly.
5. Look at the address bar. The sheet ID is the long code between `/d/` and `/edit`:
   `docs.google.com/spreadsheets/d/`**`1AbC...xyz`**`/edit`
   Copy it into your notepad.

✅ **You should see:** a tab called **Leads** with 8 column names in row 1, starting with `time` and `phone`.

## Step 2: Put the workflow into n8n

1. Click the **Download workflow (.json)** button at the top of this page.
2. In n8n, click **Build a workflow** (or **+**).
3. Click **⋯** next to the workflow name → **Import JSON** (older versions: **Import from File**).
4. Pick `missed-call-text-back.json`.

✅ **You should see:** 3 rows of boxes and a yellow **Setup** note. Some boxes have a **red ⚠**. That's normal: they're waiting for your logins.

## Step 3: Connect each box

**Open a box:** double-click it. **Close it:** press `Esc`.

### Forward to Your Phone (your real number and n8n address)

1. Double-click **Forward to Your Phone**.
2. In **Response Body**, find `+15550000000` and replace it with **your real mobile number**, in `+` format.
3. In the same text, find `YOUR-N8N-DOMAIN` and replace it with your n8n address, without `https://`. On n8n Cloud it looks like `yourname.app.n8n.cloud`.

✅ It should look like: `action="https://yourname.app.n8n.cloud/webhook/missed-call-status">+15551112222<`

### Your business name (2 boxes)

1. Double-click **Text Caller Back**. In **Message**, replace `[Your Business]` with your business name.
2. Double-click **AI: Understand Message**. In **JSON Body**, replace `[Your Business]` with your business name.

### Twilio (2 boxes)

1. Double-click **Text Caller Back**.
2. **Credential** → **Create new credential**. Paste your **Account SID** and **Auth Token**. Click **Save**.
3. Double-click **Send AI Reply** and pick the same Twilio credential from the dropdown.

### Gemini (AI: Understand Message)

This box talks to Gemini directly, so its login looks a little different.

1. Double-click **AI: Understand Message**.
2. Next to **Header Auth**, click the dropdown → **Create new credential**.
3. **Name:** `Authorization`
4. **Value:** `Bearer ` followed by your Gemini key, e.g. `Bearer AIzaSy...`. Keep the space after `Bearer`.
5. Click **Save**.

### Google Sheets (2 boxes)

1. Double-click **Log Missed Call**.
2. **Credential** → **Create new credential**.
   - **n8n Cloud:** click **Sign in with Google** and click **Allow**.
   - **Self-hosted:** follow [Google on self-hosted n8n](/workflows/morning-briefing#google-calendar-on-self-hosted-n8n), but in Part 3 enable **Google Sheets API** and **Google Drive API** instead of Google Calendar.
3. In **Document**, delete `PASTE_YOUR_GOOGLE_SHEET_ID` and paste your **sheet ID**.
4. Do the same in **Log Lead**: pick the Google credential and paste the sheet ID.

### Telegram (2 boxes)

1. Double-click **Tell Owner (Missed Call)**.
2. **Credential** → **Create new credential**. Paste your **bot token** into **Access Token**. Click **Save**.
3. In **Chat ID**, delete `PASTE_YOUR_TELEGRAM_CHAT_ID` and paste your **chat ID**.
4. Do the same in **Tell Owner (New Lead)**: pick the Telegram credential and paste the chat ID.

✅ **You should see:** no red ⚠ on any box.

## Step 4: Turn it on

Unlike most workflows, this one **can't be tested with the Execute button**: it needs real calls from Twilio. So you publish it first.

1. Click **Publish** at the top right (older versions: the **Active** switch).
2. Double-click **Incoming Call**. Click the **Production URL** tab and copy the address. Paste it into your notepad.
3. Do the same for **SMS Reply**.

## Step 5: Point Twilio at n8n

1. In Twilio, open **Phone Numbers → Manage → Active numbers** and click your number.
2. Under **Voice Configuration**, **A call comes in**: choose **Webhook**, paste the **Incoming Call** address, and set **HTTP** to **HTTP POST**.
3. Under **Messaging Configuration**, **A message comes in**: choose **Webhook**, paste the **SMS Reply** address, and set **HTTP POST**.
4. Click **Save configuration** at the bottom.

## Step 6: Test it

Use a **different phone** from the one the call forwards to (borrow a friend's).

1. Call your **Twilio number**. Your real phone should ring. **Don't answer.**
2. After about 20 seconds the call ends. Within seconds, the other phone gets the "sorry we missed your call" text, and you get a Telegram alert.
3. From the other phone, reply with something like `my sink is leaking, can someone come today?`
4. A few seconds later, the other phone gets a friendly AI reply, a new row appears in your sheet, and you get a Telegram alert with the summary.

✅ **You should see:** two rows in your **Leads** sheet and two Telegram alerts. 🎉

**Something didn't happen?** In n8n, click **Executions** at the top to see each run. A red one shows which box failed and why.

## Problems & fixes

| What you see | What to do |
|---|---|
| Caller hears **"an application error has occurred"** | The workflow isn't published, or the Twilio webhook address is wrong. Redo Steps 4 and 5. Use the **Production URL**, not the Test URL. |
| Your phone never rings | Check your number in **Forward to Your Phone**. It must start with `+` and the country code. On a trial, it must be a verified number. |
| Phone rings, but **no text** after a missed call | Check `YOUR-N8N-DOMAIN` in **Forward to Your Phone**. Then open **Executions** and see which box failed. |
| No text when the caller **hid their number** | That's on purpose: there's no number to text back. |
| Twilio error **21608** or "unverified" | You're on a trial. Verify the other phone's number in Twilio, or upgrade your account. |
| Twilio error **30034** (US numbers) | US carriers need your number registered for **A2P 10DLC** before texts go through. Register it in Twilio under **Messaging → Regulatory Compliance**. Other countries may have their own rules. |
| AI box: **401 / unauthorized** | Your Gemini credential value must start with `Bearer ` (with a space), then the key. |
| AI box: **429 / too many requests** | You hit Gemini's free limit. Wait a minute and try again. |
| Sheets: **"Sheet with name Leads not found"** | Rename the tab at the bottom of your sheet to exactly `Leads`. |
| Telegram: **"chat not found"** | You didn't message your bot first. [Say hi to it](/workflows/morning-briefing#1b-say-hi-to-your-bot-important). |

## Good to know

- **The AI answers every text.** If a customer starts a long chat, take over from your phone.
- **Calls you answer** are not texted or logged. Only missed ones are.
- **Times in the sheet** use your n8n server's clock, which may be a different time zone from yours.

## Self-hosted n8n: give it a public address

**Using n8n Cloud? Skip this.** Twilio lives on the internet, so it can't reach `localhost` on your laptop. You need a **tunnel**: a free tool that gives your n8n a public `https://` address.

1. Install **[cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)**.
2. With n8n running, open a terminal and run:
   ```
   cloudflared tunnel --url http://localhost:5678
   ```
3. It prints an address like `https://random-words.trycloudflare.com`. That's your public n8n address.
4. Stop n8n and start it again with that address set as `WEBHOOK_URL`, so its webhook addresses use it:
   - **Windows (PowerShell):** `$env:WEBHOOK_URL="https://random-words.trycloudflare.com/"; n8n start`
   - **Mac / Linux:** `WEBHOOK_URL=https://random-words.trycloudflare.com/ n8n start`
5. Use `random-words.trycloudflare.com` as `YOUR-N8N-DOMAIN` in Step 3.

> **Heads up:** the free tunnel address **changes every time** you restart cloudflared. When it does, update `WEBHOOK_URL`, **Forward to Your Phone** and both Twilio webhooks. Your computer and n8n must stay on for the bot to work. For a business, n8n Cloud is much less hassle.
