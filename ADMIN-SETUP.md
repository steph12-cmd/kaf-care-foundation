# Admin setup (one time, about 20 minutes)

The admin page lives at `yourdomain.com/admin`. Staff sign in, write a story, add photos, and it appears on the site within about a minute. No code, no redeploy.

Everything below is free.

## 1. Firebase (logins + news text)

1. Go to https://console.firebase.google.com and click **Add project**. Name it `kaf-care`. Turn Google Analytics off.
2. **Build > Authentication > Get started > Email/Password > Enable > Save.**
3. In Authentication > **Users > Add user**, add one email + password for each person who will use the admin page.
4. **Build > Firestore Database > Create database.** Choose a location close to Nigeria (for example `eur3` or `europe-west`), and start in **production mode**.
5. In Firestore, open the **Rules** tab. Copy everything from `firestore.rules` in this project and paste it in. Change the emails in the list to the SAME emails you added in step 3. Click **Publish**.
   (Only the emails in this list can add or delete content. Anyone can read.)
6. Click the gear icon > **Project settings > General**. Copy the **Project ID** and the **Web API Key**.

## 2. Cloudinary (photos)

1. Sign up free at https://cloudinary.com.
2. On the dashboard, copy your **Cloud name**.
3. **Settings (gear) > Upload > Upload presets > Add upload preset.** Set **Signing mode** to **Unsigned**. Name it `kaf_unsigned` (or anything) and Save. Copy the preset name.

## 3. Add the details

Put these four lines in `.env.local` (and in Vercel > Settings > Environment Variables), then restart / redeploy:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=...
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=...
```

## 4. Use it

Open `yourdomain.com/admin`, sign in, then:

- **News tab:** write the title, summary and story (blank line = new paragraph), add photos (the first is the main photo), optionally paste a YouTube link, and click Publish. You can edit or delete stories from the list.
- **Gallery tab:** choose many photos at once. They appear on the Gallery page.

Photos are shrunk in the browser before upload, so pages stay fast.

## Good to know

- New content shows on the public site within about a minute.
- Stories you wrote earlier in `data/news.ts` still show. They can only be changed in that file, not in the admin page.
- Removing a photo in the admin removes it from the site. It stays in your Cloudinary library, which is harmless.
- To give someone access, add them in Firebase Authentication AND add their email to the rules. To remove someone, delete them from both.
- Cloudinary free plan: 25 credits a month and 10 MB per photo, which is plenty for this site.
