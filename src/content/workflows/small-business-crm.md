---
title: Small Business CRM
summary: A free CRM built from Google Sheets and AI. New leads fill in a form and get scored hot, warm or cold. The bot sends follow-up emails, notices when customers reply, and sends you a weekly sales report on Telegram.
tags: [Google Sheets, Gmail, Gemini AI, Telegram, Intermediate]
file: /workflows/small-business-crm.json
image: /workflows/small-business-crm.png
setupTime: 1–2 hours
date: 2026-12-04
---

## What this bot does

Most small businesses lose leads the same way: an enquiry comes in, nobody writes it down, nobody follows up, and nobody knows how much money is waiting to be won.

A **CRM** (Customer Relationship Management) fixes that. It's one place that remembers every customer, every job and every conversation, and reminds you what to do next. Big companies pay for HubSpot or Salesforce. This one is free: a Google Sheet, n8n and Gemini AI.

It does 4 jobs by itself:

1. **New lead:** a customer fills in your "Get a free quote" form. AI scores the lead **🔥 hot, ⛅ warm or 🧊 cold**, saves it to your sheet and alerts you on Telegram with the next step.
2. **Follow-ups:** every weekday at 9am, AI writes and sends a follow-up email to leads who haven't heard from you.
3. **Replies:** when a customer replies by email, the CRM updates their deal and tells you on Telegram.
4. **Weekly report:** every Monday at 8am, you get a summary: new leads, open deals, money in the pipeline, and your win rate.

**Good for:** painters, cleaners, salons, repair shops, freelancers, any service business.

## See it working

**The form your customers fill in.** n8n makes this page for you, and you share its link:

![The "Get a free quote" form with fields for name, email, phone, company, service needed, budget, how they found you, and a message](/workflows/small-business-crm-form.png)

**New leads, scored by AI.** Each lead gets a Telegram alert with the reason and the next step. The last message is the daily follow-up summary:

![Telegram alerts for a hot, a warm and a cold lead, each with a reason and a next step, followed by "CRM sent 3 follow-up(s) today"](/workflows/small-business-crm-leads.png)

**The follow-up email** the AI wrote and sent to a test customer:

![An email asking about the type of aircon units and the best days for cleaning](/workflows/small-business-crm-email.png)

**The customer replied**, and the CRM noticed:

![Telegram alert: Harvey Test Customer replied, with the email subject and their message](/workflows/small-business-crm-reply.png)

**The weekly report:**

![Weekly pipeline report: 5 new leads this week, 1 open deal worth 1,000, 3 won, 1 lost, 75% win rate](/workflows/small-business-crm-report.png)

## How it works (in plain words)

### Your sheet is the CRM

Your Google Sheet has 3 tabs:

| Tab | One row is | Example |
|---|---|---|
| **Contacts** | one person or company | Maria Santos, maria@example.com |
| **Deals** | one job you might win | Maria wants a kitchen repaint, 1,200, stage "quoted" |
| **Activities** | one thing that happened | 2026-12-03: follow-up email sent |

One contact can have many deals (Maria comes back next year for the bathroom). Each deal moves through **stages**:

```
 new  ──►  contacted  ──►  quoted  ──►  won
  │            │             │
  └────────────┴─────────────┴──────►  lost
```

- **new**: the lead just filled in the form.
- **contacted**: you (or the CRM) have replied. The CRM does this move by itself after its first email.
- **quoted**: you sent a price.
- **won / lost**: finished. The CRM never chases these.

**You** move a deal forward by changing its `stage` cell in the Deals tab.

### The 4 rows of boxes

The workflow has 4 rows. Each row starts by itself.

**Row 1: a new lead comes in.** The **New Lead Form** gives you a web page with 8 questions. When someone sends it, the CRM checks if they're already a contact (same email = same person), asks **Gemini** to score the lead, saves the contact, adds a deal, logs it, and sends you a Telegram alert.

**Row 2: follow-ups (weekdays at 9am).** The CRM reads your deals and picks the ones to chase: stage `new`, `contacted` or `quoted`, fewer than 3 follow-ups, and quiet long enough (1 day for `new`, 3 days for the others). AI writes an email that fits the stage, Gmail sends it, and the sheet is updated. You get a summary of who was emailed.

**Row 3: a customer replies.** Every minute, the CRM checks your Gmail. If an email comes from someone with an open deal, it moves the deal to `contacted`, logs the reply, and sends you their message on Telegram. Emails from anyone else are ignored.

**Row 4: weekly report (Mondays at 8am).** Counts your leads, open deals, wins and losses, and sends the report to Telegram. It also lists hot leads that are still open.

## Before you start

- [ ] **n8n.** New to n8n? Use **[n8n Cloud](https://n8n.io)**. Want it free on your laptop? Follow my **[Install n8n guide](/guides/install-n8n)** first.
- [ ] A **Google account** with Gmail. Use your **business** email: follow-ups are sent from it, and replies are read from it.
- [ ] A **second email address** to play the customer while testing.
- [ ] **Telegram** on your phone.
- [ ] **About 1–2 hours.**

## Step 1: Collect your secrets

The Telegram and Gemini parts are the same as in the Morning Briefing Bot. Follow its steps, then come back:

- [Make your Telegram bot](/workflows/morning-briefing#1a-make-your-telegram-bot-gives-you-a-bot-token) → **bot token**
- [Say hi to your bot](/workflows/morning-briefing#1b-say-hi-to-your-bot-important) (don't skip this!)
- [Find your chat ID](/workflows/morning-briefing#1c-find-your-chat-id) → **chat ID**
- [Get your free Gemini AI key](/workflows/morning-briefing#1d-get-your-free-gemini-ai-key) → **Gemini key**

✅ **You should have:** bot token, chat ID and Gemini key in your notepad.

## Step 2: Make your CRM sheet

1. Download the **[CRM sheet template](/workflows/small-business-crm-sheet.xlsx)**.
2. Go to **[Google Drive](https://drive.google.com)** → **New** → **File upload** → pick `small-business-crm-sheet.xlsx`.
3. Open it, then **File** → **Save as Google Sheets**.
4. Check the 3 tabs at the bottom are named exactly **Contacts**, **Deals** and **Activities**.
5. Look at the address bar. The sheet ID is the long code between `/d/` and `/edit`:
   `docs.google.com/spreadsheets/d/`**`1AbC...xyz`**`/edit`
   Copy it into your notepad.

Each tab has one "Maria Santos" sample row. You can delete row 2 on each tab, but **keep row 1** (the column names).

> **Don't rename the tabs or the column names.** The boxes find your data by those names. Adding extra columns on the right is fine.

## Step 3: Put the workflow into n8n

1. Click the **Download workflow (.json)** button at the top of this page.
2. In n8n, click **Build a workflow** (or **+**).
3. Click **⋯** next to the workflow name → **Import JSON** (older versions: **Import from File**).
4. Pick `small-business-crm.json`.

✅ **You should see:** 4 rows of boxes with yellow notes. Lots of boxes have a **red ⚠**. That's normal: there are 44 boxes, and many need your logins.

## Step 4: Connect each box

There are many boxes, but only 5 kinds of setting. Make each **credential** once, then just pick it from the dropdown in the other boxes.

**Open a box:** double-click it. **Close it:** press `Esc`.

### Google Sheets (11 boxes)

These are the boxes with the **green sheet** icon:

| Row 1 | Row 2 | Row 3 | Row 4 |
|---|---|---|---|
| Read Contacts, Save Contact, Add Deal, Log Activity | Read Deals, Update Deal, Log Follow-up | Read Deals (Replies), Update Deal (Reply), Log Reply | Read All Deals |

In **each** one:

1. **Credential**: the first time, choose **Create new credential**.
   - **n8n Cloud:** click **Sign in with Google** and click **Allow**.
   - **Self-hosted:** follow [Google on self-hosted n8n](/workflows/morning-briefing#google-calendar-on-self-hosted-n8n), but in Part 3 enable **Google Sheets API**, **Google Drive API** and **Gmail API**.

   After that, just pick the same credential from the dropdown.
2. In **Document**, delete `PASTE_YOUR_GOOGLE_SHEET_ID` and paste your **sheet ID**.

Then check 3 of them. n8n sometimes clears this setting when you open the box:

| Box | **Column to match on** must be |
|---|---|
| **Save Contact** | `email` |
| **Update Deal** | `deal_id` |
| **Update Deal (Reply)** | `deal_id` |

### Gmail (2 boxes)

1. Double-click **Send Follow-up** (row 2). **Credential** → **Create new credential** → **Sign in with Google**. Pick your **business** Gmail.
2. Double-click **Customer Replied** (row 3, the first box) and pick the same Gmail credential.

### Gemini (2 boxes)

1. Double-click **Gemini (Score)** (the round box under row 1). **Credential** → **Create new credential**. Paste your **Gemini key**. Click **Save**.
2. Double-click **Gemini (Follow-up)** (under row 2) and pick the same credential.

### Telegram (4 boxes)

These are the boxes at the end of each row: **Alert Owner**, **Tell Owner**, **Reply Alert** and **Send Report**.

1. In the first one: **Credential** → **Create new credential**. Paste your **bot token** into **Access Token**. Click **Save**.
2. In **each** of the 4: pick the Telegram credential, then in **Chat ID** delete `PASTE_YOUR_TELEGRAM_CHAT_ID` and paste your **chat ID**.

### Config (your name)

1. Double-click **Config** (row 2).
2. Change `Your Name` and `Your Business`. The follow-up emails are signed with these.

✅ **You should see:** no red ⚠ on any box.

## Step 5: Test it

Test each row in turn. Use your **second email address** as the customer.

### Row 1: a new lead

1. Double-click **New Lead Form** and click **Test step** (or **Execute workflow**). A form opens in a new tab.
2. Fill it in as a customer. Use your **second email**. Write a message like `Need 2 aircon units cleaned this week, budget 3000`.
3. Click **Submit**.

✅ **You should see:** a new row in **Contacts**, **Deals** and **Activities**, and a Telegram alert like `🔥 HOT lead`.

### Row 2: follow-ups

New leads wait 1 day before the first follow-up. To test now, pretend the lead came in yesterday:

1. In the **Deals** tab, change that deal's `created_date` to **yesterday's date** (like `2026-12-03`).
2. In n8n, hover over **Weekdays 9am** and click the **▶ Execute workflow** button that appears under it.

✅ **You should see:** a follow-up email in your second inbox, a Telegram message `📨 CRM sent 1 follow-up(s) today`, and in the sheet the deal's stage is now `contacted` with `followups_sent` = `1`.

### Row 3: a reply

Row 3 only works when the workflow is **published**, because it checks Gmail every minute.

1. Click **Publish** at the top right (older versions: the **Active** switch).
2. From your **second email**, reply to the follow-up email.
3. Wait 1–2 minutes.

✅ **You should see:** a Telegram message `💬 ... replied` with the customer's words, and a new row in **Activities**.

### Row 4: the weekly report

1. Hover over **Mondays 8am** and click **▶ Execute workflow**.

✅ **You should see:** the weekly pipeline report on Telegram. 🎉

## Step 6: Go live

1. Make sure the workflow is **published** (Step 5, row 3).
2. Double-click **New Lead Form** and copy the **Production URL**. This is your form's permanent address.
3. Share that link with customers: put it on your Facebook Page, your website or your Google Business profile.

> **Self-hosted users:** your form address starts with `http://localhost`, which only works on your own computer. To let customers reach it from the internet, give n8n a public address with a tunnel. See [Self-hosted n8n: give it a public address](/workflows/missed-call-text-back#self-hosted-n8n-give-it-a-public-address). Your computer and n8n must stay on.

**Daily use:**

- When you send a customer a price, change their deal's `stage` to `quoted`.
- When a job is booked or lost, change it to `won` or `lost`. The CRM stops chasing it.
- A customer who emails you back is moved to `contacted` automatically.

## Problems & fixes

| What you see | What to do |
|---|---|
| Sheets: **"Sheet with name ... not found"** | The tab names must be exactly `Contacts`, `Deals` and `Activities`. |
| The same customer appears twice in **Contacts** | Open **Save Contact** and set **Column to match on** to `email`. |
| Update Deal adds a new row instead of changing one | Open **Update Deal** (and **Update Deal (Reply)**) and set **Column to match on** to `deal_id`. |
| No follow-up email was sent | Normal if no deal is due. Check the deal's stage is `new`, `contacted` or `quoted`, and its date is old enough (Step 5, row 2). |
| A reply wasn't noticed | Is the workflow **published**? Did the reply come from the **same email** as the deal? Replies you send from your own business Gmail are skipped on purpose. |
| Email signed **"Your Name, Your Business"** | Fill in **Config** (Step 4). |
| Gemini: **"model not found"** | Double-click the Gemini box, open **Model**, pick any model with **flash** in its name. |
| Telegram: **"chat not found"** | You didn't message your bot first. [Say hi to it](/workflows/morning-briefing#1b-say-hi-to-your-bot-important). |

## Good to know

- **Emails go out without you checking them.** If you'd rather read them first, open **Send Follow-up**, set **Resource** to **Draft** and **Operation** to **Create**, and check **Subject** and **Message** still use the AI's text. The CRM will then save drafts in Gmail for you to send.
- **A bad AI answer never loses a lead.** If Gemini answers something odd, the lead is saved as `warm`. A broken follow-up email is skipped and tried again the next day.
- **After 3 follow-ups** the CRM stops emailing. The weekly report lists these deals so you can call them or mark them `lost`.
- **Limits:** a free Gmail account can send about 500 emails a day, far more than a small business needs.
