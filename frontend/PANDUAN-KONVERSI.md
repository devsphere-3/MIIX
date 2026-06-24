# Panduan Konversi HTML ke React

## Struktur Proyek

```
PROJECT_MIIEX_2026/
├── html-source/          ← Taruh file HTML asli di sini
│   └── Dashboard.html
└── frontend/             ← Aplikasi React
    ├── src/
    │   ├── pages/        ← Satu halaman = satu file HTML
    │   ├── components/ ← Pecah bagian HTML jadi komponen
    │   ├── data/         ← Data dummy dari <script>
    │   ├── hooks/        ← Logika timer, fetch, dll.
    │   └── types/        ← TypeScript interfaces
    └── package.json
```

## Langkah Konversi

### 1. Simpan HTML asli
Copy file `.html` ke folder `html-source/`.

### 2. Buat halaman React
Buat file di `src/pages/NamaHalaman.tsx` dari isi `<body>`.

### 3. Ubah atribut HTML → JSX

| HTML | React (JSX) |
|------|-------------|
| `class="..."` | `className="..."` |
| `onclick="fn()"` | `onClick={() => fn()}` |
| `stroke-width` | `strokeWidth` |
| `stroke-dasharray` | `strokeDasharray` |
| `for="id"` | `htmlFor="id"` |

### 4. Pindahkan CSS
- Style di `<style>` → `src/index.css` atau file CSS komponen
- Tailwind CDN → sudah di-setup via `@tailwindcss/vite`

### 5. Pindahkan JavaScript
- `document.getElementById` + `innerHTML` → `useState` + `.map()`
- `setInterval` / `setTimeout` → `useEffect`
- Modal dibuat dinamis → komponen + state `showModal`
- Data array → `src/data/`
- Fungsi utilitas → `src/hooks/`

### 6. Daftarkan halaman
Edit `src/App.tsx` untuk menampilkan halaman baru.

## Menjalankan

```bash
cd frontend
npm run dev
```

Buka http://localhost:5173

## Build Production

```bash
cd frontend
npm run build
```

Output ada di folder `frontend/dist/`.
