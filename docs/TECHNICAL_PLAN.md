# Technical Plan

## Rekomendasi implementasi
Untuk portofolio statis yang mudah dirawat:
- Vite + React + TypeScript.
- Tailwind CSS atau CSS Modules.
- Lucide icons.
- Framer Motion hanya jika animasi benar-benar diperlukan.
- Deploy ke Vercel.

Jika ingin implementasi lebih sederhana, HTML/CSS/JavaScript statis juga cukup. Pilih satu stack dan jangan menambah backend sebelum ada kebutuhan nyata.

## Struktur folder usulan
```text
public/
  images/
    profile/
    livestream/
    video-editing/
    pkm-ai/
    iot-project/
  documents/
    cv-yuda-pebrian.pdf
src/
  components/
  sections/
  data/
    portfolio.ts
  assets/
docs/
  PRD.md
  CONTENT.md
  ASSET_CHECKLIST.md
  DESIGN_GUIDE.md
  TECHNICAL_PLAN.md
  TODO.md
```

## Model data proyek
Setiap item portofolio sebaiknya mempunyai:
- `id`
- `title`
- `category`
- `period`
- `summary`
- `role`
- `tools`
- `highlights`
- `images[]` (path + caption)
- `externalLinks[]`
- `status` (mandiri/akademik/PKM)

## Keamanan dan privasi
- Jangan menyimpan API key, password, stream key, atau token di repository.
- Jangan memasukkan kredensial Firebase atau data akun ke screenshot.
- Form kontak sebaiknya memakai layanan pihak ketiga atau cukup tampilkan email/tautan sosial pada versi pertama.
- Jangan tampilkan nomor pribadi/alamat rumah tanpa pertimbangan.

## Deployment
1. Simpan source di GitHub.
2. Pastikan build lokal berhasil.
3. Hubungkan repository ke Vercel.
4. Atur domain dan metadata.
5. Uji semua tautan dan gambar setelah deployment.
