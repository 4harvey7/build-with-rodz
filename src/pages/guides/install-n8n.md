---
layout: ../../layouts/Guide.astro
title: Install n8n on your laptop
summary: Run n8n for free on your own Windows or Mac computer, step by step. No coding needed.
---

## Pick one way

There are two ways to run n8n on your laptop. **Both are free.** Pick one:

| | **Option A: Docker** (recommended) | **Option B: Node.js** |
|---|---|---|
| Best for | Most people | People who already use Node.js |
| Install | Docker Desktop (one app) | Node.js (one app) |
| Runs in the background | ✅ Yes, starts by itself | ❌ Keep a window open |
| Updating | 4 commands | 1 command |

**Don't want to install anything?** Use [n8n Cloud](https://n8n.io) instead. It runs online, so you can skip this whole page.

### How to open a terminal

Both options use a **terminal**: a window where you type commands. Don't worry, you'll only copy and paste.

- **Windows:** press the **Start** button, type `PowerShell`, and click **Windows PowerShell**.
- **Mac:** press **Cmd + Space**, type `Terminal`, and press **Enter**.

To paste a command: click the **Copy** button on a command box on this page, click in the terminal, press **Ctrl + V** (Mac: **Cmd + V**), then press **Enter**.

## Option A: Docker (recommended)

**Docker** is a free app that runs other apps in a safe "box" (called a **container**). n8n runs inside that box.

### A1. Install Docker Desktop

1. Go to **[docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/)**.
2. Click **Download Docker Desktop** and pick your computer:
   - **Windows:** "Download for Windows – AMD64" (most laptops).
   - **Mac:** "Apple Silicon" (M1, M2, M3, M4…) or "Intel chip". Not sure? Click the Apple menu → **About This Mac** and look at **Chip**.
3. Open the downloaded file and follow the installer.
   - **Windows:** keep **"Use WSL 2"** ticked. Your computer may ask to **restart**. That's normal.
4. Open **Docker Desktop**. Accept the terms. You can **skip** signing in.
5. Wait until the bottom left says **Engine running** (green).

✅ **You should see:** Docker Desktop open, with **Engine running** at the bottom left.

### A2. Start n8n

Open a terminal ([how?](#how-to-open-a-terminal)) and paste these two commands, **one at a time**.

**Command 1** makes a safe storage space for your workflows (called a **volume**):

```
docker volume create n8n_data
```

**Command 2** downloads and starts n8n. **Before you press Enter**, change `Asia/Manila` (twice) to your own timezone:

```
docker run -d --name n8n --restart unless-stopped -p 5678:5678 -e GENERIC_TIMEZONE="Asia/Manila" -e TZ="Asia/Manila" -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

**Common timezones:** `Asia/Manila`, `Asia/Singapore`, `Asia/Tokyo`, `Europe/London`, `America/New_York`, `America/Los_Angeles`, `Australia/Sydney`. [Find yours here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) (the "TZ identifier" column).

> **Why the timezone matters:** without it, a workflow set to "7am" runs at 7am **New York time**, not yours.

The first time, it downloads n8n (a few minutes). When it's done, you'll see a long line of letters and numbers. That means it worked.

<details>
<summary><strong>What does command 2 mean?</strong> (optional)</summary>

| Part | Meaning |
|---|---|
| `docker run -d` | Start n8n in the background. |
| `--name n8n` | Call it "n8n", so you can find it easily. |
| `--restart unless-stopped` | Start n8n again by itself whenever Docker starts. |
| `-p 5678:5678` | Open n8n at `localhost:5678` in your browser. |
| `-e GENERIC_TIMEZONE=... -e TZ=...` | Your timezone. |
| `-v n8n_data:/home/node/.n8n` | Save your workflows and logins in the `n8n_data` volume, so nothing is lost when you update. |
| `docker.n8n.io/n8nio/n8n` | The official n8n app. |

</details>

✅ **You should see:** in Docker Desktop → **Containers**, a container called **n8n** with a green dot.

Now go to [Set up your n8n account](#set-up-your-n8n-account).

### Using n8n every day (Docker)

- n8n starts by itself whenever **Docker Desktop** is open. Just go to **http://localhost:5678**.
- **To start Docker when your computer starts:** Docker Desktop → ⚙ **Settings** → **General** → tick **Start Docker Desktop when you sign in**.
- **To stop or start n8n:** Docker Desktop → **Containers** → click ■ (stop) or ▶ (start) next to **n8n**.

### Updating n8n (Docker)

Run these one at a time. Your workflows are safe: they live in the `n8n_data` volume, not in the container.

```
docker pull docker.n8n.io/n8nio/n8n
```

```
docker stop n8n
```

```
docker rm n8n
```

Then run **Command 2** from [A2](#a2-start-n8n) again.

> ⚠ **Never delete the `n8n_data` volume.** That's where all your workflows and logins live.

## Option B: Node.js

**Node.js** is a free program that runs JavaScript apps, and n8n is one of them.

### B1. Install Node.js

1. Go to **[nodejs.org](https://nodejs.org/en/download)**.
2. Download the **LTS** version (the "long-term support", most stable one). n8n needs **version 24 or newer**.
3. Open the downloaded file and click **Next** until it's installed. Keep all the default options.
4. **Close and reopen** your terminal (so it knows Node.js is installed).
5. Check it worked:

```
node -v
```

✅ **You should see:** a version number like `v24.11.1`. The first number must be **24 or higher**.

### B2. Install and start n8n

1. Install n8n (takes a few minutes):

```
npm install -g n8n
```

2. Start n8n:

```
n8n
```

3. Wait until you see **"Editor is now accessible via: http://localhost:5678"**.

✅ **Keep this terminal window open** while you use n8n. Closing it stops n8n.

Now go to [Set up your n8n account](#set-up-your-n8n-account).

### Using n8n every day (Node.js)

- **To start:** open a terminal and type `n8n`.
- **To stop:** click in the terminal and press **Ctrl + C**.
- **Set your timezone:** in each workflow, open **⋯** → **Settings** → **Timezone**. Otherwise "7am" may not be your 7am.

### Updating n8n (Node.js)

```
npm install -g n8n@latest
```

## Set up your n8n account

Do this once, whichever option you picked.

1. Open your web browser and go to **[http://localhost:5678](http://localhost:5678)**.
   - See **"Cannot GET /"** or "This site can't be reached"? n8n is still starting. Wait 30 seconds and refresh.

2. Fill in **Set up owner account**: your email, name, and a password (8+ characters, at least 1 number and 1 capital letter). Click **Next**.

   ![n8n "Set up owner account" screen with email, first name, last name and password fields](/guides/install-n8n/n8n-setup.png)

   > This account only lives **on your laptop**. Remember the password: it's your n8n login.

3. **Customize n8n to you**: answer the questions (or leave them) and click **Get started**.

   ![n8n "Customize n8n to you" questions](/guides/install-n8n/n8n-customize.png)

4. **Get paid features for free**: n8n offers a free license key that unlocks a few extras (like folders). Click **Send me a free license key** to get it by email, or click **Skip**. Both are fine.

   ![n8n offer for a free license key, with Skip and Send buttons](/guides/install-n8n/n8n-license.png)

5. If a window asks you to **Connect a model** for the AI assistant, you can close it with the **✕**. You don't need it for my workflows.

✅ **You should see:** the n8n home page, "Let's build your first automation".

![n8n home page: "Let's build your first automation"](/guides/install-n8n/n8n-home.png)

🎉 **n8n is installed!**

## Next: import a workflow

1. Pick a workflow from **[my workflows](/workflows)** and click **Download workflow (.json)**.
2. In n8n, click **Build a workflow** (or the **+** at the top left).
3. Click the **⋯** (three dots) at the top, then **Import JSON**, and pick the file you downloaded.

![n8n workflow menu open, showing "Import JSON"](/guides/install-n8n/n8n-import-menu.png)

4. Follow the steps on that workflow's page to connect your accounts.

## Problems & fixes

| What you see | What to do |
|---|---|
| **"docker is not recognized"** or **"command not found"** | Docker Desktop isn't installed or isn't open. Open it, wait for **Engine running**, then **close and reopen** your terminal. |
| **"Cannot connect to the Docker daemon"** | Open Docker Desktop and wait for **Engine running**. |
| **"port is already allocated"** | n8n (or another app) is already using port 5678. Check Docker Desktop → **Containers**: if **n8n** is there, just press ▶. |
| **"The container name /n8n is already in use"** | n8n already exists. Start it from Docker Desktop → **Containers** → ▶ instead of running Command 2 again. |
| Windows: **"WSL" error** when Docker starts | Open PowerShell as administrator (right-click → **Run as administrator**), run `wsl --update`, then restart your computer. |
| **"n8n is not recognized"** (Node.js) | Close and reopen the terminal. If it still fails, run `npm install -g n8n` again. |
| Node.js: **"unsupported engine"** or version error | Your Node.js is too old. Install the latest **LTS** from nodejs.org. |
| **"Cannot GET /"** in the browser | n8n is still starting. Wait 30 seconds and refresh. |
| Workflows run at the **wrong time** | Your timezone isn't set. Docker: redo [Updating n8n](#updating-n8n-docker) with your timezone in Command 2. Any setup: workflow **⋯** → **Settings** → **Timezone**. |
