# Little Island — personalised 3D gift website

A responsive React + Three.js website starter with a creator flow and recipient experience. The recipient can open the gift in a mobile browser, enter the 3D island, explore four scenes, view photos, open the selected song and read the message.

## 1. Run locally
Requires Node.js 20+:
```bash
npm install
npm run dev
```
Open the local URL Vite prints.

## 2. Enable real shareable links and photo storage
A static website cannot store each visitor's uploaded photos or gifts by itself. Connect a free Supabase project:

1. Create a project at https://supabase.com.
2. In **Storage**, create a bucket named `gift-photos` and set it to **Public**.
3. In **SQL Editor**, run `supabase-schema.sql`.
4. Copy `.env.example` to `.env`.
5. Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from Supabase → Project Settings → API.
6. Restart the dev server.

The included SQL policies are permissive prototype policies. Before public use, add server-side validation, rate limits, upload limits, abuse protection, and a deletion/retention policy. Never expose a service-role key in frontend code. Public gift links and photo URLs can be viewed by anyone who has them.

## 3. Put it online for free
1. Create a GitHub account and a new repository.
2. Upload the project files (or push the folder using Git).
3. Create a Cloudflare account and open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository.
5. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
6. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under build environment variables.
7. Deploy. Cloudflare gives you a `*.pages.dev` website URL.
8. Open that URL on your Android phone. In Chrome, use menu → **Add to Home screen** if you want an app-like shortcut.

Alternative free static hosting: Netlify or Vercel. Free tiers and limits can change.

## 4. Phone-only path
You can use GitHub's mobile website/app to create the repository and upload files, then configure Cloudflare Pages from Chrome in desktop-site mode. This is less comfortable than using a computer. The project is a website source package, not an already-published URL; a hosting account must be connected before a public address exists.

## Included now
- Responsive creator interface and live 3D island.
- Names, title, personal message, up to 15 local photos and YouTube URL.
- Recipient intro screen and four scenes: island, memories, beach, fireworks.
- 3D palm island, ocean, arch, campfire, stars and sparkles.
- Supabase persistence and public photo storage when configured.
- Local preview mode without Supabase (not cross-device photo sharing).

## Known limitations / next production tasks
- Fireworks are a procedural particle effect; a polished timed fireworks choreography and camera fly-through still need refinement.
- The music link opens YouTube externally; it does not autoplay or embed the track.
- No account system, moderation, automatic cleanup or anti-spam controls yet.
- The visual design is original and inspired by the general concept of a romantic 3D gift, not a copy of Dilse.Gifts' proprietary assets or code.
