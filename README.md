# EduGuide v2.0 — Panduan Akademik Mahasiswa

**NIM:** 233510446  
**Nama:** Adinda Meilani Putri  
**Mata Kuliah:** Pemrograman Mobile

---

## Teknologi yang Digunakan

| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| React Native (Expo) | ~54.0.0 | Framework utama |
| TypeScript | ^5.3.0 | Type safety |
| @react-navigation/native | ^7.2.5 | Navigasi |
| @react-navigation/bottom-tabs | ^7.16.2 | Tab bawah |
| @react-navigation/native-stack | ^7.16.0 | Stack navigator |
| @react-native-async-storage/async-storage | ^2.1.2 | **Penyimpanan utama (wajib)** |
| expo-sqlite | ~15.2.0 | **Cache & search (opsional bonus)** |
| react-native-paper | ^5.15.3 | UI components |
| React Context API | built-in | State management |

---

## Cara Install & Jalankan

```bash
# 1. Masuk ke folder
cd EduGuide

# 2. Install dependencies
npm install

# 3. Jalankan dengan Expo
npx expo start

# 4. Scan QR code dengan aplikasi Expo Go
```

---

## Fitur Lengkap

### ✅ Splash Screen
- Animasi fade + slide dengan dekorasi lingkaran
- Menampilkan nama app dan logo

### ✅ Bottom Navigation (4 Tab)
- 🏠 **Beranda** — Dashboard, statistik, mata kuliah terbaru
- 📚 **Mata Kuliah** — Daftar, tambah, edit, hapus
- 👤 **Profil** — Info mahasiswa yang bisa diedit
- ⚙️ **Pengaturan** — Dark mode, notifikasi, reset data

### ✅ Manajemen Mata Kuliah (CRUD)
- **Tambah** — Form dengan nama, kode, SKS, dosen, catatan, semester
- **Daftar** — FlatList dengan card berwarna dinamis
- **Detail** — Info lengkap + aksi
- **Edit** — Form pre-filled
- **Hapus** — Konfirmasi dialog

### ✅ Data Storage (FOKUS UTAMA)

#### AsyncStorage (wajib)
- Simpan daftar mata kuliah (array of objects)
- Simpan data mahasiswa (NIM, Nama, Semester, dll)
- Simpan pengaturan aplikasi (dark mode, notifikasi, auto backup)
- CRUD lengkap dengan error handling dan loading state
- Persist antar sesi

#### SQLite via expo-sqlite (bonus)
- Digunakan sebagai cache layer struktural
- Full-text search (LIKE query) lebih cepat
- Filter by credits menggunakan SQL
- Sync otomatis dari AsyncStorage ke SQLite

### ✅ Search & Filter
- **Search** real-time: nama, dosen, kode, catatan
- **Filter SKS**: Semua / 1 / 2 / 3 / 4

### ✅ Navigation
- Stack + Bottom Tabs
- Passing data via route.params
- Deep linking: `eduguide://courses`, `eduguide://course/:courseId`

### ✅ Intent-like Features
- **Share** — Bagikan info mata kuliah via Share API
- **WhatsApp** — Hubungi dosen via wa.me
- **Email** — Kirim email ke dosen via mailto:
- **Maps** — Buka Google Maps ke kampus

### ✅ State Management
- React Context + useReducer
- Loading state per operasi
- Error handling terpusat
- Optimistic UI updates

### ✅ Dark Mode
- Toggle di tab Pengaturan
- Disimpan di AsyncStorage
- Berlaku ke semua screen

---

## Struktur Folder

```
EduGuide/
├── App.tsx                        # Root + splash logic
├── index.js
├── package.json
├── tsconfig.json
├── app.json
└── src/
    ├── types/
    │   └── index.ts               # TypeScript interfaces
    ├── context/
    │   └── AppContext.tsx         # Global state (Context + useReducer)
    ├── utils/
    │   ├── storage.ts             # AsyncStorage (CRUD lengkap)
    │   └── database.ts            # SQLite cache (expo-sqlite)
    ├── navigation/
    │   ├── AppNavigator.tsx       # Stack navigator + deep linking
    │   └── BottomTabs.tsx         # 4 tab navigator
    ├── screens/
    │   ├── SplashScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── CoursesScreen.tsx      # Daftar + search + filter
    │   ├── AddCourseScreen.tsx    # Form tambah
    │   ├── EditCourseScreen.tsx   # Form edit
    │   ├── CourseDetailScreen.tsx # Detail + intent
    │   ├── ProfileScreen.tsx      # Edit profil via modal
    │   └── SettingsScreen.tsx     # Dark mode + storage info
    └── components/
        └── CourseCard.tsx         # Card dengan CRUD buttons
```

---

## Catatan Pengembangan

- **AsyncStorage** adalah sumber kebenaran (source of truth) utama
- **SQLite** berfungsi sebagai cache/index untuk pencarian yang lebih cepat
- Data di-sync ke SQLite setiap kali ada perubahan di AsyncStorage
- Semua operasi async dibungkus try/catch dengan pesan error yang informatif
- TypeScript strict mode aktif untuk keamanan tipe data
