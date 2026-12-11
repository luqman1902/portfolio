PORTFOLIO WEBSITE — PANDUAN RINGKAS
===================================

Cara buka: double-click index.html (tak perlu install apa-apa).

STRUKTUR FAIL
  index.html          -> semua kandungan (teks, nama, projek, contact)
  css/style.css       -> rekaan & warna (tukar warna di bahagian :root)
  js/main.js          -> animasi, menu mobile, filter projek, borang contact
  assets/images/      -> SEMUA GAMBAR PLACEHOLDER

TUKAR GAMBAR (paling mudah)
  Gantikan fail dalam assets/images/ dengan gambar anda, guna NAMA FAIL YANG SAMA:
    profile.jpg      - gambar utama hero (potret, 900x1100). Nak efek "potong"
                       macam contoh? Guna PNG latar telus & tukar src ke profile.png
    about.jpg        - gambar bahagian About Me (800x1000)
    project-1.jpg ... project-6.jpg - screenshot projek (1200x800, nisbah 3:2)
    contact.jpg      - gambar bahagian contact, cth mockup laptop (1200x800)
    signature.png    - tandatangan anda (PNG telus, 600x200)
  Kalau guna format lain (.png/.webp), tukar juga nama dalam index.html.

TUKAR KANDUNGAN (dalam index.html)
  - "YOUR NAME"            -> nama anda (hero, title, footer)
  - About Me               -> cerita, pendidikan, skills
  - Work Experience        -> setiap <li class="timeline__item"> = satu jawatan
                              (copy/paste untuk tambah)
  - Projects               -> setiap <a class="card"> = satu projek.
                              data-cat="web|uiux|branding" untuk filter,
                              href="#" -> link ke projek sebenar
  - Contact                -> emel, website, telefon, lokasi, link social media
  - js/main.js             -> tukar CONTACT_EMAIL kepada emel anda

BORANG CONTACT
  Sekarang borang buka aplikasi emel pengunjung (mailto).
  Nak terima mesej terus? Boleh guna Formspree / Web3Forms (percuma).

HOSTING PERCUMA
  Netlify (drag & drop folder), GitHub Pages, atau Vercel.
