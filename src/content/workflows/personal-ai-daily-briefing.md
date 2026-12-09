---
title: Personal AI Daily Briefing
summary: Every morning at 7am, get one email with your important emails, today's calendar, the weather, news on topics you care about, and your top 3 things to focus on, written by AI.
tags: [Gmail, Google Calendar, Gemini AI, NewsData, Intermediate]
file: /workflows/personal-ai-daily-briefing.json
image: /workflows/personal-ai-daily-briefing.png
setupTime: 1–2 hours
date: 2026-12-09
---

## What this bot does

Every morning at 7am, you get **one email** in your inbox called **"Your Daily Briefing"**. It has 10 short sections:

1. Good morning
2. Important emails (it skips ads, newsletters and spam)
3. Today's calendar
4. Weather forecast
5. Technology news
6. Cybersecurity news
7. Philippines and world news
8. Business news
9. AI and automation news
10. Top 3 things to focus on today

You set it up once. After that, it runs by itself every day.

## See it working

A real briefing the bot sent me:

![Daily briefing email with a good morning message and an important job opportunity email](/workflows/personal-ai-daily-briefing-email.png)

And the best part, at the bottom:

![Top 3 things to focus on today: weather preparedness, Windows security updates and a job application](/workflows/personal-ai-daily-briefing-focus.png)

## How it works (in plain words)

In n8n, a **workflow** is a chain of boxes. Each box does one job, then passes its result to the next box. This workflow has 13 boxes:

1. **Trigger - Daily at 7 AM**: an alarm clock. It starts everything.
2. **Gmail - Get Latest Emails**: reads your 10 newest emails.
3. **Code - Normalize Emails**: keeps only the sender, subject and a short preview.
4. **Google Calendar - Get Today's Events**: reads today's events from your calendar.
5. **Code - Normalize Calendar Events**: keeps only the title, time and place.
6. **Open-Meteo - Get Weather**: checks today's weather (free, no account needed).
7. **Code - Build News Queries**: the list of news topics you want.
8. **NewsData - Fetch Articles**: gets the latest 5 articles for each topic.
9. **Code - Prepare Briefing Data**: puts everything together and removes duplicate news.
10. **AI - Generate Daily Briefing**: writes your briefing and picks your top 3 priorities.
11. **Gemini - Flash Lite Model**: the AI "brain" that box 10 uses.
12. **Code - Generate HTML Email**: turns the briefing into a nice-looking email.
13. **Gmail - Send Daily Briefing**: sends it to your inbox.

> **Is my email safe?** The AI is told to treat your emails and the news as plain information and to **never follow instructions inside them**. Nothing is stored. The briefing only goes to your own inbox.

## Words you'll see

| Word | What it means |
|---|---|
| **n8n** | The free tool that runs your workflows. Think of it as a robot that follows your instructions. |
| **Credential** | A saved login inside n8n, so a box can use your account (your Gmail, your Google Calendar). |
| **API key** | A long secret password that lets n8n use a service for you. **Never share it or post it online.** |

## Before you start

You need these 4 things. Tick them off:

- [ ] **n8n.** New to n8n? Use **[n8n Cloud](https://n8n.io)** (it has a free trial). It's the easiest option and skips the hardest step of this guide. Want it free on your own laptop instead? Follow my **[Install n8n guide](/guides/install-n8n)** first.
- [ ] A **Google account** (the one with your Gmail and calendar).
- [ ] A free **NewsData.io** account (you'll make it in Step 1).
- [ ] **About 1 hour** with no rush.

> **Tip:** Keep a notepad open (Notepad on Windows, Notes on Mac). You'll copy 2 keys during Step 1 and paste them later.

## Step 1: Collect your 2 keys

### 1a. Get your free Gemini AI key

1. Go to **[aistudio.google.com](https://aistudio.google.com)** and sign in with Google.
2. Click **Get API key**.
3. Click **Create API key**.
4. Copy the key (starts with `AIza...`) into your notepad.

### 1b. Get your free NewsData key

1. Go to **[newsdata.io](https://newsdata.io)** and click **Sign up**. The free plan is enough.
2. After you sign in, open your **Dashboard**.
3. Copy your **API key** into your notepad.

✅ **You should have:** 2 keys in your notepad: Gemini and NewsData.

> **What about Gmail and Google Calendar?** They don't use a key. You'll just click **Sign in with Google** in Step 3.

## Step 2: Put the workflow into n8n

1. Click the **Download workflow (.json)** button at the top of this page. A file called `personal-ai-daily-briefing.json` saves to your Downloads folder.
2. Open **n8n**.
3. Click **Build a workflow** (or the **+** at the top left). You get an empty page.
4. Click the **⋯** (three dots) next to the workflow name at the top.
5. Click **Import JSON**. (In older n8n versions it's called **Import from File**.)
6. Pick `personal-ai-daily-briefing.json` from your Downloads folder.

✅ **You should see:** 13 boxes connected by lines, like the picture at the top of this page. Some boxes have a **red ⚠ warning**. That's normal: they're waiting for your logins. You'll fix them next.

## Step 3: Connect each box

**How to open a box:** double-click it. **How to close it:** click outside it, or press `Esc`.

### Box 1: Gmail - Get Latest Emails (sign in to Google)

1. Double-click **Gmail - Get Latest Emails**.
2. Next to **Credential**, click the dropdown → **Create new credential**.
3. **On n8n Cloud:** click **Sign in with Google**, pick your account, click **Allow**. Done! ✅
4. **On self-hosted n8n:** see [Google on self-hosted n8n](#google-on-self-hosted-n8n) at the bottom of this page first.

### Box 2: Gmail - Send Daily Briefing (your email address)

1. Double-click **Gmail - Send Daily Briefing**.
2. Next to **Credential**, pick the **Gmail account** you just made in Box 1.
3. Find the **To** field. It says `PASTE_YOUR_EMAIL`. Delete that text and type **your own email address**.
4. Close the box.

### Box 3: Google Calendar - Get Today's Events (sign in to Google)

1. Double-click **Google Calendar - Get Today's Events**.
2. Next to **Credential**, click the dropdown → **Create new credential** → **Sign in with Google**, same as Box 1.
3. The **Calendar** is set to `primary`. That's your main calendar, so you can leave it.

### Box 4: Gemini - Flash Lite Model (paste your AI key)

1. Double-click **Gemini - Flash Lite Model** (the round box with the **G**, under the others).
2. Next to **Credential**, click the dropdown → **Create new credential**.
3. Paste your **Gemini key** from your notepad.
4. Click **Save**, then close the window.
5. Open the **Model** dropdown and pick a model with **flash-lite** in its name. It's fast, and the free plan is enough.

### Box 5: NewsData - Fetch Articles (paste your news key)

1. Double-click **NewsData - Fetch Articles**.
2. Next to **Credential for Query Auth**, click the dropdown → **Create new credential**.
3. In **Name**, type exactly: `apikey`
4. In **Value**, paste your **NewsData key** from your notepad.
5. Click **Save**, then close the box.

✅ **You should see:** no red ⚠ on any box.

### Box 6: Open-Meteo - Get Weather (change the city)

The weather is set to **Cebu** as an example. To use your city:

1. Search Google for **"your city latitude longitude"**, e.g. "Davao latitude longitude". You'll get two numbers like `7.1907, 125.4553`.
2. Double-click **Open-Meteo - Get Weather**.
3. Find `"latitude": 10.3157` and change the number to your first number.
4. Find `"longitude": 123.8854` and change it to your second number.
5. Close the box.

> **Not in the Philippines?** The workflow uses Philippine time (`Asia/Manila`). Search for that text in **Open-Meteo - Get Weather**, **Google Calendar - Get Today's Events**, **NewsData - Fetch Articles** and **AI - Generate Daily Briefing**, and change it to your own time zone, e.g. `Asia/Singapore` or `America/New_York`.

## Step 4: Make it yours (optional)

**Change the news topics.** Double-click **Code - Build News Queries**. You'll see a list like this:

```js
{ category: "Technology", query: "technology" },
{ category: "Cybersecurity", query: "cybersecurity" },
```

Change the words in `query` to anything you care about, e.g. `"basketball"` or `"real estate"`. Keep the quotes and commas.

**Change what the AI focuses on.** Double-click **AI - Generate Daily Briefing**. The instructions are written in plain English. For example, the **TECHNOLOGY NEWS** part says it's for IT students. Change it to fit you.

> **Tip:** If you change a news topic, also change the matching section name in the AI instructions, so the email headings still make sense.

## Step 5: Test it

1. Open Google Calendar and add a test event for **today**, e.g. "Gym 6pm". (This gives the briefing something to show.)
2. Back in n8n, click **Execute workflow** (or **Execute**) at the bottom of the screen.
3. Watch the boxes. Each turns **green ✓**, one after another. The AI box takes a few seconds.

✅ **You should see:** a new email called **"Your Daily Briefing"** in your inbox! 🎉

**A box turned red?** Click it to read the error, then check the [Problems & fixes](#problems--fixes) table below.

## Step 6: Turn it on

So far it only runs when you click the button. To make it run **every morning by itself**:

1. Click **Publish** at the top right. (In older n8n versions it's a switch called **Active**: turn it on.)
2. That's it. It will email you every day at 7am.

**Want a different time?** Double-click **Trigger - Daily at 7 AM** and change the hour.

> **Self-hosted users:** n8n can only send the email if your computer is **on** and n8n is **running** at 7am. n8n Cloud runs 24/7, so you don't have to worry about this.

## Problems & fixes

| What you see | What to do |
|---|---|
| NewsData: **"Unauthorized"** or **"ApiKey invalid"** | Open the NewsData credential. **Name** must be exactly `apikey` and **Value** must be your key. |
| NewsData: **"rate limit"** | The free plan has a daily limit. Wait until tomorrow, or remove a topic in **Code - Build News Queries**. |
| Gemini: **"model not found"** | Double-click **Gemini - Flash Lite Model**, open the **Model** dropdown, pick any model with **flash** in its name. |
| Gmail or Calendar: **"unauthorized"** | Open the Google credential and click **Sign in with Google** again. |
| Gmail: **"Invalid To header"** | You didn't change `PASTE_YOUR_EMAIL` in **Gmail - Send Daily Briefing**. Redo [Box 2](#box-2-gmail---send-daily-briefing-your-email-address). |
| Briefing says **"No important emails"** | That's correct if your newest emails are ads or newsletters. The AI skips those on purpose. |
| Calendar says **"no scheduled events"** | That's correct if your calendar is empty today. Add a test event. |
| Weather is for the wrong city | Redo [Box 6](#box-6-open-meteo---get-weather-change-the-city) with your city's numbers. |
| No email at 7am | Check that you clicked **Publish** (Step 6). On self-hosted, your computer and n8n must be on. |

## Google on self-hosted n8n

**Using n8n Cloud? Skip this whole section.**

On self-hosted n8n, Google makes you create your own small "login app" first. Follow **[Google Calendar on self-hosted n8n](/workflows/morning-briefing#google-calendar-on-self-hosted-n8n)** from my Morning Briefing guide, with **2 changes**:

1. In **Part 3**, turn on **both** the **Google Calendar API** and the **Gmail API**. (Search for each one and click **Enable**.)
2. You get **one** Client ID and Client Secret. Paste the same pair into **both** credentials: the Gmail one and the Google Calendar one.

✅ **You should see:** "Account connected" on both. Go back to [Step 5](#step-5-test-it) and test it!
