---
title: Morning Briefing Bot
summary: Every morning at 7am, get one Telegram message with today's weather, your Google Calendar meetings and a tip for the day, written by AI.
tags: [Telegram, Google Calendar, Gemini AI, Beginner]
file: /workflows/morning-briefing.json
image: /workflows/morning-briefing.png
setupTime: 1–2 hours
date: 2026-12-03
---

## What this bot does

Every morning at 7am, your phone gets **one message** like this:

> Good morning! It's Thursday, December 4 ☀️\
> Weather: partly cloudy, 25–31°C, 40% chance of rain. Bring an umbrella just in case.\
> Today: 10:00 AM - Team meeting, 6:00 PM - Gym\
> Tip: Do your hardest task before lunch 💪

You set it up once. After that, it runs by itself every day.

## See it working

A real message the bot sent me on Telegram:

![Telegram message from My Morning Bot with today's weather, two calendar events and a tip for the day](/workflows/morning-briefing-result.png)

## How it works (in plain words)

In n8n, a **workflow** is a chain of boxes. Each box does one job, then passes its result to the next box. This workflow has 7 boxes:

1. **Every Day at 7am**: an alarm clock. It starts everything.
2. **Get Weather**: checks today's weather (free, no account needed).
3. **Get Today's Meetings**: reads today's events from your Google Calendar.
4. **Combine Into One**: puts the weather and meetings together.
5. **AI Writes the Message**: turns it all into a short, friendly message.
6. **Gemini**: the AI "brain" that box 5 uses.
7. **Send to My Phone**: sends the message to you on Telegram.

## Words you'll see

| Word | What it means |
|---|---|
| **n8n** | The free tool that runs your workflows. Think of it as a robot that follows your instructions. |
| **Credential** | A saved login inside n8n, so a box can use your account (your Telegram bot, your Google Calendar). |
| **API key / token** | A long secret password that lets n8n use a service for you. **Never share it or post it online.** |
| **Chat ID** | Your Telegram "address" (a number), so the bot knows who to message. |

## Before you start

You need these 4 things. Tick them off:

- [ ] **n8n.** New to n8n? Use **[n8n Cloud](https://n8n.io)** (it has a free trial). It's the easiest option and skips the hardest step of this guide. Want it free on your own laptop instead? Follow my **[Install n8n guide](/guides/install-n8n)** first.
- [ ] **Telegram** on your phone.
- [ ] A **Google account** (the one with your calendar).
- [ ] **About 1 hour** with no rush.

> **Tip:** Keep a notepad open (Notepad on Windows, Notes on Mac). You'll copy 3 things during Step 1 and paste them later.

## Step 1: Collect your 3 secrets

You'll collect 3 things and paste them into your notepad.

### 1a. Make your Telegram bot (gives you a **bot token**)

1. Open **Telegram** on your phone or computer.
2. In the search bar, type **BotFather** and open it. (It has a blue check mark ✔. That's the real one.)
3. Tap **Start**.
4. Send this message: `/newbot`
5. BotFather asks for a **name**. Type anything, e.g. `My Morning Bot`.
6. BotFather asks for a **username**. It must end in `bot`, e.g. `rodz_morning_bot`. If it's taken, try another.
7. BotFather replies with a long code that looks like `123456789:AAH...`. **That's your bot token.** Copy it into your notepad.

✅ **You should have:** a bot token in your notepad.

### 1b. Say hi to your bot (important!)

A bot **can't message you first**. You have to message it once.

1. In BotFather's reply, tap the link to your bot (`t.me/your_bot_name`).
2. Tap **Start**.
3. Send it: `hi`

✅ **You should see:** your message in the chat with your bot. (The bot won't reply yet. That's normal.)

### 1c. Find your chat ID

1. In Telegram's search bar, type **userinfobot** and open it.
2. Tap **Start**.
3. It replies with your info. Copy the number next to **Id** (e.g. `987654321`) into your notepad.

✅ **You should have:** a bot token and a chat ID in your notepad.

### 1d. Get your free Gemini AI key

1. Go to **[aistudio.google.com](https://aistudio.google.com)** and sign in with Google.
2. Click **Get API key**.
3. Click **Create API key**.
4. Copy the key (starts with `AIza...`) into your notepad.

✅ **You should have:** 3 things in your notepad: bot token, chat ID, Gemini key.

> **What about Google Calendar?** It doesn't use a key. You'll just click **Sign in with Google** in Step 3.

## Step 2: Put the workflow into n8n

1. Click the **Download workflow (.json)** button at the top of this page. A file called `morning-briefing.json` saves to your Downloads folder.
2. Open **n8n**.
3. Click **Build a workflow** (or the **+** at the top left). You get an empty page.
4. Click the **⋯** (three dots) next to the workflow name at the top.
5. Click **Import JSON**. (In older n8n versions it's called **Import from File**.)
6. Pick `morning-briefing.json` from your Downloads folder.

✅ **You should see:** 7 boxes connected by lines, like the picture at the top of this page. Some boxes have a **red ⚠ warning**. That's normal: they're waiting for your logins. You'll fix them next.

## Step 3: Connect each box

**How to open a box:** double-click it. **How to close it:** click outside it, or press `Esc`.

### Box 1: Get Weather (change the city)

The weather is set to **Manila** as an example. To use your city:

1. Search Google for **"your city latitude longitude"**, e.g. "Cebu latitude longitude". You'll get two numbers like `10.3157, 123.8854`.
2. Double-click **Get Weather**.
3. In the **URL** box, find `latitude=14.5995` and change the number to your first number.
4. Find `longitude=120.9842` and change it to your second number.
5. Close the box.

✅ Leave everything else in the URL exactly as it is.

### Box 2: Gemini (paste your AI key)

1. Double-click **Gemini** (the round box with the **G**, under the others).
2. Next to **Credential**, click the dropdown → **Create new credential**.
3. Paste your **Gemini key** from your notepad.
4. Click **Save**, then close the window.

✅ **You should see:** a green "Connection tested successfully" message, and the ⚠ on the Gemini box is gone.

### Box 3: Send to My Phone (paste your bot token and chat ID)

1. Double-click **Send to My Phone**.
2. Next to **Credential**, click the dropdown → **Create new credential**.
3. Paste your **bot token** into **Access Token**. Click **Save**, then close that small window.
4. Find the **Chat ID** field. It says `PASTE_YOUR_CHAT_ID`. Delete that text and paste your **chat ID** number.
5. Close the box.

✅ The ⚠ on **Send to My Phone** is gone.

### Box 4: Get Today's Meetings (sign in to Google)

1. Double-click **Get Today's Meetings**.
2. Next to **Credential**, click the dropdown → **Create new credential**.
3. **On n8n Cloud:** click **Sign in with Google**, pick your account, click **Allow**. Done! ✅
4. **On self-hosted n8n:** you'll see empty **Client ID** and **Client Secret** boxes. Google needs some extra setup first. Follow **[Google Calendar on self-hosted n8n](#google-calendar-on-self-hosted-n8n)** at the bottom of this page, then come back here.

✅ **You should see:** "Account connected", and no red ⚠ on any box.

## Step 4: Test it

1. Open Google Calendar and add a test event for **today**, e.g. "Gym 6pm". (This gives the message something to show.)
2. Back in n8n, click **Execute workflow** (or **Execute**) at the bottom of the screen.
3. Watch the boxes. Each turns **green ✓**, one after another.

✅ **You should see:** your phone buzz with your morning message! 🎉

**A box turned red?** Click it to read the error, then check the [Problems & fixes](#problems--fixes) table below.

## Step 5: Turn it on

So far it only runs when you click the button. To make it run **every morning by itself**:

1. Click **Publish** at the top right. (In older n8n versions it's a switch called **Active**: turn it on.)
2. That's it. It will message you every day at 7am.

**Want a different time?** Double-click **Every Day at 7am** and change the hour.

> **Self-hosted users:** n8n can only send the message if your computer is **on** and n8n is **running** at 7am. n8n Cloud runs 24/7, so you don't have to worry about this.

## Problems & fixes

| What you see | What to do |
|---|---|
| Telegram: **"chat not found"** | You didn't message your bot. Do [Step 1b](#1b-say-hi-to-your-bot-important) again. |
| Telegram: **"unauthorized"** | The bot token is wrong. Copy it again from BotFather and paste it into the credential. |
| Gemini: **"model not found"** | Double-click **Gemini**, open the **Model** dropdown, pick any model with **flash** in its name. |
| Calendar: **"unauthorized"** | Open the Google credential and click **Sign in with Google** again. |
| Message says **"No meetings today"** | That's correct if your calendar is empty today. Add a test event. |
| Weather is for the wrong city | Redo [Box 1](#box-1-get-weather-change-the-city) with your city's numbers. |
| No message at 7am | Check that you clicked **Publish** (Step 5). On self-hosted, your computer and n8n must be on. |

## Google Calendar on self-hosted n8n

**Using n8n Cloud? Skip this whole section.** This is only for people who run n8n on their own computer.

On self-hosted n8n, Google makes you create your own small "login app" first. It's a lot of clicking, but you only do it once. Take it slow.

### Part 1: Copy a link from n8n

1. In n8n, open **Get Today's Meetings** → **Create new credential**.
2. At the top you'll see **OAuth Redirect URL**, a link like `http://localhost:5678/rest/oauth2-credential/callback`.
3. Click it to copy it. Paste it into your notepad.
4. **Leave this n8n window open.** You'll come back to it.

### Part 2: Create a Google Cloud project

1. Go to **[console.cloud.google.com](https://console.cloud.google.com)** and sign in with the **same Google account as your calendar**.
2. If asked, agree to the terms.
3. At the top left, click the **project picker** (it may say "Select a project").
4. Click **New Project**. Name it `n8n`. Click **Create**.
5. Wait a few seconds, then make sure **n8n** is selected in the project picker.

### Part 3: Turn on Google Calendar

1. In the search bar at the top, type **Google Calendar API** and click it.
2. Click the blue **Enable** button.

### Part 4: Set up the sign-in screen

Google may call this **OAuth consent screen** or **Google Auth Platform**. It's the screen you'll see when you sign in.

1. In the left menu, open **OAuth consent screen** (or search for it). Click **Get started**.
2. **App name:** `n8n`. **User support email:** pick your email. Click **Next**.
3. **Audience:** choose **External**. Click **Next**.
4. **Contact email:** type your email. Click **Next**.
5. Tick the box to agree, then click **Create**.
6. In the left menu, click **Audience**. Under **Test users**, click **Add users**, type **your own Gmail address**, and click **Save**.

### Part 5: Get your Client ID and Client Secret

1. In the left menu, click **Clients** (or go to **Credentials → Create credentials → OAuth client ID**).
2. Click **Create client**.
3. **Application type:** choose **Web application**. **Name:** `n8n`.
4. Under **Authorized redirect URIs**, click **Add URI** and paste the link from Part 1.
5. Click **Create**.
6. A box shows your **Client ID** and **Client Secret**. Copy both into your notepad. **The secret is a password. Don't share it.**

### Part 6: Finish in n8n

1. Go back to the n8n window from Part 1.
2. Paste the **Client ID** and **Client Secret**.
3. Click **Sign in with Google** and pick your account.
4. Google shows a scary warning: *"Google hasn't verified this app."* **That's OK.** It's your own app. Click **Continue** (or **Advanced** → **Go to n8n**).
5. Click **Allow** / **Continue**.

✅ **You should see:** "Account connected". Go back to [Step 4](#step-4-test-it) and test it!

### Google problems & fixes

| What you see | What to do |
|---|---|
| **"redirect_uri_mismatch"** | The link in Google doesn't match n8n's exactly. Copy it again from n8n (Part 1) and paste it into your Google client (Part 5, step 4). |
| **"Access blocked"** or **"access_denied"** | You forgot to add yourself as a test user. Redo Part 4, step 6. |
| **It worked, but stopped after a week** | Google signs you out every 7 days while your app is in "Testing". Either sign in again in n8n, or go to **Audience** in Google Cloud and click **Publish app** so it stays connected. |
