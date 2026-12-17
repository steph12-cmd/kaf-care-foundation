# KAF Care Foundation Website

Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
cp .env.example .env.local     # then fill in your keys
npm run dev                    # open http://localhost:3000
```

## How the project is organised

| Folder | What is inside |
| --- | --- |
| `data/` | **All the words.** Edit these files to change text, projects, partners, news and gallery. |
| `app/` | **The pages.** One folder per page (`about`, `programs`, `projects`, `partners`, `gallery`, `news`, `volunteer`, `donate`, `contact`). `app/page.tsx` is the home page. |
| `components/` | **Small reusable pieces** (header, footer, cards, forms). |
| `lib/saveForm.ts` | Saves Contact and Volunteer forms to Firebase. |
| `public/` | Logo files and gallery photos. |

## Common changes

- **Change a colour:** `tailwind.config.ts` (the `brand` colours).
- **Change contact details, mission, numbers:** `data/site.ts`.
- **Add a news post:** copy a block in `data/news.ts`.
- **Add a project:** copy a block in `data/projects.ts`.
- **Add gallery photos:** put the file in `public/gallery/`, then add `image: "/gallery/name.jpg"` in `data/gallery.ts`.
- **Change the menu:** the `links` list at the top of `components/Header.tsx`.

## Switching on Donate and the forms

1. **Paystack:** put your public key (`pk_...`) in `.env.local` as `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`.
2. **Firebase:** create a project, turn on Firestore, and paste the web app keys into `.env.local`.
   Contact messages are saved in a `messages` collection and volunteer sign-ups in a `volunteers` collection.
   In Firestore rules, allow `create` on those two collections and nothing else.

## Deploy

Push to GitHub, import the repo in Vercel, add the same keys under Environment Variables, then connect the domain.
