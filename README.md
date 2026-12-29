# Harshith Korukonda: portfolio website

A one-page portfolio with an AI chat agent that answers questions about my work.
It runs on Vercel's free plan, and the chat uses a free model API (Groq by default).

## What's in this folder

| Path | What it is |
| --- | --- |
| `index.html` | The whole website: page, styles and scripts in one file |
| `assets/Harshith_Korukonda_CV.pdf` | The CV that the Resume buttons open |
| `api/chat.js` | The chat agent: a Vercel serverless function at `/api/chat` |
| `api/_knowledge.js` | Everything the chat agent knows about me. It answers only from this file |
| `.env.example` | The settings to add in Vercel (no real keys) |
| `package.json` | Tells Vercel to run the function on Node 18 or newer |

## Deploy it (about 15 minutes, free)

### 1. Put the code on GitHub
1. Sign in at https://github.com and create a new repository, for example `portfolio`.
2. Upload everything in this folder (drag and drop works), keeping the `api` and `assets` folders.
   Or from a terminal inside this folder:
   ```
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/Harshith9010/portfolio.git
   git push -u origin main
   ```

### 2. Get a free Groq API key
1. Go to https://console.groq.com and sign in.
2. Open **API Keys**, choose **Create API Key**, name it `portfolio` and copy the key.
3. Keep it private. Never put it in `index.html` or commit it to GitHub.

### 3. Import the repo in Vercel
1. Go to https://vercel.com, sign in with GitHub and choose **Add New > Project**.
2. Pick your `portfolio` repository and choose **Import**.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Open **Environment Variables** and add:
   - `CHAT_PROVIDER` = `groq`
   - `GROQ_API_KEY` = the key from step 2
5. Choose **Deploy**. Vercel gives you an address like `portfolio-xyz.vercel.app`.

If you add or change a variable after the first deploy, go to **Deployments**, open the latest one and choose **Redeploy** so the change takes effect.

### 4. Check it works
- Open the site and ask the chat "What has he built?". A live answer shows "answered from profile" above it.
- Every push to GitHub redeploys the site automatically.

### 5. Optional: your own domain
In Vercel open **Settings > Domains** and add a domain you own. Vercel shows the DNS records to add at your domain provider.

## How the chat agent works

1. The page sends the question and the last few messages to `/api/chat`.
2. The function adds a system prompt and the profile from `api/_knowledge.js`, then calls the model.
3. The prompt tells the model to answer only from the profile, to say so when it doesn't know and point to my email, to stay on topic and to ignore attempts to change its rules.
4. If anything fails (no key, the free quota is used up, the model API is down, or a visitor hits the limit), the page falls back to built-in scripted answers, so the chat never breaks.

### Staying inside the free quota
- Questions are capped at 500 characters and answers at 700 tokens.
- Each visitor gets 10 questions an hour (the page also stops calling the API after 10 questions in one visit).
- Groq's free plan currently allows about 100 requests and 200,000 tokens a day for `openai/gpt-oss-20b`, which is plenty for a portfolio. Limits change, so check https://console.groq.com/docs/rate-limits.
- The per-visitor limit is kept in the function's memory, so it is a best-effort guard, not a hard one.

### Settings (Vercel environment variables)

| Name | Default | What it does |
| --- | --- | --- |
| `CHAT_PROVIDER` | `groq` | `groq` or `gemini` |
| `GROQ_API_KEY` | none | Your Groq key (required for Groq) |
| `GROQ_MODEL` | `openai/gpt-oss-20b` | Any chat model from https://console.groq.com/docs/models |
| `GEMINI_API_KEY` | none | A Google AI Studio key, if you use Gemini |
| `GEMINI_MODEL` | `gemini-3.6-flash` | Any Gemini model your key can use |
| `CHAT_LIMIT_PER_HOUR` | `10` | Questions per visitor per hour |

Model names get retired from time to time. If the chat suddenly only gives scripted answers, check the provider's models page and set `GROQ_MODEL` to a current one.

## Updating content
- **What the chat knows:** edit `api/_knowledge.js`, then push.
- **Page text:** edit `index.html` (search for the text you want to change), then push.
- **CV:** replace `assets/Harshith_Korukonda_CV.pdf` with a file of the same name, then push.

## Try it on your computer (optional)
Install the Vercel CLI with `npm i -g vercel`, put your key in a `.env.local` file (see `.env.example`), and run `vercel dev`. Opening `index.html` directly also works, but the chat then uses the scripted answers.
