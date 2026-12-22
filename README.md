# Elix Pest Control website

Next.js (App Router) version of elixpest.com. All pages are prerendered as static HTML.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run check:seo  # with the site running: checks every page, link, image and redirect
```

## Where things are

| What | Where |
| --- | --- |
| Phone, address, hours, social links | `lib/site.ts` |
| Service pages | `content/services.json` |
| Location pages | `content/locations/<slug>.json` and `content/location-list.json` |
| Blog posts | `content/blog/<slug>.json` (add a file to publish a post) |
| Old URL redirects | `content/redirects.json` |
| Page titles, social tags, structured data | `lib/seo.ts` |

After adding images to `public/`, run `npm run images` (the build also does this).

Enquiry forms save to the `leads` table of the existing Supabase project. To use
another project, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

A copy of each enquiry is emailed from the business Gmail account (`app/api/enquiry/route.ts`).
Set these in Vercel, then redeploy: `GMAIL_USER` (the Gmail address) and `GMAIL_APP_PASSWORD`
(a Google app password, kept secret). Emails go to the same address unless `ENQUIRY_EMAIL_TO`
is set. Changing the Google password cancels the app password, so create a new one after that.

Hosting needs a Node.js server or a Next.js host such as Vercel, because redirects
and image resizing run on the server.
