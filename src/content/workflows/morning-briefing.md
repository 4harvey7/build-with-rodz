---
title: Morning Briefing Bot
summary: Every morning at 7am, get one Telegram message with today's weather, your Google Calendar meetings and a tip for the day, written by AI.
tags: [Telegram, Google Calendar, Gemini AI, Beginner]
file: /workflows/morning-briefing.json
image: /workflows/morning-briefing.png
setupTime: 1–2 hours
date: 2026-12-03
---

## How it works

1. **Every Day at 7am**: a timer starts the workflow.
2. **Get Weather**: grabs today's forecast from Open-Meteo (free, no key needed).
3. **Get Today's Meetings**: reads today's events from your Google Calendar.
4. **Combine Into One**: merges weather and meetings into one item, so you get one message, not five.
5. **AI Writes the Message**: Gemini turns it all into a short, friendly message.
6. **Send to My Phone**: sends it to you on Telegram.

## What you need

- **n8n**: [n8n Cloud](https://n8n.io) or self-hosted n8n (http://localhost:5678)
- A **Telegram** account
- A **Google** account with Google Calendar
- A **Gemini API key**: free from Google AI Studio

## Step 1: Get your 3 keys ready

1. **Telegram bot token**
   - Open Telegram, search **@BotFather**, send `/newbot`.
   - Give it a name (e.g. "My Morning Bot") and a username ending in `bot`.
   - BotFather sends you a long token like `123456:ABC...`. Copy it. **Treat it like a password.**
   - Open your new bot, press **Start**, then send it "hi". (A bot can't message you until you message it first.)
2. **Your Telegram chat ID**
   - Search **@userinfobot** in Telegram and press **Start**. It replies with your ID (a number). Copy it.
3. **Gemini API key (free)**
   - Go to [aistudio.google.com](https://aistudio.google.com), sign in, click **Get API key → Create API key**. Copy it.
4. **Google Calendar access**
   - There's **no API key** for Calendar. n8n connects with a "Sign in with Google" button.
   - **n8n Cloud:** nothing to prepare. You'll click the button in Step 3.
   - **Self-hosted n8n:** you first need your own Google login app (a Client ID and Client Secret). Follow [Connect Google Calendar on self-hosted n8n](#connect-google-calendar-on-self-hosted-n8n) below.

> Your keys go **inside n8n's credentials**, never into the workflow file. n8n stores them encrypted and does not include them when you export a workflow.

## Step 2: Import the workflow

1. Download the `.json` file with the button at the top of this page.
2. Open n8n and click **Create workflow** (top right, or the **+**).
3. Click the **⋯** menu (top right) → **Import from File** → pick `morning-briefing.json`.
4. You'll see 7 boxes. Some show a red ⚠ because they don't have your logins yet. That's normal.

## Step 3: Connect each box

Double-click a box to open it.

| Box | What to do |
|---|---|
| **Get Weather** | The URL has `latitude=14.5995&longitude=120.9842` (Manila, as an example). Change them to your city: search "*your city* latitude longitude". |
| **Get Today's Meetings** | Credential → **Create new** → **Sign in with Google**. On **n8n Cloud** that's it. On **self-hosted n8n**, follow [the steps below](#connect-google-calendar-on-self-hosted-n8n) first. |
| **Gemini** | Credential → **Create new** → paste your Gemini API key. If the model name shows an error, open the **Model** dropdown and pick any "flash" model. |
| **Send to My Phone** | Credential → **Create new** → paste your Telegram bot token. Then replace `PASTE_YOUR_CHAT_ID` with your chat ID. |

## Connect Google Calendar on self-hosted n8n

Skip this if you use n8n Cloud. This is the hardest part of the whole setup. Take your time; you only do it once.

**A. Copy the redirect URL from n8n**

1. In n8n, open **Get Today's Meetings** → Credential → **Create new**.
2. Copy the **OAuth Redirect URL** shown at the top (looks like `http://localhost:5678/rest/oauth2-credential/callback`). Keep this window open.

**B. Create a Google Cloud project**

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and sign in with the Google account that owns your calendar.
2. Click the project picker (top left) → **New Project** → name it `n8n` → **Create**. Make sure it's selected.

**C. Turn on the Calendar API**

1. Search **Google Calendar API** in the top search bar.
2. Click **Enable**.

**D. Set up the consent screen**

Google may call this **OAuth consent screen** or **Google Auth Platform**.

1. Click **Get started** (or **Configure**).
2. App name: `n8n`. Support email: your email.
3. Audience: **External**.
4. Contact email: your email. Agree and **Create**.
5. Go to **Audience** → **Test users** → **Add users** → add your own Gmail address.

**E. Create the Client ID and Secret**

1. Go to **Clients** (or **Credentials → Create credentials → OAuth client ID**).
2. Application type: **Web application**. Name: `n8n`.
3. Under **Authorized redirect URIs**, click **Add URI** and paste the redirect URL from part A.
4. Click **Create**. Copy the **Client ID** and **Client Secret**. **Treat the secret like a password.**

**F. Finish in n8n**

1. Back in the n8n credential window, paste the **Client ID** and **Client Secret**.
2. Click **Sign in with Google** and pick your account.
3. Google warns *"Google hasn't verified this app"*. That's normal: it's your own app. Click **Continue** (or **Advanced → Go to n8n**).
4. Allow access. n8n should show **Account connected**.

> **Stops working after 7 days?** While your Google app is in *Testing* mode, Google signs you out after a week. Either reconnect in n8n, or go to **Audience** in Google Cloud and click **Publish app** so it stays connected.

## Step 4: Test it

1. Add one fake event to today in Google Calendar (e.g. "Gym 6pm"), so the message has something in it.
2. Click **Execute workflow** at the bottom of the screen.
3. Each box should turn **green** one by one, and your phone should buzz.

## Step 5: Turn it on

Flip the switch at the top to **Active** (or **Publish**, in newer n8n versions). It now runs every day at 7am by itself.

On self-hosted n8n, your computer must be on and n8n running at 7am.

Want a different time? Open **Every Day at 7am** and change the hour.

## Troubleshooting

| Error | Fix |
|---|---|
| Telegram **"chat not found"** | You didn't press **Start** or send "hi" to your bot. |
| Calendar **"unauthorized"** | Redo the Google sign-in in the credential. |
| Google **"redirect_uri_mismatch"** | The redirect URL in Google Cloud doesn't exactly match n8n's. Copy it again from n8n and paste it into your OAuth client. |
| Google **"access blocked"** / **"access_denied"** | Add your Gmail as a **Test user** in Google Cloud (part D, step 5). |
| Gemini **"model not found"** | Pick another model in the **Model** dropdown. |
| Message says "No meetings today" | Correct if your calendar is empty. Add an event to test. |
