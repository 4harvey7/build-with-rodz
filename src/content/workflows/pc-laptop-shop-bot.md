---
title: PC & Laptop Shop Bot
summary: A Messenger bot for a computer shop. AI recommends laptops by budget from your Google Sheet, with photos, and takes the order. You approve or decline it with one tap on Telegram.
tags: [Messenger, Google Sheets, Gemini AI, Telegram, Advanced]
file: /workflows/pc-laptop-shop-bot.json
image: /workflows/pc-laptop-shop-bot.png
setupTime: 2–3 hours
date: 2026-12-23
---

## What this bot does

Customers message a shop at all hours: "What laptop can I buy for 30k?" This bot answers them on Messenger, but **you** stay in charge of every order.

1. **It recommends.** The AI reads your price list in Google Sheets and suggests the best 2 or 3 for the customer's budget, with photos.
2. **It takes the order.** It asks for the name, email, phone and the date they want to get it, then shows a summary to confirm.
3. **You decide.** The order arrives on Telegram with two buttons: **✅ Approve** and **❌ Decline**.
4. **The customer knows right away.** Approve sends the good news. Decline asks you why, then sends your reason.
5. **The sheet stays updated.** Each order is saved with its status, and the stock left goes down by itself.

If a customer wants to cancel, you get a **🗑️ Cancel order** button. If something breaks, you get a **🚨 message** on Telegram.

**Good for:** computer shops, phone shops, or any small shop that sells from a list and takes orders by chat.

> I built this as a personal project and tested it with real Messenger chats. The shop, prices, stock and customers are made up.

## See it working

**The AI recommends** from the shop's own list:

![Messenger reply listing the Acer Aspire 5 and ASUS Vivobook 15 with prices, specs and the reason for each](/workflows/pc-laptop-shop-bot-recommend.png)

**The order arrives on Telegram** (contact details covered):

![Telegram order for one Acer Aspire 5 with Approve and Decline buttons](/workflows/pc-laptop-shop-bot-order.png)

**One tap on Approve**, and the customer gets this:

![Messenger message saying the shop approved the order, with the product, price and pick-up date](/workflows/pc-laptop-shop-bot-approved.png)

**Someone asks for 50% off?** The AI doesn't give it. It asks you instead:

![Telegram alert saying a customer is asking for a 50% discount on a laptop](/workflows/pc-laptop-shop-bot-discount.png)

## How it works (in plain words)

The workflow has 28 boxes in 3 rows.

**Row A: the customer.** Messenger sends the message to n8n. **Meta Signature** and **Read Messages** check that it really came from Meta. The bot reads your products, shop info and that customer's own orders, and Gemini writes the answer. **Check Reply** checks it before anything is sent or saved.

**Row B: you.** When you tap a button on Telegram, the bot checks that it's really your chat, updates the sheet and messages the customer.

**Row C: errors.** If any box fails, you get a message that says what happened and what to do.

## Words you'll see

| Word | What it means |
|---|---|
| **Meta app** | A free app you make on Facebook's developer site. It connects your Page to n8n. |
| **App Secret** | A password for your Meta app. It proves a message really came from Meta. **Never share it.** |
| **Page access token** | A long password that lets the bot reply as your Page. **Never share it.** |
| **Verify token** | A word you make up. Meta uses it once to check that the address is yours. |

## Before you start

- [ ] **n8n Cloud** (easiest), because Meta and Telegram must reach your n8n over the internet. Self-hosted works too, with a tunnel: see [give it a public address](/workflows/missed-call-text-back#self-hosted-n8n-give-it-a-public-address).
- [ ] A **Facebook Page** that you manage.
- [ ] A **Google account** and **Telegram** on your phone.
- [ ] **About 2–3 hours.** The Meta part takes the longest.

## Step 1: Collect your Telegram and Gemini secrets

These are the same as in the Morning Briefing Bot. Follow its steps, then come back:

- [Make your Telegram bot](/workflows/morning-briefing#1a-make-your-telegram-bot-gives-you-a-bot-token) → **bot token**. Make a **new** bot for this workflow.
- [Say hi to your bot](/workflows/morning-briefing#1b-say-hi-to-your-bot-important) (don't skip this!)
- [Find your chat ID](/workflows/morning-briefing#1c-find-your-chat-id) → **chat ID**
- [Get your free Gemini AI key](/workflows/morning-briefing#1d-get-your-free-gemini-ai-key) → **Gemini key**

## Step 2: Make your Google Sheet

A script makes the whole sheet for you, with sample products.

1. Open the **[setup script](/workflows/pc-laptop-shop-bot-setup-sheet.txt)** and copy all of it.
2. Make a new, empty **Google Sheet**.
3. Click **Extensions** → **Apps Script**. Delete what's there and paste the script.
4. Click **Save**, then **Run**, and allow access.
5. Go back to the sheet. A box shows your **sheet ID**. Copy it.

✅ **You should see:** four tabs named **Guide**, **Products**, **Orders** and **Shop Info**.

Change **Products** and **Shop Info** to your own shop. **Don't rename the tabs or columns.** Keep the sheet's sharing on **Restricted**, because it will hold customer phone numbers and emails.

## Step 3: Put the workflow into n8n

1. Click **Download workflow (.json)** at the top of this page.
2. In n8n, click **Build a workflow** (or **+**), then **⋯** → **Import JSON**.
3. Pick `pc-laptop-shop-bot.json`.

## Step 4: Set up your Meta app

Meta changes these pages often, so the names may look a little different.

1. Go to **[developers.facebook.com](https://developers.facebook.com)** → **My Apps** → **Create App**, and choose the option for **Messenger**.
2. Open **App settings** → **Basic** → **App secret** → **Show**. Copy it.
3. Open the **Messenger** settings, connect your **Page**, and generate a **Page access token**. Copy it.
4. Make up a **verify token**, like a long random word. Write it down.

You'll connect the webhook in Step 6.

## Step 5: Connect each box

| Box | What to do |
|---|---|
| **7 Google Sheets boxes** (Read Products, Read Shop Info, Read Orders, Save New Order, Save Order Status, Read Orders (Seller), Read Products (Seller)) | Pick your Google credential. Replace `PASTE_YOUR_GOOGLE_SHEET_ID`. In **Save Order Status**, **Column to match on** must be `order_id`. |
| **Gemini** | Create a credential with your Gemini key. |
| **6 Telegram boxes** (Telegram Trigger, Stop Button Loading, Ask Seller, Tell Seller, Ask Seller: Cancel?, Error Alert) | Create one credential with your bot token and pick it in all 6. |
| **Ask Seller, Tell Seller, Ask Seller: Cancel?, Error Alert** | Replace `PASTE_YOUR_TELEGRAM_CHAT_ID` with your chat ID. |
| **Seller Answer** | Replace `PASTE_YOUR_TELEGRAM_CHAT_ID` here too. Keep the quotes. Only this chat can approve orders. |
| **Meta Signature** | Replace `PASTE_YOUR_META_APP_SECRET` with your App Secret. |
| **Answer Meta Check** | Replace `PASTE_YOUR_VERIFY_TOKEN` in **2 places**: the response body and the response code. |
| **Send to Customer** | Create a **Header Auth** credential. Name: `Authorization`. Value: `Bearer ` then your Page access token. |

Self-hosted? Use [Google on self-hosted n8n](/workflows/morning-briefing#google-calendar-on-self-hosted-n8n), but turn on the **Google Sheets API** and **Google Drive API**.

## Step 6: Turn it on

1. Click **Publish** in n8n.
2. Open **Messenger Webhook** and copy the **Production URL**.
3. In your Meta app's Messenger settings, find **Webhooks**. Paste the URL as the **Callback URL**, add your **verify token**, and save.
4. Subscribe your Page to **messages** and **messaging_postbacks**.

## Step 7: Test it

Message your Page from an account that has a role in your Meta app.

| Send this | You should see |
|---|---|
| `laptop 30k budget for school` | 2 or 3 laptops, then photos |
| `I want to buy the first one` | It asks for name, email, phone and date |
| Your details, then `yes` | An order on Telegram and a new row in **Orders** |
| Tap **✅ Approve** on Telegram | The customer gets the good news |
| Make another order, tap **❌ Decline**, and reply `sold out` | The customer gets your reason |
| `50% off?` | No discount. You get an alert on Telegram. |

**Before real customers can use it**, Meta may need to review your app and give it permission to message the public. Until then, only people with a role in the app get answers.

## Problems & fixes

| What you see | What to do |
|---|---|
| Meta can't verify the webhook | Is the workflow published? Is the verify token the same in Meta and in both places in **Answer Meta Check**? |
| The bot never answers | Check the App Secret in **Meta Signature**. If it's wrong, the bot ignores every message on purpose. |
| The bot reads the message but the reply fails | Check **Send to Customer**. The value must start with `Bearer ` and a space. |
| Telegram buttons do nothing | Check the chat ID in **Seller Answer**. Also check that no other workflow uses the same Telegram bot. |

## Good to know

- **Prices come only from your sheet.** A customer can't talk the AI into a lower price.
- **There are limits:** 20 messages per person every 10 minutes, 300 AI replies per hour, and 1 to 10 pieces per order.
- **After 24 hours** without a message from the customer, Meta doesn't let the bot write to them. You get their contact details so you can reach them yourself.
- **The sample photos** are free ones from Wikimedia Commons, credited in the sheet. Use your own photos before you sell for real.
