# 🌟 Kıvılcım Mentor Platformu

**AI-destekli kadın mentor-menti eşleştirme platformu**

Kadın profesyonellerin kariyer gelişimini desteklemek amacıyla deneyimli mentorlar ile mentileri yapay zeka algoritmaları ile eşleştiren modern web platformu.

---

## ⚡ Hızlı Başlangıç

```bash
# Repository'yi klon edin
git clone <repository-url>
cd kivilcim-mentor-platformu

# Bağımlılıkları yükleyin
npm install

# Environment dosyasını oluşturun
cp .env.example .env.local

# Geliştirme sunucusunu başlatın
npm run dev
```

**➜ Platform http://localhost:3000 adresinde çalışacaktır**

---

## 🏗️ Teknoloji Stack

| Kategori | Teknoloji |
|----------|-----------|
| **Framework** | Next.js 15.5.2 + React 19.1.0 |
| **Language** | TypeScript (strict mode) |
| **UI Library** | Chakra UI v2.8.2 |
| **Authentication** | Firebase Auth |
| **Database** | Firebase Firestore |
| **AI Matching** | Google Gemini API |
| **Styling** | Chakra UI + Framer Motion |

---

## 📁 Proje Yapısı

```
src/
├── app/              # Next.js App Router
├── components/       # React bileşenleri
│   ├── auth/        # Authentication bileşenleri
│   ├── dashboard/   # Dashboard bileşenleri
│   ├── layout/      # Layout bileşenleri
│   └── profile/     # Profile bileşenleri
├── services/        # Business logic servisleri
├── hooks/           # Custom React hooks
├── types/           # TypeScript tip tanımları
└── styles/          # Tema ve stil dosyaları
```

---

## 🎯 Ana Özellikler

### ✅ Tamamlanan
- 🔐 Firebase Authentication (email/password)
- 👤 Kullanıcı profil yönetimi (mentor/mentee roller)
- 🤖 AI-destekli mentor eşleştirme sistemi
- 💬 Mentorluk talep yönetimi
- 📱 Responsive tasarım (mobile-first)
- 🎨 Kapsamlı tasarım sistemi

### 🚧 Geliştirme Aşamasında
- 💬 Dahili mesajlaşma sistemi
- 📊 Mentor dashboard iyileştirmeleri
- 🔔 Gerçek zamanlı bildirimler

---

## 🚀 Scriptler

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Production build oluşturur |
| `npm run start` | Production sunucusunu çalıştırır |
| `npm run lint` | ESLint ile kod kalitesi kontrolü |

---

## 📚 Dokümantasyon

- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Geliştirici rehberi ve teknik detaylar
- **[DESIGN_GUIDE.md](./DESIGN_GUIDE.md)** - UI/UX standartları ve tasarım sistemi
- **[PROJECT_NOTES.md](./PROJECT_NOTES.md)** - Proje durumu ve geliştirme notları

---

## 🔧 Environment Variables

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key
```

---

## 👥 Katkıda Bulunma

1. Repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

## 📞 İletişim

Sorular ve geri bildirimler için lütfen [GitHub Issues](./issues) kullanın.

---

**💡 Proje orta ölçekli bir web uygulaması olarak tasarlanmış olup, MVP odaklı yaklaşımla geliştirilmektedir.**