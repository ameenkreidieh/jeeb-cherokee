# Our Trip

A small web app for a shared trip. It has three tabs:

- **Groceries** is ready. It's a categorized list that updates live for everyone.
- **Our stay** and **Nearby** are coming next.

It's plain HTML, CSS and JS with no build step. Live sync runs through Supabase (free tier is enough), and it installs to the home screen like an app.

## 1. Set up Supabase (about 5 minutes)

1. Create a project at supabase.com.
2. Go to **SQL Editor → New query**, paste the contents of `supabase/schema.sql` and click **Run**.
3. Go to **Project Settings → API** and copy the **Project URL** and the **anon public** key.
4. Paste both into `config.js`. You can also change `TRIP_NAME` there.

## 2. Deploy to Netlify

**Option A: GitHub (works from an iPad)**

1. Put this folder in a GitHub repo.
2. In Netlify, go to **Add new site → Import an existing project → GitHub** and pick the repo.
3. Leave the build command empty and set the publish directory to `.` (`netlify.toml` already sets this).
4. Deploy. After that, every push to the repo redeploys the site.

**Option B: Netlify Drop (from a computer)**

Drag the unzipped folder onto app.netlify.com/drop.

## 3. Share it

Send the Netlify link to everyone on the trip.

- On iPhone: open the link in Safari, then **Share → Add to Home Screen**.
- On Android: open it in Chrome, then **⋮ → Install app**.

The first time someone opens the app, it asks for their name. Each item then shows who added it.

## Running more than one trip

Add `?trip=` to the link to get a separate list, for example `https://your-site.netlify.app/?trip=italy-2027`. Without it, the app uses the list called `main`.

## Good to know

- Anyone who has the link can edit the list. That's simple on purpose for family and friends. To lock it down, add Supabase Auth and tighten the policies in `schema.sql`.
- If `config.js` is left empty, the app runs in demo mode and saves the list only on that device.
- Files:
  - `app.js`: the app logic. Categories and the keywords used to guess a category are at the top.
  - `styles.css`: the look.
  - `sw.js`: offline caching.
