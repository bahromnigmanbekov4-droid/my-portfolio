# Bahrom — Frontend Developer

Plain HTML, CSS and JavaScript, plus a Vercel API for shared client feedback. No npm dependencies.

## Preview and checks
- Node.js 22 or newer: `npm run dev`, then http://localhost:3000.
- `npm run build`: static files go to `dist/`; Vercel serves `api/feedback.js` as a function.
- `npm test`: API validation, shared persistence contract, display limit and error handling.

## Feedback storage setup (Supabase + Vercel)
1. Create a Supabase project and open SQL Editor.
2. Run `supabase/feedback.sql`. It creates the feedback table and enables RLS. No anonymous table access is allowed.
3. In Vercel Project Settings > Environment Variables, add `SUPABASE_URL` (your project URL) and `SUPABASE_SECRET_KEY` (your server secret key). Do not put the secret in HTML or frontend JavaScript, or commit it to Git.
4. Redeploy. The form automatically enables when the API can read the table.
5. For local use, copy `.env.example` to `.env.local`, fill in the values, then run `npm run dev` again. The local server exposes the same API.

Before storage is connected, one explicitly marked demo is shown and the submit button remains disabled. Nothing is falsely reported as saved. The UI shows the demo plus the 3 latest real reviews, at most 4 cards. All submitted reviews remain in the database. New submissions appear immediately; other visitors see them on page load, returning to the tab, or the next 60-second refresh.

Reviews are public immediately, including names and optional roles. Remove unwanted reviews in the Supabase Table Editor. The API validates lengths and ratings, uses a honeypot and limits each hashed IP to one submission per minute bucket. It never publishes raw IPs or server keys. This is basic spam control, not a full anti-bot service.

## Deployment
Import the repository into Vercel. `vercel.json` uses Framework: Other, build command: `npm run build`, output: `dist`. Keep `api/` at the project root. The base portfolio works without environment variables; shared feedback needs the two variables above.

## Content
GitHub: https://github.com/BahromNigmanbekov. Telegram: https://t.me/n1gmnbkv.
Local logo and portrait are in `assets/`; the portrait uses a CSS grayscale filter. Three collage photos are temporary Unsplash images. Project cards are clearly labeled concepts. EN/RU/UZ selection is stored locally; user-written feedback stays in its original language.

Official setup references:
- https://vercel.com/docs/functions/runtimes/node-js
- https://vercel.com/docs/environment-variables
- https://supabase.com/docs/guides/getting-started/api-keys
- https://supabase.com/docs/guides/database/postgres/row-level-security
