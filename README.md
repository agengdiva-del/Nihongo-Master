# Nihongo Master — Belajar Bahasa Jepang (Android APK & PWA)

Aplikasi belajar bahasa Jepang interaktif dengan **Hiragana**, **Katakana**, **Kanji**, **Kosakata Harian**, **Latihan Menulis**, **Latihan JLPT**, **Budaya Jepang**, dan sistem gamifikasi (XP, Level, Streak, Lencana).

## Cara Membuat File APK Otomatis di GitHub

Project ini sudah dilengkapi **logo APK** (`resources/` & `public/`), **konfigurasi Capacitor Android** (`capacitor.config.ts`), dan **GitHub Actions Workflow** (`.github/workflows/build-apk.yml`).

1. **Hubungkan & push project ke GitHub** (bisa lewat tombol **GitHub** di AI Studio).
2. Buka repository di GitHub, lalu masuk ke tab **Actions**.
3. Workflow **Build Android APK** akan berjalan otomatis setiap ada push ke branch `main`/`master` (atau klik **Run workflow** secara manual).
4. Setelah selesai (tanda centang hijau), klik run terbaru lalu unduh **Artifacts → `Nihongo-Master-APK`** untuk mendapatkan file **`Nihongo-Master-debug.apk`** yang siap dipasang di HP Android!

## Lokasi Aset Logo & Konfigurasi

- `public/app-logo.png` — Logo aplikasi bulat (tampil di layar pembuka, sidebar, profil)
- `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/pwa-maskable-512x512.png` — Ikon PWA & Android
- `public/apple-touch-icon.png` — Ikon iOS Safari
- `resources/icon-only.png`, `resources/icon-foreground.png`, `resources/icon-background.png`, `resources/splash.png` — Sumber ikon adaptif & splash screen APK Android
- `capacitor.config.ts` — Konfigurasi Android (`com.nihongomaster.app`)
- `.github/workflows/build-apk.yml` — Workflow otomatis build APK di GitHub
