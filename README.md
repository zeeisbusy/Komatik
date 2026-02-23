# 💌 Anonymous Confession Wall

Platform untuk menyampaikan pesan kepada seseorang secara anonim, tanpa si penerima mengetahui siapa pengirimnya. Pengguna juga bisa melampirkan lagu dari Spotify yang menggambarkan suasana perasaan yang ingin disampaikan.

## 🛠 Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Supabase, PostgreSQL
- **Library:** Supabase JS, Spotify oEmbed API

## ✨ Fitur

- Kirim confession secara anonim
- Lampirkan lagu Spotify
- Flip card animation
- Fade in/out scroll effect
- Realtime update tanpa refresh

## 🚀 Cara Menjalankan

### 1. Clone Repository
```bash
git clone https://github.com/username/komatik-app.git
cd komatik-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup File `.env.local`
Buat file baru bernama `.env.local` di **root folder project** — sejajar dengan `package.json`, bukan di dalam folder `src` atau `app`:
```
komatik-app/
├── app/
├── src/
├── public/
├── package.json
└── .env.local   ← buat file ini
```
Isi file `.env.local` dengan:
```
NEXT_PUBLIC_SUPABASE_URL=https://elckrvluewcgyejczapr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_DknzbP1Te9Zk9Xrc75_VjQ_iSieh3JY
```


### 4. Jalankan Project
```bash
npm run dev
```

### 5. Buka di Browser
Buka [http://localhost:3000](http://localhost:3000) — project sudah berjalan! 🎉