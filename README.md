# UPNEX DIGITAL — Learn Skills. Build Your Future.

A cinematic learning website built with **Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Lucide and Supabase**.

Page order (as requested):

1. **Intro** (`/`) — cinematic opening, *Enter Experience* + *Skip intro*
2. **Co-Founder** (`/founder`)
3. **Courses** (`/courses`, plus `/courses/<course>` detail pages)
4. **Connect & Account** (`/connect`) — WhatsApp first, then Sign in / Create account, then the Dashboard (`/dashboard`)

---

## 1. What you must set up yourself (needs YOUR accounts)

The code is finished. These three things need your own credentials — nobody can do them for you:

| What | Why |
| --- | --- |
| **Supabase project** | Sign-in, accounts, dashboard |
| **Google OAuth** | "Continue with Google" button |
| **WhatsApp link** | The "Chat on WhatsApp" button (I did not invent a number) |

Until you add them, the website still loads and looks complete: the sign-in form shows a notice and the WhatsApp button says "available soon".

---

## 2. Upload to GitHub (easy, works from an Android phone)

1. Open **github.com** in your phone browser (Chrome → ⋮ → *Desktop site* makes it easier) and sign in.
2. Tap **+ → New repository**. Name it `upnex-digital`. Keep it **Private** or Public. Tap **Create repository**.
3. Extract the ZIP on your phone (Files app → tap the ZIP → *Extract*).
4. In the new repository, tap **uploading an existing file**.
5. Open the extracted `upnex-digital` folder, select **everything inside it** (all files and folders, including `app`, `components`, `lib`, `public`, `supabase`) and upload them. Do **not** upload a `node_modules` or `.next` folder (they are not in the ZIP).
6. Tap **Commit changes**.

> Tip: make sure `package.json` is at the top level of the repository, not inside another folder.

---

## 3. Supabase setup (accounts + dashboard)

1. Go to **supabase.com** → **New project** (choose a region close to your learners and set a database password).
2. **Database tables:** open **SQL Editor → New query**, paste the whole content of `supabase/schema.sql`, tap **Run**.
3. **Keys:** open **Project Settings → API** and copy
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

   (Never use the `service_role` key in this project.)
4. **Redirect URLs:** open **Authentication → URL Configuration**
   - **Site URL:** your live address, e.g. `https://your-site.vercel.app`
   - **Redirect URLs:** add all of these (replace the domain with yours):
     ```
     https://your-site.vercel.app/auth/callback
     https://your-site.vercel.app/reset-password
     http://localhost:3000/auth/callback
     http://localhost:3000/reset-password
     ```
5. **Email sign-in:** *Authentication → Providers → Email* is on by default. Keep **Confirm email** on (recommended): new users get a confirmation link first. For quick testing you may turn it off.

### Google Sign-In (genuine OAuth through Supabase)

1. Go to **console.cloud.google.com** → create/select a project.
2. **APIs & Services → OAuth consent screen**: choose *External*, fill in the app name (UPNEX DIGITAL) and your email, save.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID** → *Web application*.
4. Under **Authorized redirect URIs** add the callback shown in Supabase at **Authentication → Providers → Google** — it looks like:
   `https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback`
5. Copy the **Client ID** and **Client secret** from Google.
6. In Supabase: **Authentication → Providers → Google** → switch on, paste Client ID and Client secret, **Save**.
7. While your Google consent screen is in *Testing* mode, add your own Gmail under **Test users** (or click **Publish app** so anyone can sign in).

How it works: *Continue with Google* → Google account chooser → permission → back to `/auth/callback` → account created/retrieved by Supabase → `/dashboard`.

### WhatsApp login (not included — on purpose)

The **WhatsApp button only opens a chat**. It does not log anyone in. A real WhatsApp one-time-password login needs a paid messaging provider (for example Twilio via Supabase *Phone* auth) and business approval, so it is not faked here.

---

## 4. WhatsApp contact link

Set `NEXT_PUBLIC_WHATSAPP_URL` to your official chat link:

```
https://wa.me/<country code + number, digits only>
```
Example format (not a real number): `https://wa.me/920000000000`. Optional pre-filled text: `https://wa.me/920000000000?text=Hello%20UPNEX%20DIGITAL`.

---

## 5. Deploy on Vercel (free)

1. Go to **vercel.com** → sign in with GitHub → **Add New… → Project**.
2. **Import** your `upnex-digital` repository. Vercel detects Next.js automatically.
3. Open **Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | your Supabase Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your Supabase anon key |
   | `NEXT_PUBLIC_WHATSAPP_URL` | your `https://wa.me/...` link |
   | `NEXT_PUBLIC_SITE_URL` | your final site URL (optional but good for SEO) |

4. Tap **Deploy**. When it finishes you get a live address.
5. Go back to Supabase → **Authentication → URL Configuration** and put that live address in **Site URL** and the **Redirect URLs** (step 3.4). **Without this step Google sign-in and email links will not return to your site.**
6. Any time you change an environment variable, redeploy (Vercel → Deployments → ⋯ → Redeploy).

---

## 6. Run on a computer (optional)

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```
Requires Node.js 18.17 or newer.

---

## 7. How enrollment works

* **Affiliate Marketing (free):** *Enroll Now* enrolls the signed-in user instantly.
* **Paid courses:** there is **no online payment system** in this project. *Enroll Now* saves an *enrollment request* to the user's account and tells them to message you on WhatsApp to complete payment. Add a payment provider later if you want automatic payment.
* Not signed in? *Enroll Now* sends the visitor to sign in / create an account and finishes the enrollment afterwards.
* The database only lets users self-activate the free course; paid courses can only be saved as *requested*.

---

## 8. Project structure

```
app/            pages: / (intro), founder, courses, courses/[slug], connect, dashboard,
                auth/callback, reset-password, robots, sitemap
components/     reusable UI (Intro, Navbar, Footer, CourseCard, CourseArt, AuthPanel, WhatsAppSection…)
lib/            config (links), courses data, Supabase client, validation, optional sound
supabase/       schema.sql  (run once in Supabase)
public/         static assets
```

Edit course names, descriptions or prices in **`lib/courses.ts`**. Social links are in **`lib/config.ts`**.

## 9. Notes

* The cinematic intro's ambient sound is **optional**, generated in the browser, and **off by default** (user must tap *Sound*).
* Users who prefer reduced motion get a calmer, near-static version of the animations.
* Fonts (Space Grotesk, Inter, Instrument Serif) load from Google Fonts in the visitor's browser.
* The Co-Founder introduction appears **only** on `/founder`.
* Course descriptions are general, original summaries. No videos, certificates, testimonials or statistics are claimed.
