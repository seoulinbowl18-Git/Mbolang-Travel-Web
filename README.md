# Mbolang — Website Tour & Travel

Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn project structure.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Struktur

```
app/
  layout.tsx              # metadata SEO + font Anton & Inter Tight
  page.tsx                # urutan section halaman
  globals.css             # token warna & font (brand, ink, paper, wa)
components/
  ui/                     # komponen dasar ala shadcn (dipakai ulang di mana-mana)
    helix-ribbon-hero.tsx # hero helix ribbon (dari 21st.dev)
    button.tsx            # Button dengan varian (primary, ink, paper, outline, whatsapp)
  sections/               # section khusus Mbolang
    hero.tsx              # konfigurasi hero untuk Mbolang
    site-header.tsx       # header sticky setelah hero
    packages-section.tsx  # paket per negara + filter
    private-tour.tsx      # layanan Private Tour + perencana yang membuka WhatsApp
    trip-story.tsx        # cerita trip, testimoni, galeri + lightbox
    how-to-book.tsx       # 4 langkah pemesanan
    contact-footer.tsx    # kontak & footer
    floating-whatsapp.tsx # tombol WA melayang dengan pilihan topik
data/
  packages.ts             # ← EDIT: negara & paket
  trips.ts                # ← EDIT: cerita trip & galeri
  private-tours.ts        # ← EDIT: jenis private tour, keunggulan, pilihan budget
lib/
  site.ts                 # ← EDIT: nomor WA, IG, email, alamat, jam layanan
  whatsapp.ts             # template pesan WA otomatis
  utils.ts                # cn() (shadcn)
scripts/generate-placeholders.mjs  # membuat gambar placeholder SVG
```

### Kenapa `components/ui`?

`components.json` mengarahkan alias shadcn `ui` ke `@/components/ui`. Semua komponen yang
ditambah lewat `npx shadcn add ...` (dan komponen dari 21st.dev seperti `helix-ribbon-hero`)
mengimpor satu sama lain lewat path ini, jadi foldernya harus ada agar copy-paste dan CLI
langsung jalan tanpa mengubah import. Komponen bisnis (section Mbolang) dipisah ke
`components/sections` supaya komponen dasar tetap generik dan bisa dipakai ulang.

## Yang wajib diganti sebelum publish

1. **`lib/site.ts`** — nomor WhatsApp asli (format `62…`), Instagram, email, alamat.
2. **`data/trips.ts`** — semua isi cerita trip, angka peserta, dan kutipan masih CONTOH.
   Ganti dengan data dan testimoni asli (dengan izin peserta).
3. **Foto** — taruh foto asli di `public/images/...` (rasio 3:2 untuk kartu/hero,
   4:5 atau 1:1 boleh di galeri) lalu perbarui path di `data/`. Gambar `.svg` sekarang
   hanya placeholder.
4. **`data/packages.ts`** — harga, itinerary, dan catatan visa; cek ulang aturan visa terbaru.

## Menambah negara / paket

- Negara baru: tambah objek di `countries` (`data/packages.ts`).
- Paket baru: tambah objek di `packages` dengan `country` = slug negara.
  Filter, nomor kartu, dan pesan WA otomatis langsung menyesuaikan.

## Catatan teknis

- Hero memakai `screens={4}` (tinggi scroll 5× layar). Kurangi untuk scroll yang lebih singkat.
- `prefers-reduced-motion` dihormati: hero berganti ke animasi fade sederhana.
- Perubahan pada `helix-ribbon-hero.tsx` dibanding aslinya: perbaikan `.join("\n")`
  (string di versi tempel terpotong baris dan tidak bisa dikompilasi), prop opsional `actions`
  untuk tombol CTA di bawah bio, dan inisialisasi `reduced` tanpa setState di effect.
